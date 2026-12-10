"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  ArrowUpRight,
  CheckCircle,
  Star,
} from "@phosphor-icons/react";
import type { ReviewsPayload } from "@/lib/google-reviews";
import { BUSINESS_CONFIG } from "@/lib/config";

const AVATAR_TONES = [
  "bg-[#dbeafe] text-[#1e3a8a]",
  "bg-[#0d1b36] text-white",
  "bg-[#2563eb] text-white",
  "bg-[#1e40af] text-white",
  "bg-[#0f766e] text-white",
  "bg-[#334155] text-white",
];

function GoogleBadgeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.74-2.4 3.58v2.98h3.88c2.27-2.09 3.54-5.17 3.54-8.8Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-2.98c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.08C3.25 21.31 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3A7.12 7.12 0 0 1 4.9 12c0-.8.14-1.57.38-2.3V6.62H1.28A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.08Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.28 6.62l4 3.08c.95-2.85 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

export function ReviewsSection({ initialData }: { initialData: ReviewsPayload }) {
  const shouldReduceMotion = useReducedMotion();
  const [data, setData] = useState<ReviewsPayload>(initialData);
  const [startIndex, setStartIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string>("");

  const reviews = data.reviews;
  const pageSize = 3;
  const visibleReviews =
    reviews.length <= pageSize
      ? reviews
      : Array.from({ length: pageSize }, (_, idx) => reviews[(startIndex + idx) % reviews.length]);

  function handlePrev() {
    if (reviews.length <= 1) return;
    setStartIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }

  function handleNext() {
    if (reviews.length <= 1) return;
    setStartIndex((prev) => (prev + 1) % reviews.length);
  }

  function toggleExpand(key: string) {
    setExpandedIds((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  async function handleSyncReviews() {
    setSyncing(true);
    setSyncMessage("");
    try {
      const res = await fetch("/api/reviews/sync", { method: "POST" });
      const updated = await res.json();
      if (res.ok && Array.isArray(updated.reviews)) {
        setData({
          reviews: updated.reviews,
          rating: updated.rating,
          totalReviews: updated.totalReviews,
          lastSyncedAt: updated.lastSyncedAt,
          syncMode: updated.syncMode,
          isLiveConfigured: updated.isLiveConfigured,
          googleMapsUrl: updated.googleMapsUrl,
        });
        setSyncMessage(updated.note || "Google reviews synced.");
      } else {
        setSyncMessage(updated.error || "Unable to sync right now.");
      }
    } catch {
      setSyncMessage("Network error while checking Google reviews.");
    } finally {
      setSyncing(false);
    }
  }

  const formattedSyncTime = (() => {
    try {
      return new Date(data.lastSyncedAt).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Recently";
    }
  })();

  return (
    <section id="reviews" className="border-t border-[#e1e8f2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <GoogleBadgeIcon size={24} />
              <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
                Google reviews
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dbe6f7] bg-[#f4f7fc] px-2.5 py-1 text-[11px] font-semibold text-[#1e40af]">
                <CheckCircle size={13} weight="fill" />
                {data.syncMode === "live_google_places_api"
                  ? "Live Google Sync"
                  : "Synced Review Store"}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-sm">
              <span className="font-bold tabular-nums text-[#0f172a]">
                {data.rating.toFixed(1)}
              </span>
              <span className="flex items-center gap-0.5 text-[#f59e0b]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} weight="fill" />
                ))}
              </span>
              <span className="text-[#475569]">{data.totalReviews} reviews</span>
              <span className="text-xs text-[#64748b]">· Last synced {formattedSyncTime}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSyncReviews}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6e0ee] bg-[#f4f7fc] px-3 py-2 text-xs font-semibold text-[#1e40af] transition hover:border-[#2563eb]/40 hover:bg-[#e9f0fc] disabled:opacity-60"
            >
              <ArrowsClockwise
                size={15}
                weight="bold"
                className={syncing ? "animate-spin" : ""}
              />
              {syncing ? "Syncing..." : "Sync Reviews"}
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6e0ee] bg-white text-[#0f172a] transition hover:border-[#2563eb] hover:bg-[#f4f7fc]"
              >
                <ArrowLeft size={16} weight="bold" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6e0ee] bg-white text-[#0f172a] transition hover:border-[#2563eb] hover:bg-[#f4f7fc]"
              >
                <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>

        {syncMessage && (
          <p className="mt-3 rounded-xl border border-[#dbe6f7] bg-[#f4f7fc] px-3.5 py-2 text-xs text-[#1e40af]">
            {syncMessage}
          </p>
        )}

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleReviews.map((review, index) => {
            const isExpanded = Boolean(expandedIds[review.external_id]);
            const shouldTruncate = review.text.length > 135;
            const displayText =
              shouldTruncate && !isExpanded
                ? `${review.text.slice(0, 132).trim()}...`
                : review.text;
            const initial = review.author_name.charAt(0).toUpperCase();
            const toneClass = AVATAR_TONES[(review.id + index) % AVATAR_TONES.length];

            return (
              <motion.article
                key={`${review.external_id}-${startIndex}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: index * 0.05 }}
                className="flex flex-col justify-between rounded-2xl border border-[#e1e8f2] bg-[#f8faff] p-5 transition hover:border-[#bfd2f2] hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${toneClass}`}
                      >
                        {initial}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#0f172a]">
                          {review.author_name}
                        </p>
                        <p className="text-xs text-[#64748b]">{review.relative_time}</p>
                      </div>
                    </div>
                    <GoogleBadgeIcon size={16} />
                  </div>

                  <div className="mt-3 flex items-center gap-0.5 text-[#f59e0b]">
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star key={starIdx} size={14} weight="fill" />
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    &ldquo;{displayText}&rdquo;{" "}
                    {shouldTruncate && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(review.external_id)}
                        className="font-semibold text-[#2563eb] hover:underline"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    )}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={data.googleMapsUrl || BUSINESS_CONFIG.googleSearchReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#d6e0ee] bg-white px-5 py-2.5 text-sm font-semibold text-[#2563eb] shadow-xs transition hover:border-[#93b4f5] hover:bg-[#f4f7fc]"
          >
            <GoogleBadgeIcon size={16} />
            Read all reviews on Google
            <ArrowUpRight size={15} weight="bold" />
          </a>
        </div>
      </div>
    </section>
  );
}
