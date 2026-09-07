"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ExclusiveOffer() {
  return (
    <section className="bg-white py-4">
      <div className="mx-auto w-full max-w-[var(--max-w)] px-4 sm:px-5">
        <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[#ffe0b8] bg-[#fff7ed] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <p className="text-[14px] leading-snug text-[#1b2437] sm:text-[15px]">
            <span className="font-bold">Get 7 job interviews</span>
            <span className="text-[#6c6c80]"> — ₹99/month, interviews guaranteed.</span>
          </p>
          <Link
            href="/signup?offer=99"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#275df5] px-4 text-[13px] font-semibold text-white hover:bg-[#1f4ed8]"
          >
            Register now
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
