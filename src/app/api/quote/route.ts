import { NextRequest, NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import {
  generateRfqId,
  hasAnyDetailedSpecification,
  validateQuoteSubmission,
  type QuoteSubmissionPayload,
} from "@/lib/schemas/quoteSchema";

export type { QuoteSubmissionPayload };

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32_768;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ENTRIES = 1_000;

const CONFIRMATION_MESSAGE =
  "Your specifications have been sent to the Aurora Fine Arts sales team. Our sales team will review your specifications and get back to you regarding your inquiry.";

// Bounded sliding-window per-IP rate limiter (max 1,000 tracked IPs, oldest evicted)
const ipRequestTimestamps = new Map<string, number[]>();

let cachedTransporter: Transporter<SMTPTransport.SentMessageInfo, SMTPTransport.Options> | null =
  null;
let cachedTransporterKey = "";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp =
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim();
  return realIp || "unknown";
}

function checkRateLimit(ip: string, now: number): { allowed: boolean; retryAfterSeconds: number } {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const existing = ipRequestTimestamps.get(ip) ?? [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    // Refresh key insertion order so active IPs stay in LRU tail
    ipRequestTimestamps.delete(ip);
    ipRequestTimestamps.set(ip, recent);
    const oldestInWindow = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  ipRequestTimestamps.delete(ip);
  ipRequestTimestamps.set(ip, recent);

  // Evict oldest entries if map exceeds bounded ceiling
  while (ipRequestTimestamps.size > RATE_LIMIT_MAX_ENTRIES) {
    const oldestKey = ipRequestTimestamps.keys().next().value;
    if (oldestKey === undefined) break;
    ipRequestTimestamps.delete(oldestKey);
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function getSmtpTransporter(config: {
  host: string;
  port: number;
  user: string;
  pass: string;
}): Transporter<SMTPTransport.SentMessageInfo, SMTPTransport.Options> {
  const key = `${config.host}|${config.port}|${config.user}|${config.pass}`;
  if (cachedTransporter && cachedTransporterKey === key) {
    return cachedTransporter;
  }

  const transportOptions: SMTPTransport.Options & { pool?: false } = {
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    pool: false,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
    dnsTimeout: 5000,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  };

  cachedTransporter = nodemailer.createTransport(transportOptions);
  cachedTransporterKey = key;
  return cachedTransporter;
}

function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function formatListOrFallback(items: string[], customValue?: string): string {
  const combined = [...items];
  if (customValue && customValue.trim()) {
    combined.push(customValue.trim());
  }
  return combined.length > 0 ? combined.join(" • ") : "Not Specified";
}

function buildProductionDocketPlainText(payload: QuoteSubmissionPayload): string {
  const { rfqId, submittedAt, mode, contact, directBrief, specifications } = payload;

  const workTypesText = formatListOrFallback(
    specifications.workTypes,
    specifications.customWorkType
  );
  const dimensionsText = formatListOrFallback(
    specifications.dimensions,
    specifications.customDimensions
  );
  const paperStockText = formatListOrFallback(
    specifications.paperStock,
    specifications.customPaperStock
  );
  const colorModeText = formatListOrFallback(specifications.colorMode);
  const finishingText = formatListOrFallback(specifications.finishingAndBinding);

  return [
    "======================================================================",
    "AURORA FINE ARTS // B2B PRODUCTION RFQ DOCKET",
    "======================================================================",
    `RFQ TICKET ID  : ${rfqId}`,
    `SUBMITTED AT   : ${submittedAt}`,
    `SUBMISSION MODE: ${mode === "QUICK_BRIEF" ? "01 // QUICK REQUIREMENT BRIEF" : "02 // DETAILED SPECIFICATION BUILDER"}`,
    "",
    "----------------------------------------------------------------------",
    "01 // CLIENT & DELIVERY DETAILS",
    "----------------------------------------------------------------------",
    `Full Name      : ${contact.fullName}`,
    `Company / Org  : ${contact.companyName?.trim() || "N/A (Individual / Direct)"}`,
    `Phone/WhatsApp : ${contact.phone}`,
    `Email Address  : ${contact.email}`,
    `Full Address   : ${contact.address}`,
    "",
    "----------------------------------------------------------------------",
    "02 // DIRECT REQUIREMENT BRIEF",
    "----------------------------------------------------------------------",
    directBrief.trim()
      ? directBrief.trim()
      : "[No freeform brief entered — refer to Technical Specifications below]",
    "",
    "----------------------------------------------------------------------",
    "03 // TECHNICAL SPECIFICATIONS",
    "----------------------------------------------------------------------",
    `Work Types     : ${workTypesText}`,
    `Quantity / Run : ${specifications.quantity?.trim() || "Not Specified"}`,
    `Page Count     : ${specifications.pageCount?.trim() || "Not Specified"}`,
    `Dimensions     : ${dimensionsText}`,
    `Paper & GSM    : ${paperStockText}`,
    `Color Mode     : ${colorModeText}`,
    `Binding/Finish : ${finishingText}`,
    "======================================================================",
    "Aurora Fine Arts Press Complex, Industrial Estate, Bamunimaidam, Guwahati 781021",
  ].join("\n");
}

function buildProductionDocketHtml(payload: QuoteSubmissionPayload): string {
  const { rfqId, submittedAt, mode, contact, directBrief, specifications } = payload;

  const workTypesText = formatListOrFallback(
    specifications.workTypes,
    specifications.customWorkType
  );
  const dimensionsText = formatListOrFallback(
    specifications.dimensions,
    specifications.customDimensions
  );
  const paperStockText = formatListOrFallback(
    specifications.paperStock,
    specifications.customPaperStock
  );
  const colorModeText = formatListOrFallback(specifications.colorMode);
  const finishingText = formatListOrFallback(specifications.finishingAndBinding);

  const formattedBrief = directBrief.trim()
    ? escapeHtml(directBrief.trim()).replace(/\r?\n/g, "<br />")
    : `<span style="color:#666666;font-style:italic;">No freeform brief provided — see structured technical specifications below.</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RFQ #${escapeHtml(rfqId)} — Aurora Fine Arts</title>
</head>
<body style="margin:0;padding:20px;background-color:#F4F4F0;font-family:'Courier New',Courier,monospace;color:#000000;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:740px;margin:0 auto;background-color:#FFFFFF;border:2px solid #000000;border-collapse:collapse;">
    <!-- CMYK Registration Bar -->
    <tr>
      <td style="padding:0;border-bottom:2px solid #000000;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <td width="25%" style="height:8px;background-color:#00B7EB;"></td>
            <td width="25%" style="height:8px;background-color:#E30066;"></td>
            <td width="25%" style="height:8px;background-color:#FFD700;"></td>
            <td width="25%" style="height:8px;background-color:#000000;"></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Docket Header -->
    <tr>
      <td style="padding:24px;background-color:#000000;color:#FFFFFF;border-bottom:2px solid #000000;">
        <div style="font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#FFD700;margin-bottom:6px;">
          [ AURORA FINE ARTS // B2B PRODUCTION RFQ DOCKET ]
        </div>
        <h1 style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:900;letter-spacing:-0.5px;text-transform:uppercase;color:#FFFFFF;">
          TICKET #${escapeHtml(rfqId)}
        </h1>
        <div style="font-size:12px;color:#E5E5E5;">
          LOGGED: ${escapeHtml(submittedAt)} &nbsp;|&nbsp; MODE: ${
    mode === "QUICK_BRIEF"
      ? "01 // QUICK REQUIREMENT BRIEF"
      : "02 // DETAILED SPECIFICATION BUILDER"
  }
        </div>
      </td>
    </tr>

    <!-- Section 1: CLIENT & DELIVERY DETAILS -->
    <tr>
      <td style="padding:20px 24px 8px 24px;">
        <div style="display:inline-block;background-color:#00B7EB;color:#000000;border:2px solid #000000;padding:4px 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">
          01 // CLIENT &amp; DELIVERY DETAILS
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 24px 20px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #000000;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;">
          <tr>
            <td width="34%" style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              FULL NAME / CONTACT
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              ${escapeHtml(contact.fullName)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              COMPANY / ORG
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(contact.companyName?.trim() || "—")}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              PHONE / WHATSAPP
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              <a href="tel:${escapeHtml(contact.phone)}" style="color:#000000;text-decoration:underline;">${escapeHtml(contact.phone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              EMAIL ADDRESS
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              <a href="mailto:${escapeHtml(contact.email)}" style="color:#000000;text-decoration:underline;">${escapeHtml(contact.email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              BILLING / DELIVERY ADDRESS
            </td>
            <td style="padding:10px 12px;line-height:1.45;">
              ${escapeHtml(contact.address).replace(/\r?\n/g, "<br />")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Section 2: DIRECT REQUIREMENT BRIEF -->
    <tr>
      <td style="padding:4px 24px 8px 24px;">
        <div style="display:inline-block;background-color:#FFD700;color:#000000;border:2px solid #000000;padding:4px 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">
          02 // DIRECT REQUIREMENT BRIEF
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 24px 20px 24px;">
        <div style="border:2px solid #000000;background-color:#F8F8F6;padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#000000;">
          ${formattedBrief}
        </div>
      </td>
    </tr>

    <!-- Section 3: TECHNICAL SPECIFICATIONS -->
    <tr>
      <td style="padding:4px 24px 8px 24px;">
        <div style="display:inline-block;background-color:#E30066;color:#FFFFFF;border:2px solid #000000;padding:4px 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">
          03 // TECHNICAL SPECIFICATIONS
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 24px 24px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #000000;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;">
          <tr>
            <td width="34%" style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              WORK TYPES
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              ${escapeHtml(workTypesText)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              QUANTITY / RUN SIZE
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(specifications.quantity?.trim() || "Not Specified")}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              PAGE COUNT
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(specifications.pageCount?.trim() || "Not Specified")}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              FINISHED DIMENSIONS
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(dimensionsText)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              PAPER STOCK &amp; GSM
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(paperStockText)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              COLOR &amp; PRINT MODE
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${escapeHtml(colorModeText)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              BINDING &amp; FINISHING
            </td>
            <td style="padding:10px 12px;">
              ${escapeHtml(finishingText)}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Docket Footer -->
    <tr>
      <td style="padding:14px 24px;background-color:#000000;color:#FFFFFF;border-top:2px solid #000000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">
        AURORA FINE ARTS PRESS COMPLEX // BAMUNIMAIDAM INDUSTRIAL ESTATE, GUWAHATI 781021
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  try {
    // 0. Per-IP sliding-window rate limit (5 requests / 10 min, bounded to 1,000 IPs)
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(clientIp, Date.now());
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          error:
            "TOO MANY INQUIRIES SUBMITTED RECENTLY. PLEASE WAIT A FEW MINUTES OR CALL OUR PRESS DESK DIRECTLY.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    // 1. Enforce strict 32 KB request body ceiling (Content-Length fast check + actual UTF-8 byte length)
    const declaredLengthHeader = request.headers.get("content-length");
    if (declaredLengthHeader) {
      const declaredLength = Number(declaredLengthHeader);
      if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          {
            success: false,
            error: "REQUEST PAYLOAD EXCEEDS MAXIMUM ALLOWED SIZE (32 KB).",
          },
          { status: 413 }
        );
      }
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "REQUEST PAYLOAD EXCEEDS MAXIMUM ALLOWED SIZE (32 KB).",
        },
        { status: 413 }
      );
    }

    let body: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(rawBody);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>;
      }
    } catch {
      body = null;
    }

    if (!body) {
      return NextResponse.json(
        {
          success: false,
          error: "INVALID JSON PAYLOAD.",
        },
        { status: 400 }
      );
    }

    // 2. Silently accept honeypot-tripped bot submissions without invoking SMTP
    const honeypot =
      typeof body.honeypot === "string" ? body.honeypot.trim() : "";
    const companyWebsite =
      typeof body.companyWebsite === "string" ? body.companyWebsite.trim() : "";
    if (honeypot.length > 0 || companyWebsite.length > 0) {
      const silentRfqId = generateRfqId();
      const silentSubmittedAt = new Date().toISOString();
      return NextResponse.json(
        {
          success: true,
          rfqId: silentRfqId,
          submittedAt: silentSubmittedAt,
          message: CONFIRMATION_MESSAGE,
        },
        { status: 200 }
      );
    }

    // 3. Construct normalized ERP-ready QuoteSubmissionPayload (always server-generated rfqId & timestamp)
    const rawSpecs =
      body.specifications &&
      typeof body.specifications === "object" &&
      !Array.isArray(body.specifications)
        ? (body.specifications as Record<string, unknown>)
        : {};
    const rawContact =
      body.contact &&
      typeof body.contact === "object" &&
      !Array.isArray(body.contact)
        ? (body.contact as Record<string, unknown>)
        : {};

    const specifications: QuoteSubmissionPayload["specifications"] = {
      workTypes: normalizeStringArray(rawSpecs.workTypes),
      customWorkType:
        typeof rawSpecs.customWorkType === "string"
          ? rawSpecs.customWorkType.trim()
          : undefined,
      quantity:
        typeof rawSpecs.quantity === "string" ? rawSpecs.quantity.trim() : undefined,
      pageCount:
        typeof rawSpecs.pageCount === "string"
          ? rawSpecs.pageCount.trim()
          : undefined,
      dimensions: normalizeStringArray(rawSpecs.dimensions),
      customDimensions:
        typeof rawSpecs.customDimensions === "string"
          ? rawSpecs.customDimensions.trim()
          : undefined,
      paperStock: normalizeStringArray(rawSpecs.paperStock),
      customPaperStock:
        typeof rawSpecs.customPaperStock === "string"
          ? rawSpecs.customPaperStock.trim()
          : undefined,
      colorMode: normalizeStringArray(rawSpecs.colorMode),
      finishingAndBinding: normalizeStringArray(rawSpecs.finishingAndBinding),
    };

    const contact: QuoteSubmissionPayload["contact"] = {
      fullName:
        typeof rawContact.fullName === "string" ? rawContact.fullName.trim() : "",
      phone: typeof rawContact.phone === "string" ? rawContact.phone.trim() : "",
      email: typeof rawContact.email === "string" ? rawContact.email.trim() : "",
      companyName:
        typeof rawContact.companyName === "string" && rawContact.companyName.trim()
          ? rawContact.companyName.trim()
          : undefined,
      address:
        typeof rawContact.address === "string" ? rawContact.address.trim() : "",
    };

    const directBrief =
      typeof body.directBrief === "string" ? body.directBrief.trim() : "";

    const mode: QuoteSubmissionPayload["mode"] =
      body.mode === "DETAILED_SPECS" ||
      (!directBrief && hasAnyDetailedSpecification(specifications))
        ? "DETAILED_SPECS"
        : "QUICK_BRIEF";

    const rfqId = generateRfqId();
    const submittedAt = new Date().toISOString();

    const payload: QuoteSubmissionPayload = {
      rfqId,
      submittedAt,
      mode,
      contact,
      directBrief,
      specifications,
    };

    // 4. Server-side validation on required contact, requirement & length bounds
    const validation = validateQuoteSubmission(payload);
    if (!validation.valid) {
      const firstError =
        Object.values(validation.errors).find(Boolean) ||
        "MISSING REQUIRED RFQ FIELDS.";
      return NextResponse.json(
        {
          success: false,
          error: firstError,
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // 5. Acquire lazy singleton Nodemailer SMTP transport with bounded timeouts
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiverEmail =
      process.env.QUOTE_RECEIVER_EMAIL || process.env.SMTP_USER;

    if (!smtpHost || !smtpUser || !smtpPass || !receiverEmail) {
      console.error("[POST /api/quote] SMTP environment variables are not configured.");
      return NextResponse.json(
        {
          success: false,
          error:
            "UNABLE TO DISPATCH YOUR INQUIRY RIGHT NOW. PLEASE TRY AGAIN LATER OR CONTACT OUR PRESS DESK DIRECTLY.",
        },
        { status: 500 }
      );
    }

    const transporter = getSmtpTransporter({
      host: smtpHost,
      port: smtpPort,
      user: smtpUser,
      pass: smtpPass,
    });

    const safeRfqId = sanitizeHeaderValue(rfqId);
    const safeFullName = sanitizeHeaderValue(payload.contact.fullName);
    const safeCompanyName = payload.contact.companyName
      ? sanitizeHeaderValue(payload.contact.companyName)
      : "";
    const safeReplyTo = sanitizeHeaderValue(payload.contact.email);
    const safeFromUser = sanitizeHeaderValue(smtpUser);
    const safeReceiver = sanitizeHeaderValue(receiverEmail);

    const subject = sanitizeHeaderValue(
      `[RFQ #${safeRfqId}] New Print Inquiry from ${safeFullName}${
        safeCompanyName ? ` (${safeCompanyName})` : ""
      }`
    );

    const text = buildProductionDocketPlainText(payload);
    const html = buildProductionDocketHtml(payload);

    await transporter.sendMail({
      from: `"Aurora Fine Arts RFQ System" <${safeFromUser}>`,
      to: safeReceiver,
      replyTo: safeReplyTo,
      subject,
      text,
      html,
    });

    return NextResponse.json(
      {
        success: true,
        rfqId: payload.rfqId,
        submittedAt: payload.submittedAt,
        message: CONFIRMATION_MESSAGE,
        payload,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/quote] Error dispatching RFQ email:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "UNABLE TO DISPATCH YOUR INQUIRY RIGHT NOW. PLEASE TRY AGAIN OR CONTACT OUR PRESS DESK DIRECTLY.",
      },
      { status: 500 }
    );
  }
}
