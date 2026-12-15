"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  COLOR_MODE_PILL_OPTIONS,
  DIMENSION_PILL_OPTIONS,
  FINISHING_BINDING_PILL_OPTIONS,
  PAPER_STOCK_PILL_OPTIONS,
  WORK_TYPE_OPTIONS,
  generateRfqId,
  hasAnyDetailedSpecification,
  validateQuoteSubmission,
  type QuoteContactDetails,
  type QuoteMode,
  type QuoteSpecifications,
  type QuoteSubmissionPayload,
  type QuoteValidationErrors,
} from "@/lib/schemas/quoteSchema";

const INITIAL_CONTACT: QuoteContactDetails = {
  fullName: "",
  phone: "",
  email: "",
  companyName: "",
  address: "",
};

const INITIAL_SPECIFICATIONS: QuoteSpecifications = {
  workTypes: [],
  customWorkType: "",
  quantity: "",
  pageCount: "",
  dimensions: [],
  customDimensions: "",
  paperStock: [],
  customPaperStock: "",
  colorMode: [],
  finishingAndBinding: [],
};

function mapServiceQueryToWorkTypes(rawService: string): {
  matchedWorkTypes: string[];
  customWorkType?: string;
} {
  const normalized = rawService.trim().toLowerCase();
  if (!normalized) return { matchedWorkTypes: [] };

  const matched: string[] = [];

  if (normalized.includes("calendar") || normalized.includes("planner")) {
    matched.push("Calendars & Planners");
  }
  if (
    normalized.includes("brochure") ||
    normalized.includes("leaflet") ||
    normalized.includes("card") ||
    normalized.includes("flyer") ||
    normalized.includes("catalogue") ||
    normalized.includes("catalog")
  ) {
    matched.push("Brochures, Flyers & Catalogues");
  }
  if (
    normalized.includes("book") ||
    normalized.includes("monograph") ||
    normalized.includes("textbook")
  ) {
    matched.push("Offset Books & Textbooks");
  }
  if (
    normalized.includes("poster") ||
    normalized.includes("banner") ||
    normalized.includes("pos") ||
    normalized.includes("display")
  ) {
    matched.push("Posters & POS Displays");
  }
  if (
    normalized.includes("stationery") ||
    normalized.includes("annual report")
  ) {
    matched.push("Corporate Stationery & Annual Reports");
  }
  if (
    normalized.includes("magazine") ||
    normalized.includes("periodical") ||
    normalized.includes("publication")
  ) {
    matched.push("Magazines & Periodicals");
  }
  if (
    normalized.includes("packag") ||
    normalized.includes("label") ||
    normalized.includes("carton")
  ) {
    matched.push("Packaging, Labels & Cartons");
  }

  if (matched.length === 0) {
    return {
      matchedWorkTypes: ["Custom / Other Print Work"],
      customWorkType: rawService.trim(),
    };
  }

  return { matchedWorkTypes: Array.from(new Set(matched)) };
}

export default function QuoteClient() {
  const [mode, setMode] = useState<QuoteMode>("QUICK_BRIEF");
  const [directBrief, setDirectBrief] = useState<string>("");
  const [contact, setContact] = useState<QuoteContactDetails>(INITIAL_CONTACT);
  const [specifications, setSpecifications] = useState<QuoteSpecifications>(
    INITIAL_SPECIFICATIONS
  );
  const [honeypot, setHoneypot] = useState<string>("");
  const [referenceTag, setReferenceTag] = useState<string | null>(null);

  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedPayload, setSubmittedPayload] =
    useState<QuoteSubmissionPayload | null>(null);

  // Support URL query parameters (?service=... or ?machine=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const machineParam = params.get("machine");

    if (serviceParam && serviceParam.trim()) {
      const cleanService = serviceParam.trim();
      setReferenceTag(`SERVICE // ${cleanService.toUpperCase()}`);
      const { matchedWorkTypes, customWorkType } =
        mapServiceQueryToWorkTypes(cleanService);

      setSpecifications((prev) => ({
        ...prev,
        workTypes: Array.from(new Set([...prev.workTypes, ...matchedWorkTypes])),
        customWorkType: customWorkType || prev.customWorkType,
      }));
    } else if (machineParam && machineParam.trim()) {
      const cleanMachine = machineParam.trim();
      setReferenceTag(`PRESS LINE // ${cleanMachine.toUpperCase()}`);
      setDirectBrief((prev) =>
        prev.trim()
          ? prev
          : `Requested Press Line: ${cleanMachine}\nProject Details: `
      );
    }
  }, []);

  const toggleMultiSelectItem = (
    field:
      | "workTypes"
      | "dimensions"
      | "paperStock"
      | "colorMode"
      | "finishingAndBinding",
    item: string
  ) => {
    setSpecifications((prev) => {
      const exists = prev[field].includes(item);
      const nextList = exists
        ? prev[field].filter((v) => v !== item)
        : [...prev[field], item];
      return {
        ...prev,
        [field]: nextList,
      };
    });
    if (errors.requirements) {
      setErrors((prev) => ({ ...prev, requirements: undefined, form: undefined }));
    }
  };

  const updateSpecField = (
    field:
      | "customWorkType"
      | "quantity"
      | "pageCount"
      | "customDimensions"
      | "customPaperStock",
    value: string
  ) => {
    setSpecifications((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors.requirements && value.trim()) {
      setErrors((prev) => ({ ...prev, requirements: undefined, form: undefined }));
    }
  };

  const updateContactField = (
    field: keyof QuoteContactDetails,
    value: string
  ) => {
    setContact((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field as keyof QuoteValidationErrors]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
        form: undefined,
      }));
    }
  };

  const handleResetInquiry = () => {
    setSubmittedPayload(null);
    setDirectBrief("");
    setContact(INITIAL_CONTACT);
    setSpecifications(INITIAL_SPECIFICATIONS);
    setErrors({});
    setIsSubmitting(false);
    setMode("QUICK_BRIEF");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const candidate = {
      mode,
      contact,
      directBrief,
      specifications,
      honeypot,
    };

    const validation = validateQuoteSubmission(candidate);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const payloadToSend: QuoteSubmissionPayload = {
        rfqId: generateRfqId(),
        submittedAt: new Date().toISOString(),
        mode,
        contact: {
          fullName: contact.fullName.trim(),
          phone: contact.phone.trim(),
          email: contact.email.trim(),
          companyName: contact.companyName?.trim() || undefined,
          address: contact.address.trim(),
        },
        directBrief: directBrief.trim(),
        specifications: {
          workTypes: specifications.workTypes,
          customWorkType: specifications.customWorkType?.trim() || undefined,
          quantity: specifications.quantity?.trim() || undefined,
          pageCount: specifications.pageCount?.trim() || undefined,
          dimensions: specifications.dimensions,
          customDimensions: specifications.customDimensions?.trim() || undefined,
          paperStock: specifications.paperStock,
          customPaperStock: specifications.customPaperStock?.trim() || undefined,
          colorMode: specifications.colorMode,
          finishingAndBinding: specifications.finishingAndBinding,
        },
        honeypot,
      };

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payloadToSend),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setErrors({
          ...(data?.errors || {}),
          form:
            data?.error ||
            "FAILED TO DISPATCH RFQ. PLEASE CHECK YOUR DETAILS OR CALL OUR PRESS DESK DIRECTLY.",
        });
        setIsSubmitting(false);
        return;
      }

      setSubmittedPayload(data.payload || payloadToSend);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrors({
        form:
          err instanceof Error
            ? err.message
            : "NETWORK ERROR WHILE DISPATCHING YOUR RFQ. PLEASE TRY AGAIN.",
      });
      setIsSubmitting(false);
    }
  };

  const hasCustomWorkTypeSelected = specifications.workTypes.includes(
    "Custom / Other Print Work"
  );
  const hasSpecsSelected = hasAnyDetailedSpecification(specifications);
  const hasBriefEntered = directBrief.trim().length > 0;
  const isContactReady =
    contact.fullName.trim().length >= 2 &&
    contact.phone.replace(/\D/g, "").length >= 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim()) &&
    contact.address.trim().length >= 5;

  const totalSpecCount =
    specifications.workTypes.length +
    (specifications.customWorkType?.trim() ? 1 : 0) +
    (specifications.quantity?.trim() ? 1 : 0) +
    (specifications.pageCount?.trim() ? 1 : 0) +
    specifications.dimensions.length +
    (specifications.customDimensions?.trim() ? 1 : 0) +
    specifications.paperStock.length +
    (specifications.customPaperStock?.trim() ? 1 : 0) +
    specifications.colorMode.length +
    specifications.finishingAndBinding.length;

  return (
    <div className="min-h-screen bg-white text-black p-2 sm:p-4 md:p-6 lg:p-8 overflow-x-clip font-sans">
      <div className="max-w-[1800px] mx-auto w-full pb-12">
        {/* PAGE ORIENTATION HEADER */}
        <header
          aria-label="Page Orientation Header"
          data-testid="page-orientation-header"
          className="border-2 border-black rounded-none p-5 sm:p-8 md:p-10 bg-white mb-6 lg:mb-8 shadow-[4px_4px_0px_0px_#000]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex flex-wrap items-center gap-2 border-2 border-black bg-[#F8F8F6] px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider">
              <span>B2B ESTIMATING &amp; PRODUCTION DESK</span>
              <span className="inline-block w-2 h-2 bg-[#00B7EB] border border-black" />
              <span className="inline-block w-2 h-2 bg-[#E30066] border border-black" />
              <span className="inline-block w-2 h-2 bg-[#FFD700] border border-black" />
            </div>

            {referenceTag && (
              <div className="inline-flex items-center gap-1 border-2 border-black bg-[#FFD700] text-black pl-3 pr-0 py-0 text-xs font-mono font-bold uppercase">
                <span>REF: {referenceTag}</span>
                <button
                  type="button"
                  onClick={() => setReferenceTag(null)}
                  aria-label="Clear reference tag"
                  className="min-h-11 min-w-11 inline-flex items-center justify-center font-black text-base leading-none hover:bg-black hover:text-[#FFD700] transition-colors cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-none text-black mb-3">
            REQUEST FOR QUOTATION (RFQ)
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-medium text-neutral-800 max-w-4xl leading-relaxed">
            Describe your print job directly in your own words, or use our unrestricted specification builder to select work types, paper stocks, and post-press finishes. Our estimating team at Bamunimaidam, Guwahati will respond with a tailored commercial quotation.
          </p>
        </header>

        {/* MAIN 12-COLUMN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* =============================================================== */}
          {/* LEFT PANE: DUAL-MODE RFQ BUILDER OR CONFIRMATION (lg:col-span-8) */}
          {/* =============================================================== */}
          <div
            aria-label="B2B Request for Quotation Builder"
            className="col-span-1 lg:col-span-8 w-full min-w-0"
          >
            {submittedPayload ? (
              /* BRUTALIST CONFIRMATION PANEL */
              <section
                data-testid="quote-success-panel"
                className="border-2 border-black bg-white p-6 sm:p-10 shadow-[6px_6px_0px_0px_#000]"
              >
                {/* CMYK Accent Strip */}
                <div className="grid grid-cols-4 h-2 border-2 border-black mb-6">
                  <div className="bg-[#00B7EB]" />
                  <div className="bg-[#E30066]" />
                  <div className="bg-[#FFD700]" />
                  <div className="bg-black" />
                </div>

                <div className="mb-6 flex flex-wrap items-center gap-3">
                  <span
                    data-testid="rfq-ticket-badge"
                    className="inline-block border-2 border-black bg-[#FFD700] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-3 py-1.5 shadow-[3px_3px_0px_0px_#000]"
                  >
                    [ INQUIRY LOGGED // REF #{submittedPayload.rfqId} ]
                  </span>
                  <span className="inline-block border-2 border-black bg-[#00B7EB] text-black font-mono text-xs font-bold uppercase tracking-wider px-3 py-1.5">
                    ROUTED TO SALES TEAM
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-4">
                  SPECIFICATIONS RECEIVED.
                </h2>

                <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed mb-8 max-w-3xl">
                  Thank you,{" "}
                  <span className="font-bold text-black">
                    {submittedPayload.contact.fullName}
                  </span>
                  . Your specifications have been sent to the{" "}
                  <span className="font-bold text-black">
                    Aurora Fine Arts sales team
                  </span>
                  . Our sales team will review your specifications and get back
                  to you regarding your inquiry shortly.
                </p>

                {/* Logged Manifest Summary */}
                <div className="border-2 border-black bg-[#F8F8F6] p-5 sm:p-6 mb-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-black">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider">
                      LOGGED DISPATCH SUMMARY
                    </span>
                    <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border border-black bg-white">
                      {submittedPayload.mode === "QUICK_BRIEF"
                        ? "QUICK BRIEF"
                        : "DETAILED SPECIFICATIONS"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                        CONTACT &amp; PHONE
                      </span>
                      <span className="font-bold">
                        {submittedPayload.contact.fullName} —{" "}
                        {submittedPayload.contact.phone}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                        EMAIL &amp; ORGANIZATION
                      </span>
                      <span className="font-bold break-all">
                        {submittedPayload.contact.email}
                        {submittedPayload.contact.companyName
                          ? ` (${submittedPayload.contact.companyName})`
                          : ""}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                        BILLING / DELIVERY LOCATION
                      </span>
                      <span className="font-bold">
                        {submittedPayload.contact.address}
                      </span>
                    </div>
                    {submittedPayload.directBrief && (
                      <div className="sm:col-span-2">
                        <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                          PROJECT REQUIREMENTS BRIEF
                        </span>
                        <p className="font-medium whitespace-pre-wrap mt-1 border-l-2 border-black pl-3">
                          {submittedPayload.directBrief}
                        </p>
                      </div>
                    )}
                    {hasAnyDetailedSpecification(
                      submittedPayload.specifications
                    ) && (
                      <div className="sm:col-span-2 pt-3 border-t-2 border-neutral-300 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(submittedPayload.specifications.workTypes.length > 0 ||
                          submittedPayload.specifications.customWorkType) && (
                          <div className="sm:col-span-2">
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              WORK TYPES
                            </span>
                            <span className="font-bold">
                              {[
                                ...submittedPayload.specifications.workTypes,
                                ...(submittedPayload.specifications
                                  .customWorkType
                                  ? [
                                      submittedPayload.specifications
                                        .customWorkType,
                                    ]
                                  : []),
                              ].join(" • ")}
                            </span>
                          </div>
                        )}
                        {submittedPayload.specifications.quantity && (
                          <div>
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              QUANTITY / RUN SIZE
                            </span>
                            <span className="font-bold">
                              {submittedPayload.specifications.quantity}
                            </span>
                          </div>
                        )}
                        {submittedPayload.specifications.pageCount && (
                          <div>
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              PAGE COUNT
                            </span>
                            <span className="font-bold">
                              {submittedPayload.specifications.pageCount}
                            </span>
                          </div>
                        )}
                        {(submittedPayload.specifications.dimensions.length >
                          0 ||
                          submittedPayload.specifications.customDimensions) && (
                          <div>
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              FINISHED DIMENSIONS
                            </span>
                            <span className="font-bold">
                              {[
                                ...submittedPayload.specifications.dimensions,
                                ...(submittedPayload.specifications
                                  .customDimensions
                                  ? [
                                      submittedPayload.specifications
                                        .customDimensions,
                                    ]
                                  : []),
                              ].join(" • ")}
                            </span>
                          </div>
                        )}
                        {(submittedPayload.specifications.paperStock.length >
                          0 ||
                          submittedPayload.specifications.customPaperStock) && (
                          <div>
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              PAPER STOCK &amp; GSM
                            </span>
                            <span className="font-bold">
                              {[
                                ...submittedPayload.specifications.paperStock,
                                ...(submittedPayload.specifications
                                  .customPaperStock
                                  ? [
                                      submittedPayload.specifications
                                        .customPaperStock,
                                    ]
                                  : []),
                              ].join(" • ")}
                            </span>
                          </div>
                        )}
                        {submittedPayload.specifications.colorMode.length >
                          0 && (
                          <div>
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              COLOR MODE
                            </span>
                            <span className="font-bold">
                              {submittedPayload.specifications.colorMode.join(
                                " • "
                              )}
                            </span>
                          </div>
                        )}
                        {submittedPayload.specifications.finishingAndBinding
                          .length > 0 && (
                          <div className="sm:col-span-2">
                            <span className="block font-mono text-[11px] font-bold uppercase text-neutral-500">
                              BINDING &amp; FINISHING
                            </span>
                            <span className="font-bold">
                              {submittedPayload.specifications.finishingAndBinding.join(
                                " • "
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Confirmation Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="button"
                    data-testid="submit-another-inquiry-btn"
                    onClick={handleResetInquiry}
                    className="min-h-[44px] border-2 border-black bg-[#00B7EB] text-black hover:bg-black hover:text-white font-mono text-sm font-bold uppercase tracking-wider px-6 py-3.5 shadow-[4px_4px_0px_0px_#000] transition-colors cursor-pointer"
                  >
                    SUBMIT ANOTHER INQUIRY
                  </button>

                  <Link
                    href="/"
                    data-testid="return-to-home-link"
                    className="min-h-[44px] inline-flex items-center justify-center border-2 border-black bg-white text-black hover:bg-black hover:text-white font-mono text-sm font-bold uppercase tracking-wider px-6 py-3.5 shadow-[4px_4px_0px_0px_#000] transition-colors text-center"
                  >
                    RETURN TO HOME
                  </Link>
                </div>
              </section>
            ) : (
              /* DUAL-MODE INTERACTIVE RFQ FORM */
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                {/* Honeypot anti-bot field (hidden from screen readers and human users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="rfq-company-website-hp">Website</label>
                  <input
                    id="rfq-company-website-hp"
                    type="text"
                    name="website_hp"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* ========================================================= */}
                {/* PROMINENT BRUTALIST DUAL-MODE SWITCHER                    */}
                {/* ========================================================= */}
                <div
                  role="tablist"
                  aria-label="RFQ Specification Modes"
                  data-testid="rfq-mode-switcher"
                  className="grid grid-cols-1 sm:grid-cols-2 border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "QUICK_BRIEF"}
                    data-testid="mode-tab-quick-brief"
                    onClick={() => setMode("QUICK_BRIEF")}
                    className={`min-h-[52px] p-4 text-left border-b-2 sm:border-b-0 sm:border-r-2 border-black transition-colors flex flex-col justify-between gap-1 cursor-pointer ${
                      mode === "QUICK_BRIEF"
                        ? "bg-[#00B7EB] text-black"
                        : "bg-white text-black hover:bg-[#00B7EB]/15"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                      <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
                        01 // QUICK REQUIREMENT BRIEF
                      </span>
                      <span className="border border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase bg-white text-black">
                        {mode === "QUICK_BRIEF" ? "ACTIVE" : "DEFAULT"}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-neutral-900">
                      Describe your job freely in plain text — fast &amp; direct.
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "DETAILED_SPECS"}
                    data-testid="mode-tab-detailed-specs"
                    onClick={() => setMode("DETAILED_SPECS")}
                    className={`min-h-[52px] p-4 text-left transition-colors flex flex-col justify-between gap-1 cursor-pointer ${
                      mode === "DETAILED_SPECS"
                        ? "bg-[#E30066] text-white"
                        : "bg-white text-black hover:bg-[#E30066]/15"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 w-full">
                      <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
                        02 // DETAILED SPECIFICATION BUILDER
                      </span>
                      <span className="border border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase bg-white text-black">
                        {totalSpecCount > 0
                          ? `${totalSpecCount} SELECTED`
                          : "OPTIONAL"}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        mode === "DETAILED_SPECS"
                          ? "text-white/90"
                          : "text-neutral-900"
                      }`}
                    >
                      Multi-select work types, dimensions, GSM paper &amp; finishing.
                    </span>
                  </button>
                </div>

                {/* ========================================================= */}
                {/* MODE 01: QUICK REQUIREMENT BRIEF (DEFAULT ACTIVE)         */}
                {/* ========================================================= */}
                {mode === "QUICK_BRIEF" && (
                  <section
                    aria-label="Quick Requirement Brief"
                    data-testid="mode-01-quick-brief-panel"
                    className="border-2 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b-2 border-black">
                      <div>
                        <span className="inline-block border border-black bg-[#00B7EB] text-black font-mono text-[10px] font-bold uppercase px-2 py-0.5 mb-1">
                          MODE 01 // DIRECT BRIEF
                        </span>
                        <label
                          htmlFor="direct-brief-textarea"
                          className="block text-lg sm:text-xl font-black uppercase tracking-tight"
                        >
                          PROJECT REQUIREMENTS &amp; JOB DESCRIPTION *
                        </label>
                      </div>
                      <span className="font-mono text-xs font-bold uppercase text-neutral-600">
                        FREEFORM TEXT INPUT
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-700 mb-3 leading-relaxed">
                      Type or paste your complete printing requirements — including item type, run quantities, page counts, paper GSM preferences, delivery timeline, or any special instructions.
                    </p>

                    <textarea
                      id="direct-brief-textarea"
                      data-testid="direct-brief-textarea"
                      data-lenis-prevent
                      rows={6}
                      value={directBrief}
                      onChange={(e) => {
                        setDirectBrief(e.target.value);
                        if (errors.requirements && e.target.value.trim()) {
                          setErrors((prev) => ({
                            ...prev,
                            requirements: undefined,
                            form: undefined,
                          }));
                        }
                      }}
                      placeholder="Example: We need 3,000 copies of a 120-page textbook (A4 size, 80 GSM Maplitho inside in B&W, 250 GSM Art Card cover in 4-color CMYK with matte lamination and perfect binding) delivered to Guwahati within 2 weeks..."
                      className="w-full min-h-[160px] border-2 border-black rounded-none p-4 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB] transition-colors"
                    />

                    {errors.requirements && (
                      <div
                        role="alert"
                        data-testid="error-requirements"
                        className="mt-3 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                      >
                        ▲ {errors.requirements}
                      </div>
                    )}

                    {/* Action Bar below textarea */}
                    <div className="mt-4 pt-4 border-t-2 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="font-mono text-xs text-neutral-700">
                        Want to pick specific paper stocks, sizes, or bindery options?
                      </span>
                      <button
                        type="button"
                        data-testid="switch-to-detailed-specs-btn"
                        onClick={() => setMode("DETAILED_SPECS")}
                        className="min-h-[44px] self-start sm:self-auto border-2 border-black bg-white hover:bg-[#E30066] hover:text-white text-black font-mono text-xs font-bold uppercase tracking-wider px-4 py-2.5 shadow-[3px_3px_0px_0px_#000] transition-colors cursor-pointer"
                      >
                        + ADD DETAILED TECHNICAL SPECS (OPTIONAL)
                      </button>
                    </div>
                  </section>
                )}

                {/* ========================================================= */}
                {/* MODE 02: DETAILED SPECIFICATION BUILDER (OPTIONAL)        */}
                {/* ========================================================= */}
                {mode === "DETAILED_SPECS" && (
                  <section
                    aria-label="Detailed Specification Builder"
                    data-testid="mode-02-detailed-specs-panel"
                    className="border-2 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000] flex flex-col gap-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-black">
                      <div>
                        <span className="inline-block border border-black bg-[#E30066] text-white font-mono text-[10px] font-bold uppercase px-2 py-0.5 mb-1">
                          MODE 02 // UNRESTRICTED MULTI-SELECT BUILDER
                        </span>
                        <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                          TECHNICAL SPECIFICATION SELECTOR
                        </h2>
                      </div>
                      <span className="font-mono text-xs font-bold uppercase text-neutral-600">
                        SELECT OR SKIP ANY PARAMETER IN ANY ORDER
                      </span>
                    </div>

                    {errors.requirements && (
                      <div
                        role="alert"
                        data-testid="error-requirements"
                        className="border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                      >
                        ▲ {errors.requirements}
                      </div>
                    )}

                    {/* 1. WORK TYPES (Multi-Select Toggle Grid) */}
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <label className="text-sm sm:text-base font-black uppercase tracking-tight">
                          01 // WORK TYPES (SELECT ONE OR MULTIPLE)
                        </label>
                        <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                          MULTI-SELECT GRID
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {WORK_TYPE_OPTIONS.map((workType) => {
                          const selected =
                            specifications.workTypes.includes(workType);
                          return (
                            <button
                              key={workType}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                toggleMultiSelectItem("workTypes", workType)
                              }
                              className={`min-h-[44px] px-3.5 py-2.5 border-2 border-black text-left font-bold text-base sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#E30066] text-white shadow-[3px_3px_0px_0px_#000]"
                                  : "bg-white text-black hover:bg-neutral-100"
                              }`}
                            >
                              <span className="leading-snug">{workType}</span>
                              <span
                                className={`shrink-0 font-mono text-xs font-bold px-1.5 py-0.5 border border-current ${
                                  selected ? "bg-black text-white" : ""
                                }`}
                              >
                                {selected ? "✓" : "+"}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {hasCustomWorkTypeSelected && (
                        <div className="mt-3">
                          <label
                            htmlFor="custom-work-type-input"
                            className="block font-mono text-xs font-bold uppercase mb-1.5"
                          >
                            SPECIFY CUSTOM / OTHER PRINT WORK:
                          </label>
                          <input
                            id="custom-work-type-input"
                            type="text"
                            value={specifications.customWorkType || ""}
                            onChange={(e) =>
                              updateSpecField("customWorkType", e.target.value)
                            }
                            placeholder="e.g. Die-cut hangtags, wedding invitation boxes, academic certificates..."
                            className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#E30066]"
                          />
                        </div>
                      )}
                    </div>

                    {/* 2. QUANTITY & PAGE COUNT (2-Col Free Text Inputs) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-2 border-neutral-200">
                      <div>
                        <label
                          htmlFor="spec-quantity-input"
                          className="block text-sm sm:text-base font-black uppercase tracking-tight mb-1"
                        >
                          02 // QUANTITY / RUN SIZE
                        </label>
                        <p className="font-mono text-[11px] text-neutral-600 mb-2">
                          Single number or multi-run breakdown
                        </p>
                        <input
                          id="spec-quantity-input"
                          type="text"
                          value={specifications.quantity || ""}
                          onChange={(e) =>
                            updateSpecField("quantity", e.target.value)
                          }
                          placeholder="e.g. 2,500 or 1,000 / 2,500 / 5,000 across 3 titles"
                          className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="spec-page-count-input"
                          className="block text-sm sm:text-base font-black uppercase tracking-tight mb-1"
                        >
                          03 // PAGE COUNT (IF APPLICABLE)
                        </label>
                        <p className="font-mono text-[11px] text-neutral-600 mb-2">
                          Inner pages, sheets, or cover details
                        </p>
                        <input
                          id="spec-page-count-input"
                          type="text"
                          value={specifications.pageCount || ""}
                          onChange={(e) =>
                            updateSpecField("pageCount", e.target.value)
                          }
                          placeholder="e.g. 200 sheets / 400 pages + 4-page cover"
                          className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                        />
                      </div>
                    </div>

                    {/* 3. FINISHED SIZE / DIMENSIONS */}
                    <div className="pt-4 border-t-2 border-neutral-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <label className="text-sm sm:text-base font-black uppercase tracking-tight">
                          04 // FINISHED SIZE / DIMENSIONS
                        </label>
                        <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                          MULTI-SELECT PILLS + CUSTOM
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {DIMENSION_PILL_OPTIONS.map((dim) => {
                          const selected =
                            specifications.dimensions.includes(dim);
                          return (
                            <button
                              key={dim}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                toggleMultiSelectItem("dimensions", dim)
                              }
                              className={`min-h-[44px] px-3.5 py-2 border-2 border-black font-mono text-base sm:text-xs font-bold uppercase transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#00B7EB] text-black shadow-[3px_3px_0px_0px_#000]"
                                  : "bg-white text-black hover:bg-neutral-100"
                              }`}
                            >
                              {selected ? `✓ ${dim}` : dim}
                            </button>
                          );
                        })}
                      </div>

                      <input
                        type="text"
                        aria-label="Custom finished dimensions"
                        value={specifications.customDimensions || ""}
                        onChange={(e) =>
                          updateSpecField("customDimensions", e.target.value)
                        }
                        placeholder="Custom dimensions or unfolded size (e.g. 8.5 × 11 inches, 18 × 23 inch calendar)..."
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                    </div>

                    {/* 4. PAPER STOCK & GSM (INNER & COVER) */}
                    <div className="pt-4 border-t-2 border-neutral-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <label className="text-sm sm:text-base font-black uppercase tracking-tight">
                          05 // PAPER STOCK &amp; GSM (INNER &amp; COVER)
                        </label>
                        <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                          SELECT MULTIPLE FOR TEXT + COVER
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {PAPER_STOCK_PILL_OPTIONS.map((stock) => {
                          const selected =
                            specifications.paperStock.includes(stock);
                          return (
                            <button
                              key={stock}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                toggleMultiSelectItem("paperStock", stock)
                              }
                              className={`min-h-[44px] px-3.5 py-2 border-2 border-black font-mono text-base sm:text-xs font-bold uppercase transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#FFD700] text-black shadow-[3px_3px_0px_0px_#000]"
                                  : "bg-white text-black hover:bg-neutral-100"
                              }`}
                            >
                              {selected ? `✓ ${stock}` : stock}
                            </button>
                          );
                        })}
                      </div>

                      <input
                        type="text"
                        aria-label="Custom paper stock and GSM"
                        value={specifications.customPaperStock || ""}
                        onChange={(e) =>
                          updateSpecField("customPaperStock", e.target.value)
                        }
                        placeholder="Custom paper stock override (e.g. 80 GSM Maplitho inner + 300 GSM Art Card cover)..."
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#FFD700]"
                      />
                    </div>

                    {/* 5. COLOR & PRINTING MODE */}
                    <div className="pt-4 border-t-2 border-neutral-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <label className="text-sm sm:text-base font-black uppercase tracking-tight">
                          06 // COLOR &amp; PRINTING MODE
                        </label>
                        <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                          MULTI-SELECT PILLS
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {COLOR_MODE_PILL_OPTIONS.map((color) => {
                          const selected =
                            specifications.colorMode.includes(color);
                          return (
                            <button
                              key={color}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                toggleMultiSelectItem("colorMode", color)
                              }
                              className={`min-h-[44px] px-3.5 py-2 border-2 border-black font-mono text-base sm:text-xs font-bold uppercase transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#00B7EB] text-black shadow-[3px_3px_0px_0px_#000]"
                                  : "bg-white text-black hover:bg-neutral-100"
                              }`}
                            >
                              {selected ? `✓ ${color}` : color}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 6. BINDING & POST-PRESS FINISHING */}
                    <div className="pt-4 border-t-2 border-neutral-200">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <label className="text-sm sm:text-base font-black uppercase tracking-tight">
                          07 // BINDING &amp; POST-PRESS FINISHING
                        </label>
                        <span className="font-mono text-[11px] font-bold uppercase text-neutral-600">
                          UNRESTRICTED MULTI-SELECT
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {FINISHING_BINDING_PILL_OPTIONS.map((finish) => {
                          const selected =
                            specifications.finishingAndBinding.includes(finish);
                          return (
                            <button
                              key={finish}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                toggleMultiSelectItem(
                                  "finishingAndBinding",
                                  finish
                                )
                              }
                              className={`min-h-[44px] px-3.5 py-2 border-2 border-black font-mono text-base sm:text-xs font-bold uppercase transition-colors cursor-pointer ${
                                selected
                                  ? "bg-[#E30066] text-white shadow-[3px_3px_0px_0px_#000]"
                                  : "bg-white text-black hover:bg-neutral-100"
                              }`}
                            >
                              {selected ? `✓ ${finish}` : finish}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 7. FREEFORM NOTES BOX ALONGSIDE SPECS (SHARED STATE) */}
                    <div className="pt-4 border-t-2 border-black">
                      <label
                        htmlFor="detailed-mode-brief-textarea"
                        className="block text-sm sm:text-base font-black uppercase tracking-tight mb-1.5"
                      >
                        08 // PROJECT REQUIREMENTS &amp; ADDITIONAL NOTES
                      </label>
                      <p className="text-xs text-neutral-700 mb-2">
                        Shared with Mode 01 — include delivery timelines, packaging splits, or artwork links.
                      </p>
                      <textarea
                        id="detailed-mode-brief-textarea"
                        data-testid="direct-brief-textarea"
                        data-lenis-prevent
                        rows={4}
                        value={directBrief}
                        onChange={(e) => {
                          setDirectBrief(e.target.value);
                          if (errors.requirements && e.target.value.trim()) {
                            setErrors((prev) => ({
                              ...prev,
                              requirements: undefined,
                              form: undefined,
                            }));
                          }
                        }}
                        placeholder="Add any additional job description, delivery schedule, or custom notes..."
                        className="w-full min-h-[110px] border-2 border-black rounded-none p-3.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#E30066]"
                      />
                    </div>
                  </section>
                )}

                {/* ========================================================= */}
                {/* MANDATORY CLIENT & DELIVERY CREDENTIALS BLOCK             */}
                {/* ========================================================= */}
                <section
                  aria-label="Client and Delivery Credentials"
                  data-testid="client-credentials-panel"
                  className="border-2 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-black">
                    <div>
                      <span className="inline-block border border-black bg-[#FFD700] text-black font-mono text-[10px] font-bold uppercase px-2 py-0.5 mb-1">
                        MANDATORY DISPATCH CREDENTIALS
                      </span>
                      <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                        CLIENT &amp; DELIVERY CREDENTIALS
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-bold uppercase text-neutral-600">
                      * REQUIRED FIELDS
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* 1. FULL NAME / CONTACT PERSON * */}
                    <div>
                      <label
                        htmlFor="contact-fullname-input"
                        className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        FULL NAME / CONTACT PERSON *
                      </label>
                      <input
                        id="contact-fullname-input"
                        data-testid="input-fullName"
                        type="text"
                        required
                        value={contact.fullName}
                        onChange={(e) =>
                          updateContactField("fullName", e.target.value)
                        }
                        placeholder="e.g. Aarav Baruah"
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                      {errors.fullName && (
                        <div
                          role="alert"
                          data-testid="error-fullName"
                          className="mt-2 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                        >
                          ▲ {errors.fullName}
                        </div>
                      )}
                    </div>

                    {/* 2. PHONE / WHATSAPP NUMBER * */}
                    <div>
                      <label
                        htmlFor="contact-phone-input"
                        className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        PHONE / WHATSAPP NUMBER *
                      </label>
                      <input
                        id="contact-phone-input"
                        data-testid="input-phone"
                        type="tel"
                        required
                        value={contact.phone}
                        onChange={(e) =>
                          updateContactField("phone", e.target.value)
                        }
                        placeholder="e.g. +91 98640 12345"
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                      {errors.phone && (
                        <div
                          role="alert"
                          data-testid="error-phone"
                          className="mt-2 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                        >
                          ▲ {errors.phone}
                        </div>
                      )}
                    </div>

                    {/* 3. EMAIL ADDRESS * */}
                    <div>
                      <label
                        htmlFor="contact-email-input"
                        className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="contact-email-input"
                        data-testid="input-email"
                        type="email"
                        required
                        value={contact.email}
                        onChange={(e) =>
                          updateContactField("email", e.target.value)
                        }
                        placeholder="e.g. procurement@organization.com"
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                      {errors.email && (
                        <div
                          role="alert"
                          data-testid="error-email"
                          className="mt-2 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                        >
                          ▲ {errors.email}
                        </div>
                      )}
                    </div>

                    {/* 4. COMPANY / ORGANIZATION NAME (Optional) */}
                    <div>
                      <label
                        htmlFor="contact-company-input"
                        className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        COMPANY / ORGANIZATION NAME
                      </label>
                      <input
                        id="contact-company-input"
                        data-testid="input-companyName"
                        type="text"
                        value={contact.companyName || ""}
                        onChange={(e) =>
                          updateContactField("companyName", e.target.value)
                        }
                        placeholder="e.g. Assam Publication Board (Optional)"
                        className="w-full min-h-[44px] border-2 border-black rounded-none px-3.5 py-2.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                    </div>

                    {/* 5. FULL ADDRESS (BILLING / DELIVERY LOCATION) * */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-address-input"
                        className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        FULL ADDRESS (BILLING / DELIVERY LOCATION) *
                      </label>
                      <textarea
                        id="contact-address-input"
                        data-testid="input-address"
                        data-lenis-prevent
                        rows={2}
                        required
                        value={contact.address}
                        onChange={(e) =>
                          updateContactField("address", e.target.value)
                        }
                        placeholder="Enter street address, industrial estate / locality, city, state, and PIN code for delivery & GST invoicing..."
                        className="w-full min-h-[76px] border-2 border-black rounded-none p-3.5 text-base font-medium bg-[#F8F8F6] focus:bg-white focus:outline-none focus:border-[#00B7EB]"
                      />
                      {errors.address && (
                        <div
                          role="alert"
                          data-testid="error-address"
                          className="mt-2 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                        >
                          ▲ {errors.address}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Form-level validation or server error alert */}
                  {errors.form && (
                    <div
                      role="alert"
                      data-testid="error-form-banner"
                      className="mt-5 border-2 border-black bg-[#FFD700] text-black font-mono text-xs font-bold px-3 py-2"
                    >
                      ▲ {errors.form}
                    </div>
                  )}

                  {/* Submit Action Bar */}
                  <div className="mt-6 pt-5 border-t-2 border-black flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-mono text-xs text-neutral-700">
                      Direct dispatch to Aurora Fine Arts Estimating &amp; Prepress Desk.
                    </p>

                    <button
                      type="submit"
                      data-testid="submit-quote-btn"
                      disabled={isSubmitting}
                      className="min-h-[48px] w-full sm:w-auto border-2 border-black bg-black text-white hover:bg-[#00B7EB] hover:text-black font-mono text-sm font-bold uppercase tracking-wider px-8 py-3.5 shadow-[4px_4px_0px_0px_#000] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting
                        ? "DISPATCHING RFQ DOCKET..."
                        : "SUBMIT REQUEST FOR QUOTATION →"}
                    </button>
                  </div>
                </section>
              </form>
            )}
          </div>

          {/* =============================================================== */}
          {/* RIGHT PANE: LIVE SPECIFICATION MANIFEST + PLANT CONTACT CARD    */}
          {/* =============================================================== */}
          <aside
            aria-label="Live Specification Manifest and Plant Contact"
            data-testid="support-column"
            className="col-span-1 lg:col-span-4 w-full min-w-0 lg:sticky lg:top-28 flex flex-col gap-6"
          >
            {/* 1. LIVE SPECIFICATION MANIFEST CARD */}
            <div
              data-testid="specification-manifest-card"
              className="border-2 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-black">
                <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                  SPECIFICATION MANIFEST
                </h2>
                <span className="border border-black bg-[#FFD700] text-black font-mono text-[10px] font-bold uppercase px-2 py-0.5">
                  LIVE DOCKET
                </span>
              </div>

              {/* Status Telemetry Indicators */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                <div className="border-2 border-black p-2.5 bg-[#F8F8F6]">
                  <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500">
                    BRIEF / SPECS
                  </span>
                  <span
                    className={`font-mono text-xs font-bold uppercase ${
                      hasBriefEntered || hasSpecsSelected
                        ? "text-black"
                        : "text-neutral-500"
                    }`}
                  >
                    {hasBriefEntered || hasSpecsSelected
                      ? "✓ READY"
                      : "PENDING INPUT"}
                  </span>
                </div>

                <div className="border-2 border-black p-2.5 bg-[#F8F8F6]">
                  <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500">
                    CONTACT READY
                  </span>
                  <span
                    className={`font-mono text-xs font-bold uppercase ${
                      isContactReady ? "text-black" : "text-neutral-500"
                    }`}
                  >
                    {isContactReady ? "✓ VERIFIED" : "INCOMPLETE"}
                  </span>
                </div>
              </div>

              {/* Dynamic Preview List */}
              <div className="flex flex-col gap-3 text-xs border-t-2 border-black pt-4">
                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-0.5">
                    ACTIVE ENTRY MODE
                  </span>
                  <span className="font-mono font-bold uppercase">
                    {mode === "QUICK_BRIEF"
                      ? "01 // QUICK REQUIREMENT BRIEF"
                      : "02 // DETAILED SPECIFICATION BUILDER"}
                  </span>
                </div>

                <div>
                  <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-0.5">
                    DIRECT BRIEF STATUS
                  </span>
                  <p className="font-medium text-neutral-800 line-clamp-3">
                    {hasBriefEntered
                      ? directBrief.trim()
                      : "No written brief entered yet."}
                  </p>
                </div>

                {specifications.workTypes.length > 0 && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-1">
                      SELECTED WORK TYPES ({specifications.workTypes.length})
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {specifications.workTypes.map((wt) => (
                        <span
                          key={wt}
                          className="border border-black bg-[#E30066] text-white font-mono text-[10px] font-bold px-1.5 py-0.5"
                        >
                          {wt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(specifications.quantity?.trim() ||
                  specifications.pageCount?.trim()) && (
                  <div className="grid grid-cols-2 gap-2">
                    {specifications.quantity?.trim() && (
                      <div>
                        <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500">
                          QUANTITY / RUN
                        </span>
                        <span className="font-bold">
                          {specifications.quantity.trim()}
                        </span>
                      </div>
                    )}
                    {specifications.pageCount?.trim() && (
                      <div>
                        <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500">
                          PAGE COUNT
                        </span>
                        <span className="font-bold">
                          {specifications.pageCount.trim()}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {(specifications.dimensions.length > 0 ||
                  specifications.customDimensions?.trim()) && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-1">
                      DIMENSIONS
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {specifications.dimensions.map((d) => (
                        <span
                          key={d}
                          className="border border-black bg-[#00B7EB] text-black font-mono text-[10px] font-bold px-1.5 py-0.5"
                        >
                          {d}
                        </span>
                      ))}
                      {specifications.customDimensions?.trim() && (
                        <span className="border border-black bg-white text-black font-mono text-[10px] font-bold px-1.5 py-0.5">
                          {specifications.customDimensions.trim()}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {(specifications.paperStock.length > 0 ||
                  specifications.customPaperStock?.trim()) && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-1">
                      PAPER STOCK &amp; GSM
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {specifications.paperStock.map((p) => (
                        <span
                          key={p}
                          className="border border-black bg-[#FFD700] text-black font-mono text-[10px] font-bold px-1.5 py-0.5"
                        >
                          {p}
                        </span>
                      ))}
                      {specifications.customPaperStock?.trim() && (
                        <span className="border border-black bg-white text-black font-mono text-[10px] font-bold px-1.5 py-0.5">
                          {specifications.customPaperStock.trim()}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {specifications.colorMode.length > 0 && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-1">
                      COLOR MODE
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {specifications.colorMode.map((c) => (
                        <span
                          key={c}
                          className="border border-black bg-[#F8F8F6] text-black font-mono text-[10px] font-bold px-1.5 py-0.5"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {specifications.finishingAndBinding.length > 0 && (
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-1">
                      BINDING &amp; FINISHING
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {specifications.finishingAndBinding.map((f) => (
                        <span
                          key={f}
                          className="border border-black bg-[#F8F8F6] text-black font-mono text-[10px] font-bold px-1.5 py-0.5"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-neutral-300">
                  <span className="block font-mono text-[10px] font-bold uppercase text-neutral-500 mb-0.5">
                    CLIENT CREDENTIALS
                  </span>
                  <span className="font-bold block truncate">
                    {contact.fullName.trim() || "Name Pending"} •{" "}
                    {contact.phone.trim() || "Phone Pending"}
                  </span>
                </div>
              </div>
            </div>

            {/* 2. DIRECT BAMUNIMAIDAM PLANT CONTACT CARD */}
            <div className="border-2 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]">
              <h2
                data-testid="support-title"
                className="text-xl sm:text-2xl font-black uppercase tracking-tight leading-none mb-2"
              >
                BAMUNIMAIDAM PLANT DESK
              </h2>
              <p
                data-testid="support-subtitle"
                className="text-xs sm:text-sm font-medium text-neutral-700 mb-5 leading-relaxed"
              >
                Need urgent press scheduling or institutional tender assistance? Contact our production floor directly.
              </p>

              <div className="flex flex-col gap-3">
                <a
                  href="mailto:aurorafinearts14@gmail.com"
                  className="block border-2 border-black p-3.5 bg-white hover:bg-[#00B7EB] hover:text-black transition-colors"
                >
                  <span
                    data-testid="support-label-email"
                    className="block font-mono text-[10px] font-bold uppercase tracking-widest opacity-75 mb-0.5"
                  >
                    EMAIL DISPATCH
                  </span>
                  <span className="block text-sm font-black break-all">
                    aurorafinearts14@gmail.com
                  </span>
                </a>

                <a
                  href="tel:+917002034353"
                  className="block border-2 border-black p-3.5 bg-white hover:bg-[#E30066] hover:text-white transition-colors"
                >
                  <span
                    data-testid="support-label-phone"
                    className="block font-mono text-[10px] font-bold uppercase tracking-widest opacity-75 mb-0.5"
                  >
                    DIRECT PHONE / WHATSAPP
                  </span>
                  <span className="block text-base font-black">
                    +91 70020 34353
                  </span>
                </a>

                <div className="border-2 border-black p-3.5 bg-[#F8F8F6]">
                  <span
                    data-testid="support-label-address"
                    className="block font-mono text-[10px] font-bold uppercase tracking-widest opacity-75 mb-0.5"
                  >
                    MANUFACTURING PLANT
                  </span>
                  <address className="not-italic text-xs sm:text-sm font-bold leading-snug">
                    Aurora Fine Arts Press Complex
                    <br />
                    Industrial Estate, Bamunimaidam
                    <br />
                    Guwahati, Assam 781021, India
                  </address>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t-2 border-black flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                <span>18,000 SQ. FT. PLANT</span>
                <span className="px-2 py-0.5 bg-black text-white">
                  EST. 1996
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
