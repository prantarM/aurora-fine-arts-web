export interface QuoteFormValues {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  workDescription: string;
}

export interface QuoteSubmissionInput {
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  workDescription: string;
  referenceItem?: string;
  companyWebsite?: string;
}

export interface QuoteSubmissionPayload {
  rfqId: string; // Server-generated e.g. "AFA-20261216-XXXX"
  submittedAt: string; // Server-generated ISO timestamp
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  workDescription: string;
  referenceItem?: string;
}

export interface QuoteValidationErrors {
  fullName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  workDescription?: string;
  referenceItem?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const QUOTE_FIELD_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 160,
  companyNameMax: 160,
  phoneMinDigits: 10,
  phoneMax: 30,
  emailMax: 160,
  workDescriptionMin: 5,
  workDescriptionMax: 4000,
  referenceItemMax: 160,
} as const;

export function validateQuoteSubmission(input: QuoteSubmissionInput): {
  valid: boolean;
  errors: QuoteValidationErrors;
} {
  const errors: QuoteValidationErrors = {};

  const fullName = typeof input.fullName === "string" ? input.fullName.trim() : "";
  const companyName =
    typeof input.companyName === "string" ? input.companyName.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const workDescription =
    typeof input.workDescription === "string" ? input.workDescription.trim() : "";
  const referenceItem =
    typeof input.referenceItem === "string" ? input.referenceItem.trim() : "";

  if (!fullName || fullName.length < QUOTE_FIELD_LIMITS.fullNameMin) {
    errors.fullName = `Please enter your full name (at least ${QUOTE_FIELD_LIMITS.fullNameMin} characters).`;
  } else if (fullName.length > QUOTE_FIELD_LIMITS.fullNameMax) {
    errors.fullName = `Full name must be ${QUOTE_FIELD_LIMITS.fullNameMax} characters or fewer.`;
  }

  if (companyName.length > QUOTE_FIELD_LIMITS.companyNameMax) {
    errors.companyName = `Company name must be ${QUOTE_FIELD_LIMITS.companyNameMax} characters or fewer.`;
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (!phone || digitCount < QUOTE_FIELD_LIMITS.phoneMinDigits) {
    errors.phone = `Please enter a valid phone or WhatsApp number (at least ${QUOTE_FIELD_LIMITS.phoneMinDigits} digits).`;
  } else if (phone.length > QUOTE_FIELD_LIMITS.phoneMax) {
    errors.phone = `Phone number must be ${QUOTE_FIELD_LIMITS.phoneMax} characters or fewer.`;
  }

  if (email.length > 0) {
    if (email.length > QUOTE_FIELD_LIMITS.emailMax) {
      errors.email = `Email address must be ${QUOTE_FIELD_LIMITS.emailMax} characters or fewer.`;
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address (e.g. name@company.com).";
    }
  }

  if (
    !workDescription ||
    workDescription.length < QUOTE_FIELD_LIMITS.workDescriptionMin
  ) {
    errors.workDescription = `Please describe your print requirements (at least ${QUOTE_FIELD_LIMITS.workDescriptionMin} characters).`;
  } else if (workDescription.length > QUOTE_FIELD_LIMITS.workDescriptionMax) {
    errors.workDescription = `Work description must be ${QUOTE_FIELD_LIMITS.workDescriptionMax} characters or fewer.`;
  }

  if (referenceItem.length > QUOTE_FIELD_LIMITS.referenceItemMax) {
    errors.referenceItem = `Reference tag must be ${QUOTE_FIELD_LIMITS.referenceItemMax} characters or fewer.`;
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
