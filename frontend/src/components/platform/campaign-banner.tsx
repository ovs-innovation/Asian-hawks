"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const BANKS = [
  { name: "SBI", src: "/banks/sbi.svg" },
  { name: "HDFC", src: "/banks/hdfc.svg" },
  { name: "ICICI", src: "/banks/icici.svg" },
  { name: "Axis", src: "/banks/axis.svg" },
  { name: "PNB", src: "/banks/pnb.svg" },
  { name: "Kotak", src: "/banks/kotak.svg" },
];

function LogoColumn({
  items,
  direction,
}: {
  items: typeof BANKS;
  direction: "up" | "down";
}) {
  const loop = [...items, ...items];
  return (
    <div className="h-[220px] overflow-hidden">
      <div className={direction === "up" ? "ah-logo-up" : "ah-logo-down"}>
        {loop.map((bank, i) => (
          <div
            key={`${bank.name}-${i}`}
            className="mb-2 flex h-[52px] w-[108px] items-center justify-center rounded-[12px] bg-white px-2.5 shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bank.src} alt="" className="h-6 w-full max-w-[88px] object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CampaignBanner() {
  const colA = [BANKS[0], BANKS[1], BANKS[2]];
  const colB = [BANKS[3], BANKS[4], BANKS[5]];
  const colC = [BANKS[1], BANKS[3], BANKS[0], BANKS[5]];

  return (
    <section className="bg-white py-4">
      <div className="mx-auto w-full max-w-[var(--max-w)] px-4 sm:px-5">
        <div className="relative overflow-hidden rounded-[22px] bg-[#5b21ea]">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 20%, #fff 0 1px, transparent 1.5px), radial-gradient(circle at 80% 80%, #fff 0 1px, transparent 1.5px)",
              backgroundSize: "22px 22px",
            }}
          />

          <div className="relative flex items-center gap-5 px-4 py-4 sm:gap-7 sm:px-5 sm:py-[18px]">
            <div className="hidden h-[148px] w-[148px] shrink-0 flex-col items-center justify-center rounded-[18px] bg-white px-3 sm:flex">
              <BrandLogo href={null} height={36} className="justify-center [&_img]:max-w-[120px]" />
              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8c8ca1]">Presents</p>
              <p className="mt-0.5 text-[20px] font-black leading-none tracking-tight text-[#03224c]">
                Hawk<span className="text-[#b31b43]">Hire</span>
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#275df5]">26</p>
            </div>

            <div className="min-w-0 flex-1 py-1">
              <p className="text-[20px] font-bold leading-[1.2] text-white sm:text-[24px]">
                Stand out to recruiters nationwide
              </p>
              <p className="mt-1.5 max-w-[420px] text-[13px] leading-snug text-white/80 sm:text-[14px]">
                Free ATS resume, live jobs, and 7 interviews for ₹99 a month.
              </p>
              <Link
                href="/resume-builder/edit?template=ats"
                className="mt-3.5 inline-flex h-10 items-center rounded-full bg-[#ffe14a] px-5 text-[13px] font-bold text-[#1b2437] hover:bg-[#ffd400]"
              >
                Create my resume
              </Link>
            </div>

            <div className="ah-logo-track relative hidden h-[148px] w-[320px] shrink-0 overflow-hidden lg:block">
              <div className="absolute -right-4 -top-6 flex rotate-[-12deg] gap-2">
                <LogoColumn items={colA} direction="up" />
                <LogoColumn items={colB} direction="down" />
                <LogoColumn items={colC} direction="up" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
