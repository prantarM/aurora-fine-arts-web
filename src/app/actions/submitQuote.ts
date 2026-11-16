"use server";

import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import {
  quoteSchema,
  type QuotePayload,
  type FieldErrors,
} from "@/lib/schemas/quoteSchema";

export type SubmitQuoteResponse =
  | {
      success: true;
      quoteId: string;
      submittedAt: string;
      message: string;
      payload: QuotePayload;
    }
  | {
      success: false;
      error: string;
      fieldErrors?: FieldErrors;
    };

function extractRawPayload(input: QuotePayload | FormData): unknown {
  if (input instanceof FormData) {
    return {
      productType: String(input.get("productType") ?? ""),
      dimensions: String(input.get("dimensions") ?? ""),
      paperQuality: String(
        input.get("paperQuality") ?? input.get("paperGsm") ?? ""
      ),
      colorSpace: String(input.get("colorSpace") ?? ""),
      quantity: Number(input.get("quantity") ?? 0),
      customerName: String(
        input.get("customerName") ?? input.get("name") ?? ""
      ),
      customerEmail: String(
        input.get("customerEmail") ?? input.get("email") ?? ""
      ),
      customerPhone: String(input.get("customerPhone") ?? ""),
      artworkUrl: String(input.get("artworkUrl") ?? ""),
    };
  }
  return input;
}

export async function submitQuote(
  input: QuotePayload | FormData
): Promise<SubmitQuoteResponse> {
  try {
    // 1. Parse incoming payload against strict Zod ERP schema
    const rawPayload = extractRawPayload(input);
    const parsed = quoteSchema.safeParse(rawPayload);

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof QuotePayload | undefined;
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      const firstIssue =
        parsed.error.issues[0]?.message ||
        "Validation failed for the ERP quote payload.";

      return {
        success: false,
        error: firstIssue,
        fieldErrors,
      };
    }

    const validatedPayload: QuotePayload = parsed.data;
    const submittedAt = new Date().toISOString();

    // Ensure pending state ("Processing...") is clearly observable on fast local connections
    await new Promise((resolve) => setTimeout(resolve, 600));

    // 2. Write the validated payload to Sanity CMS (`quoteRequest` schema)
    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      token: process.env.SANITY_API_WRITE_TOKEN,
    });

    const sanityDoc = {
      _type: "quoteRequest" as const,
      productType: validatedPayload.productType,
      dimensions: validatedPayload.dimensions,
      paperQuality: validatedPayload.paperQuality,
      paperGsm: validatedPayload.paperQuality,
      colorSpace: validatedPayload.colorSpace,
      quantity: validatedPayload.quantity,
      customerName: validatedPayload.customerName,
      name: validatedPayload.customerName,
      customerEmail: validatedPayload.customerEmail,
      email: validatedPayload.customerEmail,
      customerPhone: validatedPayload.customerPhone,
      artworkUrl: validatedPayload.artworkUrl,
      status: "New",
      submittedAt,
    };

    let quoteId = `AFA-REQ-${Date.now().toString(36).toUpperCase()}`;

    if (process.env.SANITY_API_WRITE_TOKEN) {
      const createdDoc = await writeClient.create(sanityDoc);
      quoteId = createdDoc._id || quoteId;
    } else {
      try {
        const createdDoc = await writeClient.create(sanityDoc);
        quoteId = createdDoc._id || quoteId;
      } catch {
        console.log(
          "[Sanity CMS Bridge] SANITY_API_WRITE_TOKEN not provided; staged quoteRequest document:",
          sanityDoc
        );
      }
    }

    // 3. Scaffold Resend Email Integration (uses mock console.log if RESEND_API_KEY is not provided)
    const resendEmailPayload = {
      from: "Aurora Fine Arts ERP <quotes@aurorafinearts.com>",
      to: ["aurorafinearts14@gmail.com", validatedPayload.customerEmail],
      reply_to: validatedPayload.customerEmail,
      subject: `[ERP QUOTE #${quoteId}] ${validatedPayload.productType} — ${validatedPayload.quantity.toLocaleString()} Units`,
      text: [
        `AURORA FINE ARTS — ERP PRODUCTION QUOTE DISPATCH`,
        `Reference ID: ${quoteId}`,
        `Submitted At: ${submittedAt}`,
        `--------------------------------------------------`,
        `SERVICE SPECIFICATIONS`,
        `Category:      ${validatedPayload.productType}`,
        `Dimensions:    ${validatedPayload.dimensions}`,
        `Paper Quality: ${validatedPayload.paperQuality}`,
        `Color Space:   ${validatedPayload.colorSpace}`,
        `Quantity:      ${validatedPayload.quantity.toLocaleString()} units`,
        `Artwork URL:   ${validatedPayload.artworkUrl}`,
        `--------------------------------------------------`,
        `CUSTOMER CONTACT`,
        `Name:          ${validatedPayload.customerName}`,
        `Email:         ${validatedPayload.customerEmail}`,
        `Phone:         ${validatedPayload.customerPhone}`,
      ].join("\n"),
      html: `
        <div style="font-family: monospace; border: 2px solid #000; padding: 24px; background: #fff; color: #000;">
          <h1 style="text-transform: uppercase; border-bottom: 2px solid #000; padding-bottom: 12px;">
            Aurora Fine Arts // ERP Quote Request #${quoteId}
          </h1>
          <p><strong>Service Category:</strong> ${validatedPayload.productType}</p>
          <p><strong>Dimensions:</strong> ${validatedPayload.dimensions}</p>
          <p><strong>Paper Quality:</strong> ${validatedPayload.paperQuality}</p>
          <p><strong>Color Space:</strong> ${validatedPayload.colorSpace}</p>
          <p><strong>Volume:</strong> ${validatedPayload.quantity.toLocaleString()} units</p>
          <p><strong>Artwork Reference:</strong> <a href="${validatedPayload.artworkUrl}">${validatedPayload.artworkUrl}</a></p>
          <hr style="border: 1px solid #000; margin: 16px 0;" />
          <p><strong>Customer Name:</strong> ${validatedPayload.customerName}</p>
          <p><strong>Customer Email:</strong> ${validatedPayload.customerEmail}</p>
          <p><strong>Customer Phone:</strong> ${validatedPayload.customerPhone}</p>
        </div>
      `,
    };

    if (process.env.RESEND_API_KEY) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resendEmailPayload),
      });

      if (!emailResponse.ok) {
        console.warn(
          "[Resend Email Integration] Non-200 response from Resend API:",
          await emailResponse.text()
        );
      }
    } else {
      console.log(
        "[Resend Email Integration - Mock Payload]:",
        JSON.stringify(resendEmailPayload, null, 2)
      );
    }

    // 4. Return strictly typed success object
    return {
      success: true,
      quoteId,
      submittedAt,
      message:
        "Thank you for reaching out. Our team has received your specifications and will get back to you shortly with next steps.",
      payload: validatedPayload,
    };
  } catch (error) {
    console.error("[submitQuote] Unexpected error:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "An unexpected server error occurred while submitting your quote.",
    };
  }
}

export const submitQuoteRequest = submitQuote;
