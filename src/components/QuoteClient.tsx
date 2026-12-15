"use client";

import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  QUOTE_FIELD_LIMITS,
  validateQuoteSubmission,
  type QuoteFormValues,
  type QuoteSubmissionPayload,
  type QuoteValidationErrors,
} from "@/lib/schemas/quoteSchema";

const INITIAL_VALUES: QuoteFormValues = {
  fullName: "",
  companyName: "",
  phone: "",
  email: "",
  workDescription: "",
};

interface ReferencePrefill {
  label: "REF" | "SERVICE" | "PRESS LINE";
  value: string;
}

const subscribeToLocation = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
};

const getSearchSnapshot = () => window.location.search;
const getServerSearchSnapshot = () => "";

export default function QuoteClient() {
  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [companyWebsite, setCompanyWebsite] = useState<string>("");
  const [dismissedSearch, setDismissedSearch] = useState<string | null>(null);
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedPayload, setSubmittedPayload] =
    useState<QuoteSubmissionPayload | null>(null);

  const containerRef = useRef<HTMLElement | null>(null);
  const confirmationHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Preserve incoming URL query prefill (?ref=, ?service=, ?machine=)
  const locationSearch = useSyncExternalStore(
    subscribeToLocation,
    getSearchSnapshot,
    getServerSearchSnapshot
  );

  const referencePrefill = useMemo<ReferencePrefill | null>(() => {
    if (!locationSearch || dismissedSearch === locationSearch) return null;
    const params = new URLSearchParams(locationSearch);
    const refParam = params.get("ref")?.trim();
    const serviceParam = params.get("service")?.trim();
    const machineParam = params.get("machine")?.trim();

    if (refParam) {
      return {
        label: "REF",
        value: refParam.slice(0, QUOTE_FIELD_LIMITS.referenceItemMax - 6),
      };
    }
    if (serviceParam) {
      return {
        label: "SERVICE",
        value: serviceParam.slice(0, QUOTE_FIELD_LIMITS.referenceItemMax - 10),
      };
    }
    if (machineParam) {
      return {
        label: "PRESS LINE",
        value: machineParam.slice(0, QUOTE_FIELD_LIMITS.referenceItemMax - 13),
      };
    }
    return null;
  }, [locationSearch, dismissedSearch]);

  const updateField = (field: keyof QuoteFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const handleResetInquiry = () => {
    setSubmittedPayload(null);
    setValues(INITIAL_VALUES);
    setCompanyWebsite("");
    setErrors({});
    setIsSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const referenceItem = referencePrefill
      ? `${referencePrefill.label}: ${referencePrefill.value}`.slice(
          0,
          QUOTE_FIELD_LIMITS.referenceItemMax
        )
      : undefined;

    const candidate = {
      fullName: values.fullName,
      companyName: values.companyName || undefined,
      phone: values.phone,
      email: values.email || undefined,
      workDescription: values.workDescription,
      referenceItem,
      companyWebsite,
    };

    const validation = validateQuoteSubmission(candidate);
    if (!validation.valid) {
      setErrors(validation.errors);
      const firstInvalidField = (
        [
          "fullName",
          "companyName",
          "phone",
          "email",
          "workDescription",
        ] as const
      ).find((key) => Boolean(validation.errors[key]));
      if (firstInvalidField) {
        const el = document.getElementById(`quote-${firstInvalidField}`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          companyName: values.companyName.trim() || undefined,
          phone: values.phone.trim(),
          email: values.email.trim() || undefined,
          workDescription: values.workDescription.trim(),
          referenceItem,
          companyWebsite,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setErrors({
          ...(data?.errors || {}),
          form:
            data?.error ||
            "Unable to send your request right now. Please try again or call our press desk directly.",
        });
        setIsSubmitting(false);
        return;
      }

      const confirmed: QuoteSubmissionPayload = data.payload ?? {
        rfqId: typeof data.rfqId === "string" ? data.rfqId : "LOGGED",
        submittedAt:
          typeof data.submittedAt === "string"
            ? data.submittedAt
            : new Date().toISOString(),
        fullName: values.fullName.trim(),
        companyName: values.companyName.trim() || undefined,
        phone: values.phone.trim(),
        email: values.email.trim() || undefined,
        workDescription: values.workDescription.trim(),
        referenceItem,
      };

      setSubmittedPayload(confirmed);
      setIsSubmitting(false);

      requestAnimationFrame(() => {
        confirmationHeadingRef.current?.focus();
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect && rect.top < 96) {
          containerRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    } catch {
      setErrors({
        form: "Network error while sending your quote request. Please try again or contact us directly.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={containerRef}
      data-testid="quote-form-container"
      aria-label="Quote Request Form"
      className="border-2 border-black bg-white shadow-[6px_6px_0px_0px_#000] min-w-0 scroll-mt-28"
    >
      {submittedPayload ? (
        /* SCOPED IN-PLACE CONFIRMATION STATE */
        <div data-testid="quote-success-panel">
          {/* High-Contrast Confirmation Header Band */}
          <div className="bg-[#FFD700] text-black border-b-2 border-black px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 shrink-0 border-2 border-black bg-black text-[#FFD700] flex items-center justify-center"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-black">
                    INQUIRY CONFIRMED
                  </span>
                  <h2
                    ref={confirmationHeadingRef}
                    tabIndex={-1}
                    className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none text-black focus:outline-none"
                  >
                    QUOTE REQUEST RECEIVED
                  </h2>
                </div>
              </div>

              <span
                data-testid="rfq-ticket-badge"
                className="inline-block border-2 border-black bg-white text-black font-mono text-xs font-bold uppercase tracking-wider px-3 py-1.5 shadow-[3px_3px_0px_0px_#000]"
              >
                REF #{submittedPayload.rfqId}
              </span>
            </div>
          </div>

          {/* Confirmation Details Body */}
          <div className="p-5 sm:p-7 md:p-8">
            <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed mb-6">
              Thank you,{" "}
              <span className="font-bold text-black">
                {submittedPayload.fullName}
              </span>
              . Your request has been received by the{" "}
              <span className="font-bold text-black">
                Aurora Fine Arts sales and estimating team
              </span>
              . We will review your requirements and reach out to you shortly.
            </p>

            {/* Compact Submitted Details Recap */}
            <div className="border-2 border-black bg-[#F6F5F0] p-4 sm:p-5 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-black">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                  SUBMITTED DETAILS
                </span>
                <span className="border border-black bg-[#00B7EB] text-black font-mono text-[11px] font-bold uppercase px-2 py-0.5">
                  SENT TO ESTIMATING TEAM
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                    FULL NAME
                  </dt>
                  <dd className="font-bold text-black mt-0.5">
                    {submittedPayload.fullName}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                    PHONE NUMBER
                  </dt>
                  <dd className="font-bold text-black mt-0.5">
                    {submittedPayload.phone}
                  </dd>
                </div>

                {submittedPayload.companyName && (
                  <div>
                    <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                      COMPANY NAME
                    </dt>
                    <dd className="font-bold text-black mt-0.5">
                      {submittedPayload.companyName}
                    </dd>
                  </div>
                )}

                {submittedPayload.email && (
                  <div>
                    <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                      EMAIL ADDRESS
                    </dt>
                    <dd className="font-bold text-black mt-0.5 break-all">
                      {submittedPayload.email}
                    </dd>
                  </div>
                )}

                {submittedPayload.referenceItem && (
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                      REFERENCE
                    </dt>
                    <dd className="font-bold text-black mt-0.5">
                      {submittedPayload.referenceItem}
                    </dd>
                  </div>
                )}

                <div className="sm:col-span-2 pt-3 border-t-2 border-neutral-300">
                  <dt className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                    WORK DESCRIPTION
                  </dt>
                  <dd className="font-medium text-neutral-900 whitespace-pre-wrap mt-1 border-l-4 border-[#00B7EB] pl-3">
                    {submittedPayload.workDescription}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              data-testid="submit-another-inquiry-btn"
              onClick={handleResetInquiry}
              className="min-h-12 w-full sm:w-auto border-2 border-black bg-[#00B7EB] text-black hover:bg-black hover:text-white active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-mono text-sm font-black uppercase tracking-wider px-6 py-3 shadow-[4px_4px_0px_0px_#000] transition-colors cursor-pointer"
            >
              SUBMIT ANOTHER INQUIRY
            </button>
          </div>
        </div>
      ) : (
        /* UNIFIED 5-FIELD QUOTE REQUEST FORM */
        <form onSubmit={handleSubmit} noValidate>
          {/* Vibrant Cyan/Yellow CMYK Header Strip */}
          <div className="bg-[#00B7EB] text-black border-b-2 border-black px-4 py-4 sm:px-7 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <h2 className="text-lg sm:text-2xl font-black uppercase tracking-tight leading-none text-black">
                  PROJECT DETAILS
                </h2>
                <span className="border-2 border-black bg-[#FFD700] text-black font-mono text-[10px] sm:text-[11px] font-bold uppercase px-2 py-0.5 whitespace-nowrap">
                  * REQUIRED
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-black bg-white" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-black bg-[#EC008C]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-black bg-[#FFD700]" />
                <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 border-2 border-black bg-[#111114]" />
              </div>
            </div>

            {/* Dismissible URL Query Prefill Pill (?ref=, ?service=, ?machine=) */}
            {referencePrefill && (
              <div
                data-testid="reference-prefill-pill"
                className="mt-3.5 inline-flex max-w-full items-center border-2 border-black bg-[#FFD700] text-black shadow-[3px_3px_0px_0px_#000]"
              >
                <span className="px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider truncate">
                  {referencePrefill.label}: {referencePrefill.value}
                </span>
                <button
                  type="button"
                  data-testid="clear-reference-btn"
                  onClick={() => setDismissedSearch(locationSearch)}
                  aria-label="Clear reference tag"
                  className="min-h-11 min-w-11 shrink-0 border-l-2 border-black inline-flex items-center justify-center bg-[#FFD700] text-black hover:bg-black hover:text-[#FFD700] font-black text-lg leading-none transition-colors cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Form Fields Body */}
          <div className="p-5 sm:p-7 md:p-8">
            {/* Hidden Honeypot Anti-Bot Field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="quote-companyWebsite">Company Website</label>
              <input
                id="quote-companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>

            {/* Top 4 Inputs: Clean 2-Column Grid on sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* 1. FULL NAME (Required) */}
              <div>
                <label
                  htmlFor="quote-fullName"
                  className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>
                    FULL NAME <span className="text-[#C9006B]">*</span>
                  </span>
                </label>
                <input
                  id="quote-fullName"
                  name="fullName"
                  data-testid="input-fullName"
                  type="text"
                  required
                  autoComplete="name"
                  maxLength={QUOTE_FIELD_LIMITS.fullNameMax}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "error-fullName" : undefined
                  }
                  value={values.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="e.g. Aarav Baruah"
                  className={`w-full min-h-12 border-2 rounded-none px-4 py-2.5 text-base font-medium text-black placeholder:text-neutral-600 placeholder:font-normal transition-colors focus:outline-none ${
                    errors.fullName
                      ? "border-[#EC008C] bg-[#FFF5F8] focus:border-[#EC008C]"
                      : "border-black bg-[#F6F5F0] focus:bg-white focus:border-[#00B7EB]"
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="error-fullName"
                    role="alert"
                    data-testid="error-fullName"
                    className="mt-2 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-3 py-2"
                  >
                    ▲ {errors.fullName}
                  </p>
                )}
              </div>

              {/* 2. COMPANY NAME (Optional) */}
              <div>
                <label
                  htmlFor="quote-companyName"
                  className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect x="4" y="2" width="16" height="20" />
                    <path d="M9 22v-4h6v4" />
                    <path d="M8 6h.01" />
                    <path d="M16 6h.01" />
                    <path d="M12 6h.01" />
                    <path d="M12 10h.01" />
                    <path d="M12 14h.01" />
                    <path d="M16 10h.01" />
                    <path d="M16 14h.01" />
                    <path d="M8 10h.01" />
                    <path d="M8 14h.01" />
                  </svg>
                  <span>
                    COMPANY NAME{" "}
                    <span className="font-normal text-neutral-600">
                      (Optional)
                    </span>
                  </span>
                </label>
                <input
                  id="quote-companyName"
                  name="companyName"
                  data-testid="input-companyName"
                  type="text"
                  autoComplete="organization"
                  maxLength={QUOTE_FIELD_LIMITS.companyNameMax}
                  aria-invalid={Boolean(errors.companyName)}
                  aria-describedby={
                    errors.companyName ? "error-companyName" : undefined
                  }
                  value={values.companyName}
                  onChange={(e) => updateField("companyName", e.target.value)}
                  placeholder="e.g. Your company or school"
                  className={`w-full min-h-12 border-2 rounded-none px-4 py-2.5 text-base font-medium text-black placeholder:text-neutral-600 placeholder:font-normal transition-colors focus:outline-none ${
                    errors.companyName
                      ? "border-[#EC008C] bg-[#FFF5F8] focus:border-[#EC008C]"
                      : "border-black bg-[#F6F5F0] focus:bg-white focus:border-[#00B7EB]"
                  }`}
                />
                {errors.companyName && (
                  <p
                    id="error-companyName"
                    role="alert"
                    data-testid="error-companyName"
                    className="mt-2 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-3 py-2"
                  >
                    ▲ {errors.companyName}
                  </p>
                )}
              </div>

              {/* 3. PHONE NUMBER (Required) */}
              <div>
                <label
                  htmlFor="quote-phone"
                  className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>
                    PHONE NUMBER <span className="text-[#C9006B]">*</span>
                  </span>
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  data-testid="input-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  maxLength={QUOTE_FIELD_LIMITS.phoneMax}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "error-phone" : undefined}
                  value={values.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="e.g. +91 98640 12345"
                  className={`w-full min-h-12 border-2 rounded-none px-4 py-2.5 text-base font-medium text-black placeholder:text-neutral-600 placeholder:font-normal transition-colors focus:outline-none ${
                    errors.phone
                      ? "border-[#EC008C] bg-[#FFF5F8] focus:border-[#EC008C]"
                      : "border-black bg-[#F6F5F0] focus:bg-white focus:border-[#00B7EB]"
                  }`}
                />
                {errors.phone && (
                  <p
                    id="error-phone"
                    role="alert"
                    data-testid="error-phone"
                    className="mt-2 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-3 py-2"
                  >
                    ▲ {errors.phone}
                  </p>
                )}
              </div>

              {/* 4. EMAIL ADDRESS (Optional) */}
              <div>
                <label
                  htmlFor="quote-email"
                  className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect x="2" y="4" width="20" height="16" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  <span>
                    EMAIL ADDRESS{" "}
                    <span className="font-normal text-neutral-600">
                      (Optional)
                    </span>
                  </span>
                </label>
                <input
                  id="quote-email"
                  name="email"
                  data-testid="input-email"
                  type="email"
                  autoComplete="email"
                  maxLength={QUOTE_FIELD_LIMITS.emailMax}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-email" : undefined}
                  value={values.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="e.g. name@company.com"
                  className={`w-full min-h-12 border-2 rounded-none px-4 py-2.5 text-base font-medium text-black placeholder:text-neutral-600 placeholder:font-normal transition-colors focus:outline-none ${
                    errors.email
                      ? "border-[#EC008C] bg-[#FFF5F8] focus:border-[#EC008C]"
                      : "border-black bg-[#F6F5F0] focus:bg-white focus:border-[#00B7EB]"
                  }`}
                />
                {errors.email && (
                  <p
                    id="error-email"
                    role="alert"
                    data-testid="error-email"
                    className="mt-2 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-3 py-2"
                  >
                    ▲ {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* 5. DESCRIBE YOUR WORK (Required, Full-Width Spacious Textarea) */}
            <div className="mt-5">
              <label
                htmlFor="quote-workDescription"
                className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-black mb-2"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="M16 13H8" />
                  <path d="M16 17H8" />
                  <path d="M10 9H8" />
                </svg>
                <span>
                  DESCRIBE YOUR WORK <span className="text-[#C9006B]">*</span>
                </span>
              </label>
              <textarea
                id="quote-workDescription"
                name="workDescription"
                data-testid="input-workDescription"
                data-lenis-prevent
                rows={7}
                required
                maxLength={QUOTE_FIELD_LIMITS.workDescriptionMax}
                aria-invalid={Boolean(errors.workDescription)}
                aria-describedby={
                  errors.workDescription ? "error-workDescription" : undefined
                }
                value={values.workDescription}
                onChange={(e) => updateField("workDescription", e.target.value)}
                placeholder="Item type, approximate quantity, size, paper/binding preferences, or delivery timeline..."
                className={`w-full min-h-[190px] resize-y border-2 rounded-none p-4 text-base font-medium text-black placeholder:text-neutral-600 placeholder:font-normal transition-colors focus:outline-none ${
                  errors.workDescription
                    ? "border-[#EC008C] bg-[#FFF5F8] focus:border-[#EC008C]"
                    : "border-black bg-[#F6F5F0] focus:bg-white focus:border-[#00B7EB]"
                }`}
              />
              {errors.workDescription && (
                <p
                  id="error-workDescription"
                  role="alert"
                  data-testid="error-workDescription"
                  className="mt-2 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-3 py-2"
                >
                  ▲ {errors.workDescription}
                </p>
              )}
            </div>

            {/* Form-Level Alert Banner */}
            {errors.form && (
              <div
                role="alert"
                data-testid="error-form-banner"
                className="mt-5 border-2 border-black border-l-[6px] border-l-[#EC008C] bg-[#111114] text-white font-mono text-xs font-bold px-4 py-3"
              >
                ▲ {errors.form}
              </div>
            )}

            {/* Submit Bar */}
            <div className="mt-6 pt-5 border-t-2 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs sm:text-sm font-medium text-neutral-700">
                Our Bamunimaidam estimating team responds directly.
              </span>

              <button
                type="submit"
                data-testid="submit-quote-btn"
                disabled={isSubmitting}
                className="min-h-12 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border-2 border-black bg-black text-white hover:bg-[#FFD700] hover:text-black active:translate-x-[2px] active:translate-y-[2px] active:shadow-none font-mono text-sm font-black uppercase tracking-wider px-8 py-3.5 shadow-[4px_4px_0px_0px_#000] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      aria-hidden="true"
                      className="animate-spin motion-reduce:animate-none"
                    >
                      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
                      <path d="M21 12a9 9 0 0 0-9-9" />
                    </svg>
                    <span>SENDING REQUEST...</span>
                  </>
                ) : (
                  <>
                    <span>REQUEST A QUOTE</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
