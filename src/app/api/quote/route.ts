import { NextRequest, NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import {
  generateRfqId,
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
  "Your quote request has been received by the Aurora Fine Arts sales and estimating team. We will review your requirements and reach out to you shortly.";

// Bounded sliding-window per-IP rate limiter (max 1,000 tracked IPs, oldest evicted)
const ipRequestTimestamps = new Map<string, number[]>();

let cachedTransporter: Transporter<
  SMTPTransport.SentMessageInfo,
  SMTPTransport.Options
> | null = null;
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

function checkRateLimit(
  ip: string,
  now: number
): { allowed: boolean; retryAfterSeconds: number } {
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

function buildQuoteDocketPlainText(payload: QuoteSubmissionPayload): string {
  const lines = [
    "======================================================================",
    "AURORA FINE ARTS // QUOTE REQUEST DOCKET",
    "======================================================================",
    `RFQ TICKET ID  : ${payload.rfqId}`,
    `SUBMITTED AT   : ${payload.submittedAt}`,
  ];

  if (payload.referenceItem) {
    lines.push(`REFERENCE      : ${payload.referenceItem}`);
  }

  lines.push(
    "",
    "----------------------------------------------------------------------",
    "01 // CLIENT CONTACT DETAILS",
    "----------------------------------------------------------------------",
    `Full Name      : ${payload.fullName}`,
    `Company Name   : ${payload.companyName || "Not provided"}`,
    `Phone/WhatsApp : ${payload.phone}`,
    `Email Address  : ${payload.email || "Not provided"}`,
    "",
    "----------------------------------------------------------------------",
    "02 // WORK DESCRIPTION",
    "----------------------------------------------------------------------",
    payload.workDescription,
    "======================================================================",
    "Aurora Fine Arts Press Complex, Industrial Estate, Bamunimaidam, Guwahati, Assam 781021"
  );

  return lines.join("\n");
}

function buildQuoteDocketHtml(payload: QuoteSubmissionPayload): string {
  const formattedDescription = escapeHtml(payload.workDescription).replace(
    /\r?\n/g,
    "<br />"
  );

  const referenceRowHtml = payload.referenceItem
    ? `<tr>
            <td width="34%" style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#FFD700;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;color:#000000;">
              INQUIRY REFERENCE
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;color:#000000;">
              ${escapeHtml(payload.referenceItem)}
            </td>
          </tr>`
    : "";

  const emailCellHtml = payload.email
    ? `<a href="mailto:${escapeHtml(payload.email)}" style="color:#000000;text-decoration:underline;">${escapeHtml(payload.email)}</a>`
    : `<span style="color:#525252;">Not provided</span>`;

  const companyCellHtml = payload.companyName
    ? escapeHtml(payload.companyName)
    : `<span style="color:#525252;">Not provided</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RFQ #${escapeHtml(payload.rfqId)} — Aurora Fine Arts</title>
</head>
<body style="margin:0;padding:20px;background-color:#F6F5F0;font-family:'Courier New',Courier,monospace;color:#000000;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:720px;margin:0 auto;background-color:#FFFFFF;border:2px solid #000000;border-collapse:collapse;">
    <!-- CMYK Registration Bar -->
    <tr>
      <td style="padding:0;border-bottom:2px solid #000000;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <td width="25%" style="height:8px;background-color:#00B7EB;"></td>
            <td width="25%" style="height:8px;background-color:#EC008C;"></td>
            <td width="25%" style="height:8px;background-color:#FFD700;"></td>
            <td width="25%" style="height:8px;background-color:#111114;"></td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Docket Header -->
    <tr>
      <td style="padding:24px;background-color:#111114;color:#FFFFFF;border-bottom:2px solid #000000;">
        <div style="font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#FFD700;margin-bottom:6px;">
          [ AURORA FINE ARTS // QUOTE REQUEST DOCKET ]
        </div>
        <h1 style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:900;letter-spacing:-0.5px;text-transform:uppercase;color:#FFFFFF;">
          TICKET #${escapeHtml(payload.rfqId)}
        </h1>
        <div style="font-size:12px;color:#E5E5E5;">
          LOGGED: ${escapeHtml(payload.submittedAt)}
        </div>
      </td>
    </tr>

    <!-- Section 1: CLIENT CONTACT DETAILS -->
    <tr>
      <td style="padding:20px 24px 8px 24px;">
        <div style="display:inline-block;background-color:#00B7EB;color:#000000;border:2px solid #000000;padding:4px 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">
          01 // CLIENT CONTACT DETAILS
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 24px 20px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #000000;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;">
          ${referenceRowHtml}
          <tr>
            <td width="34%" style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              FULL NAME
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              ${escapeHtml(payload.fullName)}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              COMPANY NAME
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;">
              ${companyCellHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              PHONE / WHATSAPP
            </td>
            <td style="padding:10px 12px;border-bottom:2px solid #000000;font-weight:bold;">
              <a href="tel:${escapeHtml(payload.phone)}" style="color:#000000;text-decoration:underline;">${escapeHtml(payload.phone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 12px;border-right:2px solid #000000;background-color:#F8F8F6;font-family:'Courier New',Courier,monospace;font-size:12px;font-weight:bold;text-transform:uppercase;">
              EMAIL ADDRESS
            </td>
            <td style="padding:10px 12px;font-weight:bold;">
              ${emailCellHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Section 2: WORK DESCRIPTION -->
    <tr>
      <td style="padding:4px 24px 8px 24px;">
        <div style="display:inline-block;background-color:#FFD700;color:#000000;border:2px solid #000000;padding:4px 10px;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">
          02 // WORK DESCRIPTION
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 24px 24px 24px;">
        <div style="border:2px solid #000000;background-color:#F8F8F6;padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#000000;">
          ${formattedDescription}
        </div>
      </td>
    </tr>

    <!-- Docket Footer -->
    <tr>
      <td style="padding:14px 24px;background-color:#111114;color:#FFFFFF;border-top:2px solid #000000;font-size:11px;letter-spacing:1px;text-transform:uppercase;">
        AURORA FINE ARTS PRESS COMPLEX // INDUSTRIAL ESTATE, BAMUNIMAIDAM, GUWAHATI 781021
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
            "Too many inquiries submitted recently. Please wait a few minutes or call our press desk directly.",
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
            error: "Request payload exceeds maximum allowed size (32 KB).",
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
          error: "Request payload exceeds maximum allowed size (32 KB).",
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
          error: "Invalid JSON payload.",
        },
        { status: 400 }
      );
    }

    // 2. Silently accept honeypot-tripped bot submissions without invoking SMTP
    const companyWebsite =
      typeof body.companyWebsite === "string" ? body.companyWebsite.trim() : "";
    const legacyHoneypot =
      typeof body.honeypot === "string" ? body.honeypot.trim() : "";
    if (companyWebsite.length > 0 || legacyHoneypot.length > 0) {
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

    // 3. Normalize fields (strip CR/LF from single-line fields) and assign strictly server-generated rfqId & submittedAt
    const fullName =
      typeof body.fullName === "string"
        ? sanitizeHeaderValue(body.fullName)
        : "";
    const companyName =
      typeof body.companyName === "string" && sanitizeHeaderValue(body.companyName)
        ? sanitizeHeaderValue(body.companyName)
        : undefined;
    const phone =
      typeof body.phone === "string" ? sanitizeHeaderValue(body.phone) : "";
    const email =
      typeof body.email === "string" && sanitizeHeaderValue(body.email)
        ? sanitizeHeaderValue(body.email)
        : undefined;
    const workDescription =
      typeof body.workDescription === "string"
        ? body.workDescription.trim()
        : "";
    const referenceItem =
      typeof body.referenceItem === "string" &&
      sanitizeHeaderValue(body.referenceItem)
        ? sanitizeHeaderValue(body.referenceItem)
        : undefined;

    const rfqId = generateRfqId();
    const submittedAt = new Date().toISOString();

    const payload: QuoteSubmissionPayload = {
      rfqId,
      submittedAt,
      fullName,
      companyName,
      phone,
      email,
      workDescription,
      referenceItem,
    };

    // 4. Server-side validation on required fields, optional email format, and length bounds
    const validation = validateQuoteSubmission(payload);
    if (!validation.valid) {
      const firstError =
        Object.values(validation.errors).find(Boolean) ||
        "Please check the required fields and try again.";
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
      console.error(
        "[POST /api/quote] SMTP environment variables are not configured."
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to dispatch your inquiry right now. Please try again later or contact our press desk directly.",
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
    const safeFullName = sanitizeHeaderValue(payload.fullName);
    const safeCompanyName = payload.companyName
      ? sanitizeHeaderValue(payload.companyName)
      : "";
    const safeReplyTo = payload.email
      ? sanitizeHeaderValue(payload.email)
      : undefined;
    const safeFromUser = sanitizeHeaderValue(smtpUser);
    const safeReceiver = sanitizeHeaderValue(receiverEmail);

    const subject = sanitizeHeaderValue(
      `[RFQ #${safeRfqId}] New Print Inquiry from ${safeFullName}${
        safeCompanyName ? ` (${safeCompanyName})` : ""
      }`
    );

    const text = buildQuoteDocketPlainText(payload);
    const html = buildQuoteDocketHtml(payload);

    await transporter.sendMail({
      from: `"Aurora Fine Arts RFQ System" <${safeFromUser}>`,
      to: safeReceiver,
      ...(safeReplyTo ? { replyTo: safeReplyTo } : {}),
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
          "Unable to dispatch your inquiry right now. Please try again or contact our press desk directly.",
      },
      { status: 500 }
    );
  }
}
