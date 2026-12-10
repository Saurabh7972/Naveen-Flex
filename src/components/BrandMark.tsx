"use client";

export function BrandMark({
  size = 38,
  inverted = false,
}: {
  size?: number;
  inverted?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-bold tracking-tight transition-transform ${
        inverted
          ? "border border-white/15 bg-[#15294f] text-[#cfe1ff]"
          : "bg-[#0d1b36] text-white shadow-xs"
      }`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M6 18V6L14.5 18V6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.5" cy="7" r="2" fill="#3b82f6" />
        <circle cx="18.5" cy="17" r="1.5" fill="#93c5fd" />
      </svg>
    </span>
  );
}
