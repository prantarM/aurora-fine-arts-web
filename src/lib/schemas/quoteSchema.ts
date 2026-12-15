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
  companyWebsite?: string;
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

export const QUOTE_FIELD_LIMITS = {
  fullName: 160,
  companyName: 160,
  email: 160,
  phone: 30,
  address: 500,
  directBrief: 4000,
  specText: 160,
  maxArrayItems: 15,
} as const;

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
  const companyName = input.contact?.companyName?.trim() ?? "";
  const phone = input.contact?.phone?.trim() ?? "";
  const email = input.contact?.email?.trim() ?? "";
  const address = input.contact?.address?.trim() ?? "";
  const directBrief = input.directBrief?.trim() ?? "";

  if (!fullName || fullName.length < 2) {
    errors.fullName = "FULL NAME / CONTACT PERSON IS REQUIRED (MIN 2 CHARACTERS).";
  } else if (fullName.length > QUOTE_FIELD_LIMITS.fullName) {
    errors.fullName = `FULL NAME MUST BE ${QUOTE_FIELD_LIMITS.fullName} CHARACTERS OR FEWER.`;
  }

  if (companyName.length > QUOTE_FIELD_LIMITS.companyName) {
    errors.form = `COMPANY / ORGANIZATION NAME MUST BE ${QUOTE_FIELD_LIMITS.companyName} CHARACTERS OR FEWER.`;
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (!phone || digitCount < 10) {
    errors.phone = "VALID PHONE / WHATSAPP NUMBER IS REQUIRED (AT LEAST 10 DIGITS).";
  } else if (phone.length > QUOTE_FIELD_LIMITS.phone) {
    errors.phone = `PHONE / WHATSAPP NUMBER MUST BE ${QUOTE_FIELD_LIMITS.phone} CHARACTERS OR FEWER.`;
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "VALID EMAIL ADDRESS IS REQUIRED (E.G. NAME@COMPANY.COM).";
  } else if (email.length > QUOTE_FIELD_LIMITS.email) {
    errors.email = `EMAIL ADDRESS MUST BE ${QUOTE_FIELD_LIMITS.email} CHARACTERS OR FEWER.`;
  }

  if (!address || address.length < 5) {
    errors.address = "FULL BILLING / DELIVERY ADDRESS IS REQUIRED.";
  } else if (address.length > QUOTE_FIELD_LIMITS.address) {
    errors.address = `BILLING / DELIVERY ADDRESS MUST BE ${QUOTE_FIELD_LIMITS.address} CHARACTERS OR FEWER.`;
  }

  if (directBrief.length > QUOTE_FIELD_LIMITS.directBrief) {
    errors.requirements = `PROJECT REQUIREMENTS BRIEF MUST BE ${QUOTE_FIELD_LIMITS.directBrief} CHARACTERS OR FEWER.`;
  }

  const specs = input.specifications;
  const specsProvided = specs ? hasAnyDetailedSpecification(specs) : false;

  if (!errors.requirements && !directBrief && !specsProvided) {
    errors.requirements =
      "PLEASE ENTER YOUR PROJECT REQUIREMENTS BRIEF OR SELECT AT LEAST ONE TECHNICAL SPECIFICATION.";
  }

  if (!errors.requirements && specs) {
    const arrayFields = [
      specs.workTypes,
      specs.dimensions,
      specs.paperStock,
      specs.colorMode,
      specs.finishingAndBinding,
    ];
    const hasOversizedArray = arrayFields.some(
      (arr) =>
        Array.isArray(arr) &&
        (arr.length > QUOTE_FIELD_LIMITS.maxArrayItems ||
          arr.some((item) => typeof item === "string" && item.length > QUOTE_FIELD_LIMITS.specText))
    );

    const textFields = [
      specs.customWorkType,
      specs.quantity,
      specs.pageCount,
      specs.customDimensions,
      specs.customPaperStock,
    ];
    const hasOversizedSpecText = textFields.some(
      (val) => typeof val === "string" && val.trim().length > QUOTE_FIELD_LIMITS.specText
    );

    if (hasOversizedArray) {
      errors.requirements = `EACH SPECIFICATION CATEGORY SUPPORTS AT MOST ${QUOTE_FIELD_LIMITS.maxArrayItems} SELECTIONS.`;
    } else if (hasOversizedSpecText) {
      errors.requirements = `CUSTOM SPECIFICATION FIELDS MUST BE ${QUOTE_FIELD_LIMITS.specText} CHARACTERS OR FEWER.`;
    }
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
