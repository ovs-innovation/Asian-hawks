"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_LOGO = "/logo.png";

export function resolveCompanyLogo(name?: string, logo?: string) {
  if (logo && logo.trim() && !logo.includes("/banks/")) return logo;
  return DEFAULT_LOGO;
}

export function CompanyLogo({
  name,
  logo,
  className,
  size = 40,
}: {
  name?: string;
  logo?: string;
  className?: string;
  size?: number;
}) {
  const src = resolveCompanyLogo(name, logo);
  const [failed, setFailed] = useState(false);
  const initials = (name || "AH")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  if (failed) {
    return (
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-[10px] border border-[#e5e7eb] bg-[#f8fafc] text-[12px] font-bold text-[#0f5daa]",
          className
        )}
        style={{ width: size, height: size }}
      >
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name || "Company"}
      width={size}
      height={size}
      className={cn(
        "shrink-0 rounded-[10px] border border-[#e5e7eb] bg-white object-contain p-1",
        className
      )}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}
