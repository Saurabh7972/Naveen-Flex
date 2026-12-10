"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CaretDown,
  CaretUp,
  CheckCircle,
  PaperPlaneTilt,
  Phone,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { BUSINESS_CONFIG } from "@/lib/config";
import { buildQuickTopicWhatsAppUrl } from "@/lib/whatsapp";

export interface EnquiryContext {
  itemType: "service" | "product" | "post" | "general";
  itemName: string;
}

interface EnquiryModalProps {
  open: boolean;
  context: EnquiryContext;
  onClose: () => void;
}

const SERVICE_PRODUCT_OPTIONS = [
  "All Type Flex Printing",
  "Digital Printing",
  "Graphic Design",
  "Offset Printing",
  "Acrylic & Bank LED Boards",
  "UV Printing",
  "Banner / Standees",
  "Frosted Glass Film Cutting",
  "Vinyl Print",
  "Backlight & Bank LED Board",
  "Steel Name & Reception Board",
  "Memento",
  "Visiting Cards & Brochures",
  "General Printing Enquiry",
];

const QUICK_SIZES = ["6ft x 3ft", "10ft x 4ft", "12ft x 6ft", "Urgent Today"];

export function EnquiryModal({ open, context, onClose }: EnquiryModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <EnquiryModalDialog
          key={`${context.itemType}-${context.itemName}`}
          context={context}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function EnquiryModalDialog({
  context,
  onClose,
}: {
  context: EnquiryContext;
  onClose: () => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [itemName, setItemName] = useState(
    context.itemName || "General Printing Enquiry"
  );
  const [showOptional, setShowOptional] = useState(false);
  const [dimensions, setDimensions] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedResult, setSubmittedResult] = useState<{
    refCode: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          itemType: context.itemType,
          itemName,
          dimensions,
          message,
          whatsappOptIn: true,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || "Please check your name and mobile number.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitting(false);
        return;
      }

      setSubmittedResult({
        refCode: data.enquiry?.ref_code || "NP-2026",
        whatsappUrl: data.whatsappUrl,
      });
    } catch {
      setErrorMessage(
        "Could not submit right now. You can tap WhatsApp below to chat directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#0d1b36]/60 backdrop-blur-sm"
      />

      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className="relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#e1e8f2] bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-[#e1e8f2] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563eb]">
              Quick Print Quote · 15 sec
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-0.5 text-lg font-bold text-[#0f172a]"
            >
              Request Callback or Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#e1e8f2] text-[#475569] transition hover:bg-[#f4f7fc] hover:text-[#0f172a]"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        {submittedResult ? (
          <div className="p-6">
            <div className="rounded-2xl border border-[#dbe6f7] bg-[#f4f7fc] p-5 text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#2563eb] text-white">
                <CheckCircle size={26} weight="fill" />
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563eb]">
                Saved · Ref {submittedResult.refCode}
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#0f172a]">
                Thanks, {name}!
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                We received your enquiry for <strong>{itemName}</strong>. Tap below to send it straight to Naveen Printers on WhatsApp for fast pricing.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={submittedResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#198f48] active:scale-[0.98]"
                >
                  <WhatsappLogo size={20} weight="fill" />
                  Open in WhatsApp
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d0dcf0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:bg-[#f8faff]"
                >
                  <Phone size={15} weight="bold" />
                  Call {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full rounded-xl py-2 text-xs font-semibold text-[#475569] hover:text-[#0f172a]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <div>
              <label
                htmlFor="enq-item"
                className="mb-1.5 block text-xs font-semibold text-[#0f172a]"
              >
                Looking for
              </label>
              <select
                id="enq-item"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full rounded-xl border border-[#cbd6e6] bg-[#f4f7fc] px-3.5 py-2.5 text-sm font-medium text-[#0f172a] focus:border-[#2563eb] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
              >
                {!SERVICE_PRODUCT_OPTIONS.includes(itemName) && (
                  <option value={itemName}>{itemName}</option>
                )}
                {SERVICE_PRODUCT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="enq-name"
                className="mb-1.5 block text-xs font-semibold text-[#0f172a]"
              >
                Your Name *
              </label>
              <input
                id="enq-name"
                type="text"
                required
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-[#cbd6e6] bg-white px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#7a899e] focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
              />
              {fieldErrors.name && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enq-phone"
                className="mb-1.5 block text-xs font-semibold text-[#0f172a]"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="enq-phone"
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-xl border border-[#cbd6e6] bg-white px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#7a899e] focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
              )}
            </div>

            <div className="rounded-xl border border-[#e1e8f2] bg-[#f8faff] px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => setShowOptional((prev) => !prev)}
                className="flex w-full items-center justify-between text-xs font-semibold text-[#2563eb]"
              >
                <span>Add size, quantity or note (optional)</span>
                {showOptional ? (
                  <CaretUp size={14} weight="bold" />
                ) : (
                  <CaretDown size={14} weight="bold" />
                )}
              </button>

              {showOptional && (
                <div className="mt-3 space-y-3 border-t border-[#e1e8f2] pt-3">
                  <div>
                    <input
                      type="text"
                      aria-label="Size or quantity"
                      value={dimensions}
                      onChange={(e) => setDimensions(e.target.value)}
                      placeholder="Size or qty (e.g. 10x4 ft, 2 pcs)"
                      className="w-full rounded-xl border border-[#cbd6e6] bg-white px-3 py-2 text-xs text-[#0f172a] placeholder:text-[#7a899e] focus:border-[#2563eb] focus:outline-none"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {QUICK_SIZES.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDimensions(preset)}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                            dimensions === preset
                              ? "border-[#2563eb] bg-[#2563eb] text-white"
                              : "border-[#d8e1ef] bg-white text-[#475569]"
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    aria-label="Notes"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any short note (optional)..."
                    className="w-full rounded-xl border border-[#cbd6e6] bg-white px-3 py-2 text-xs text-[#0f172a] placeholder:text-[#7a899e] focus:border-[#2563eb] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0d1b36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2563eb] active:scale-[0.98] disabled:opacity-60"
            >
              <PaperPlaneTilt size={17} weight="bold" />
              {submitting ? "Sending..." : "Get Instant Quote"}
            </button>

            <div className="border-t border-[#eef2f8] pt-3 text-center">
              <a
                href={buildQuickTopicWhatsAppUrl(itemName)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#157a3d] hover:underline"
              >
                <WhatsappLogo size={16} weight="fill" />
                Skip form &amp; chat directly on WhatsApp
              </a>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
