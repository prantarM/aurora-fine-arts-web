import { z } from "zod";

export type QuoteMode = "QUICK_BRIEF" | "DETAILED_SPECS";

export interface QuoteContactDetails {
  fullName: string;
  phone: string;
  email: string;
  companyName?: string;
  address: string;
}

export interface QuoteSpecifications {
  workTypes: string[];
  customWorkType?: string;
  quantity?: string;
  pageCount?: string;
  dimensions: string[];
  customDimensions?: string;
  paperStock: string[];
  customPaperStock?: string;
  colorMode: string[];
  finishingAndBinding: string[];
}

export interface QuoteSubmissionPayload {
  rfqId: string; // Generated e.g. "AFA-20261115-XXXX"
  submittedAt: string; // ISO timestamp
  mode: "QUICK_BRIEF" | "DETAILED_SPECS";
  contact: {
    fullName: string;
    phone: string;
    email: string;
    companyName?: string;
    address: string;
  };
  directBrief: string;
  specifications: {
    workTypes: string[];
    customWorkType?: string;
    quantity?: string;
    pageCount?: string;
    dimensions: string[];
    customDimensions?: string;
    paperStock: string[];
    customPaperStock?: string;
    colorMode: string[];
    finishingAndBinding: string[];
  };
  honeypot?: string;
}

export const WORK_TYPE_OPTIONS = [
  "Offset Books & Textbooks",
  "Magazines & Periodicals",
  "Calendars & Planners",
  "Brochures, Flyers & Catalogues",
  "Posters & POS Displays",
  "Corporate Stationery & Annual Reports",
  "Packaging, Labels & Cartons",
  "Custom / Other Print Work",
] as const;

export const DIMENSION_PILL_OPTIONS = [
  "A4",
  "A5",
  "A3",
  "B5",
  "Demy",
  "Double Demy",
  "37\" A1+ Poster",
  "Custom Size",
] as const;

export const PAPER_STOCK_PILL_OPTIONS = [
  "75 GSM Coated Art Paper",
  "80 GSM Maplitho",
  "100 GSM Maplitho",
  "130 GSM Art Paper",
  "170 GSM Art Paper",
  "250 GSM Art Card",
  "300 GSM Art Board",
  "Custom Stock",
] as const;

export const COLOR_MODE_PILL_OPTIONS = [
  "Full Color CMYK (4+4)",
  "Single Color (1+1)",
  "CMYK + Pantone Spot",
  "B&W Monochrome",
] as const;

export const FINISHING_BINDING_PILL_OPTIONS = [
  "Perfect Binding (6-Clamp Welbound)",
  "Center Stitch / Saddle Stitch",
  "Section Sewn + Hardcover Case Binding",
  "Wire-O / Spiral Binding",
  "Thermal Gloss Lamination",
  "Thermal Matte Lamination",
  "Spot UV / Drip-Off Coating",
  "Embossed / Foil Stamped Cover",
  "Die-Punching / Creasing / Numbering",
] as const;

export function hasAnyDetailedSpecification(specs: QuoteSpecifications): boolean {
  return (
    specs.workTypes.length > 0 ||
    Boolean(specs.customWorkType?.trim()) ||
    Boolean(specs.quantity?.trim()) ||
    Boolean(specs.pageCount?.trim()) ||
    specs.dimensions.length > 0 ||
    Boolean(specs.customDimensions?.trim()) ||
    specs.paperStock.length > 0 ||
    Boolean(specs.customPaperStock?.trim()) ||
    specs.colorMode.length > 0 ||
    specs.finishingAndBinding.length > 0
  );
}

export interface QuoteValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  requirements?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuoteSubmission(
  input: Omit<QuoteSubmissionPayload, "rfqId" | "submittedAt"> & {
    rfqId?: string;
    submittedAt?: string;
  }
): {
  valid: boolean;
  errors: QuoteValidationErrors;
} {
  const errors: QuoteValidationErrors = {};

  const fullName = input.contact?.fullName?.trim() ?? "";
  const phone = input.contact?.phone?.trim() ?? "";
  const email = input.contact?.email?.trim() ?? "";
  const address = input.contact?.address?.trim() ?? "";
  const directBrief = input.directBrief?.trim() ?? "";

  if (!fullName || fullName.length < 2) {
    errors.fullName = "FULL NAME / CONTACT PERSON IS REQUIRED (MIN 2 CHARACTERS).";
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (!phone || digitCount < 10) {
    errors.phone = "VALID PHONE / WHATSAPP NUMBER IS REQUIRED (AT LEAST 10 DIGITS).";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "VALID EMAIL ADDRESS IS REQUIRED (E.G. NAME@COMPANY.COM).";
  }

  if (!address || address.length < 5) {
    errors.address = "FULL BILLING / DELIVERY ADDRESS IS REQUIRED.";
  }

  const specsProvided = input.specifications
    ? hasAnyDetailedSpecification(input.specifications)
    : false;

  if (!directBrief && !specsProvided) {
    errors.requirements =
      "PLEASE ENTER YOUR PROJECT REQUIREMENTS BRIEF OR SELECT AT LEAST ONE TECHNICAL SPECIFICATION.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateRfqId(date: Date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const randomChars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
  }
  return `AFA-${yyyy}${mm}${dd}-${suffix}`;
}

// Legacy schema exports preserved for compatibility
export const quoteSchema = z.object({
  productType: z.string().default(""),
  dimensions: z.string().default(""),
  paperQuality: z.string().default(""),
  colorSpace: z.string().default(""),
  quantity: z.number().default(0),
  customerName: z.string().default(""),
  customerEmail: z.string().default(""),
  customerPhone: z.string().default(""),
  artworkUrl: z.string().default(""),
});

export type QuotePayload = z.infer<typeof quoteSchema>;
export type FieldErrors = Partial<Record<keyof QuotePayload, string>>;
