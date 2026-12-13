"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle repeating crochet chain-stitch hairline motif used as a section divider.
 */
export function CrochetStitchDivider({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const stroke = tone === "dark" ? "rgba(231, 198, 151, 0.28)" : "rgba(25, 22, 19, 0.14)";
  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden leading-none select-none", className)}
    >
      <svg
        className="h-3 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 1200 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`crochet-chain-${tone}`}
            x="0"
            y="0"
            width="24"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 6 C4 1.5, 8 1.5, 12 6 C16 10.5, 20 10.5, 24 6"
              stroke={stroke}
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M0 6 C4 10.5, 8 10.5, 12 6 C16 1.5, 20 1.5, 24 6"
              stroke={stroke}
              strokeWidth="0.7"
              strokeDasharray="2 2"
              fill="none"
            />
          </pattern>
        </defs>
        <rect width="1200" height="12" fill={`url(#crochet-chain-${tone})`} />
      </svg>
    </div>
  );
}

/**
 * Resilient image component enforcing Zero-Broken-Image policy with a woven cotton fallback.
 */
export function AtelierImage({
  src,
  alt,
  className = "",
  loading = "lazy",
}: {
  src?: string | null;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full flex-col items-center justify-center bg-[#EFECE5] px-6 text-center text-[#5C564E]",
          className
        )}
      >
        <svg
          className="mb-3 h-10 w-10 text-[#8A561D]/75"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" />
          <path
            d="M14 24 C18 16, 30 16, 34 24 C30 32, 18 32, 14 24 Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="24" cy="24" r="3.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="font-display text-sm text-[#191613]">{alt}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
