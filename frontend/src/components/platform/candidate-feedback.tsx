"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

const REVIEWS = [
  {
    name: "Priya Shah",
    city: "Ahmedabad",
    quote: "Salary range and requirements were listed clearly. Applied the same afternoon and got a callback in two days.",
    role: "Probationary Officer",
    industry: "Retail Banking",
    color: "#03224c",
  },
  {
    name: "Rahul Sharma",
    city: "Pune",
    quote: "ATS resume downloaded in one click. Recruiter opened it and called the next morning.",
    role: "Relationship Manager",
    industry: "Private Banking",
    color: "#0f5daa",
  },
  {
    name: "Neha Kapoor",
    city: "Delhi",
    quote: "One account for jobs, resume, and training. No extra sign-ups, no confusion.",
    role: "Customer Operations Officer",
    industry: "Financial Services",
    color: "#b31b43",
  },
  {
    name: "Amit Patel",
    city: "Surat",
    quote: "Course preparation module showed syllabus and practice test schedule up front. Prepared for the exact role.",
    role: "Branch Executive",
    industry: "Banking Operations",
    color: "#275df5",
  },
  {
    name: "Sneha Iyer",
    city: "Mumbai",
    quote: "Filters actually worked — banking + 0–2 years. Shortlist was small and very relevant.",
    role: "Risk & Credit Analyst",
    industry: "NBFC & Lending",
    color: "#5b21ea",
  },
  {
    name: "Vikram Singh",
    city: "Jaipur",
    quote: "Interview schedule was clearly updated. The Asian Hawks placement support was responsive throughout.",
    role: "Credit Officer",
    industry: "Commercial Finance",
    color: "#0b6e4f",
  },
];

function Stars() {
  return (
    <span className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="h-3 w-3 fill-[#275df5]">
          <path d="M6 0.8l1.4 3 3.3.4-2.4 2.3.6 3.3L6 8.3 3.1 9.8l.6-3.3L1.3 4.2l3.3-.4L6 .8z" />
        </svg>
      ))}
    </span>
  );
}

export function CandidateFeedback() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    if (!scroller.current) return;
    scroller.current.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  return (
    <section className="border-b border-[#ececf4] bg-white py-8 sm:py-10">
      <div className="mx-auto w-full max-w-[var(--max-w)] px-4 sm:px-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[22px] font-bold text-[#1b2437] sm:text-[24px]">
              What job seekers say about Asian Hawks
            </h2>
            <p className="mt-1 text-[14px] text-[#6c6c80]">Real feedback from verified candidates.</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous reviews"
              className="grid h-9 w-9 place-items-center rounded-full border border-[#e7e7f1] bg-white text-[#1b2437] hover:border-[#c5d4e8]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => move(1)}
              aria-label="Next reviews"
              className="grid h-9 w-9 place-items-center rounded-full border border-[#e7e7f1] bg-white text-[#1b2437] hover:border-[#c5d4e8]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-5 flex gap-3">
          <div className="hidden w-[168px] shrink-0 flex-col items-center justify-center rounded-xl border border-[#e8eef5] bg-[#f8f9ff] px-4 py-6 text-center lg:flex">
            <p className="font-display text-[40px] font-bold leading-none text-[#1b2437]">4.8</p>
            <span className="mt-2">
              <Stars />
            </span>
            <p className="mt-2 text-[12px] leading-snug text-[#6c6c80]">1,240 candidate reviews</p>
          </div>

          <div
            ref={scroller}
            className="ah-hide-scroll flex min-w-0 flex-1 gap-3 overflow-x-auto scroll-smooth pb-1"
          >
            {REVIEWS.map((item) => (
              <article
                key={item.name}
                className="flex w-[276px] shrink-0 flex-col rounded-xl border border-[#e8eef5] bg-white p-4"
              >
                <Stars />
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#3d4663]">“{item.quote}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
                    style={{ background: item.color }}
                  >
                    {item.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-[#1b2437]">{item.name}</span>
                    <span className="block text-[12px] text-[#6c6c80]">{item.city}</span>
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#f8f9ff] px-2.5 py-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-blue-100 text-[#0f5daa]">
                    <CheckCircle2 size={13} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#8c8ca1]">Placed in</span>
                    <span className="block truncate text-[12px] font-semibold text-[#1b2437]">
                      {item.role} · {item.industry}
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
