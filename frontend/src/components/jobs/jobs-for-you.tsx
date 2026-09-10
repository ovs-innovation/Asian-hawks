"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CompanyLogo } from "@/components/company-logo";
import { IconBriefcase, IconPin, IconRupee } from "@/components/icons/naukri-icons";
import type { DemoJob } from "@/lib/demo-data";
import { formatSalary, timeAgo } from "@/lib/utils";

type Track = "private" | "banking" | "latest";

type CardJob = {
  key: string;
  href: string;
  title: string;
  company: string;
  logo?: string;
  experience: string;
  salary: string;
  location: string;
  tags: string[];
  posted?: string;
  isNew?: boolean;
};

const HIRING_COMPANIES = [
  { name: "Asian Hawks Manpower", logo: "/logo.png", tag: "Staffing Solutions", href: "/jobs" },
  { name: "Apex Financial Network", logo: "/logo.png", tag: "Banking Operations", href: "/jobs?keyword=Banking" },
  { name: "Horizon Retail Services", logo: "/logo.png", tag: "Field Operations", href: "/jobs?keyword=Field" },
  { name: "Prime Capital Associates", logo: "/logo.png", tag: "Customer Support", href: "/jobs?keyword=Support" },
  { name: "National Staffing Partners", logo: "/logo.png", tag: "Corporate Hiring", href: "/jobs" },
  { name: "Vanguard Enterprise", logo: "/logo.png", tag: "Finance & Accounts", href: "/jobs?keyword=Finance" },
];

function city(location?: string) {
  if (!location) return "Pan India";
  return location.split(",")[0]?.trim() || location;
}

function isNew(date?: string | Date) {
  if (!date) return false;
  const diff = Date.now() - new Date(date).getTime();
  return diff >= 0 && diff <= 3 * 86400000;
}

function fromLive(job: DemoJob): CardJob {
  const date = job.publishedAt || job.createdAt;
  const tags = (job.skills || []).slice(0, 3);
  if (!tags.length && job.category) tags.push(job.category.replace(" Jobs", ""));
  return {
    key: job._id || job.slug,
    href: `/jobs/${job.slug}`,
    title: job.title,
    company: job.company?.name || "Asian Hawks",
    logo: job.company?.logo,
    experience: job.experience || "Any",
    salary: formatSalary(job.minSalary, job.maxSalary, job.currency || "INR"),
    location: city(job.location),
    tags,
    posted: date ? timeAgo(date) : undefined,
    isNew: isNew(date),
  };
}

function scrollBy(ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1, amount: number) {
  ref.current?.scrollBy({ left: dir * amount, behavior: "smooth" });
}

function Arrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <div className="flex shrink-0 gap-2">
      <button
        suppressHydrationWarning
        type="button"
        onClick={onPrev}
        aria-label="Previous"
        className="grid h-9 w-9 place-items-center rounded-full border border-[#e7e7f1] bg-white text-[#1b2437] hover:border-[#c5d4e8]"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        suppressHydrationWarning
        type="button"
        onClick={onNext}
        aria-label="Next"
        className="grid h-9 w-9 place-items-center rounded-full border border-[#e7e7f1] bg-white text-[#1b2437] hover:border-[#c5d4e8]"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

function JobTile({ job }: { job: CardJob }) {
  return (
    <Link
      href={job.href}
      className="flex w-[300px] shrink-0 flex-col rounded-xl border border-[#e7e7f1] bg-white p-4 hover:shadow-[0_8px_24px_rgba(39,93,245,0.1)]"
    >
      <span className="flex items-start justify-between gap-2">
        <CompanyLogo name={job.company} logo={job.logo} size={48} className="rounded-[10px]" />
        {job.isNew ? (
          <span className="rounded bg-[#e8f8ef] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#128c4b]">New</span>
        ) : (
          <span className="text-[11px] font-medium text-[#00a86b]">{job.posted}</span>
        )}
      </span>
      <span className="mt-3 line-clamp-2 min-h-[44px] text-[16px] font-semibold leading-snug text-[#1b2437]">{job.title}</span>
      <span className="mt-1 truncate text-[13px] text-[#6c6c80]">{job.company}</span>
      <span className="mt-3 flex flex-col gap-1.5 text-[12px] text-[#474d6a]">
        <span className="inline-flex items-center gap-1.5">
          <IconBriefcase className="h-3.5 w-3.5 text-[#8c8ca1]" />
          {job.experience}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconRupee className="h-3.5 w-3.5 text-[#8c8ca1]" />
          {job.salary}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconPin className="h-3.5 w-3.5 text-[#8c8ca1]" />
          {job.location}
        </span>
      </span>
      {job.tags.length ? (
        <span className="mt-3 flex flex-wrap gap-1.5">
          {job.tags.map((tag) => (
            <span key={tag} className="rounded bg-[#f4f5f7] px-2 py-0.5 text-[11px] text-[#474d6a]">
              {tag}
            </span>
          ))}
        </span>
      ) : null}
    </Link>
  );
}

export function JobsForYou({ jobs }: { jobs: DemoJob[] }) {
  const [track, setTrack] = useState<Track>("private");
  const companyTrack = useRef<HTMLDivElement>(null);
  const jobsTrack = useRef<HTMLDivElement>(null);

  const published = useMemo(
    () => jobs.filter((j) => !j.status || j.status === "published"),
    [jobs]
  );

  const lists = useMemo(() => {
    const live = published.map(fromLive);
    const latest = [...published]
      .sort((a, b) => {
        const ta = new Date(a.publishedAt || a.createdAt || 0).getTime();
        const tb = new Date(b.publishedAt || b.createdAt || 0).getTime();
        return tb - ta;
      })
      .slice(0, 8)
      .map(fromLive);

    const banking = published
      .filter((j) => {
        const cat = (j.category || "").toLowerCase();
        const title = (j.title || "").toLowerCase();
        return cat.includes("bank") || title.includes("bank");
      })
      .slice(0, 8)
      .map(fromLive);

    return {
      private: live.slice(0, 8),
      latest,
      banking: banking.length > 0 ? banking : live.slice(0, 8),
    };
  }, [published]);

  const tabs: { id: Track; label: string; href: string }[] = [
    { id: "private", label: "Private", href: "/private-jobs" },
    { id: "banking", label: "Banking", href: "/jobs?keyword=Bank" },
    { id: "latest", label: "Latest", href: "/jobs?sort=latest" },
  ];
  const active = tabs.find((t) => t.id === track)!;
  const items = lists[track];

  const hiring = useMemo(() => {
    const extra = published[0]?.company
      ? [
          {
            name: published[0].company.name,
            logo: published[0].company.logo || "/logo.png",
            tag: published[0].company.industry || "Staffing",
            href: "/jobs",
          },
        ]
      : [];
    const names = new Set(HIRING_COMPANIES.map((c) => c.name.toLowerCase()));
    return [...extra.filter((c) => !names.has(c.name.toLowerCase())), ...HIRING_COMPANIES];
  }, [published]);

  return (
    <section className="bg-white py-8 sm:py-10">
      <div className="mx-auto w-full max-w-[var(--max-w)] px-4 sm:px-5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[22px] font-bold text-[#1b2437] sm:text-[24px]">Top hiring partners</h2>
            <p className="mt-1 text-[14px] text-[#6c6c80]">Staffing partners and employers with live openings.</p>
          </div>
          <Arrows onPrev={() => scrollBy(companyTrack, -1, 220)} onNext={() => scrollBy(companyTrack, 1, 220)} />
        </div>
        <div ref={companyTrack} className="ah-hide-scroll mt-4 flex gap-3 overflow-x-auto pb-1">
          {hiring.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="flex w-[168px] shrink-0 flex-col items-center rounded-xl border border-[#e7e7f1] bg-white px-3 py-4 text-center hover:shadow-[0_8px_20px_rgba(39,93,245,0.08)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-xl border border-[#f0f0f5] bg-white p-1.5">
                <CompanyLogo name={c.name} logo={c.logo} size={44} />
              </span>
              <span className="mt-3 line-clamp-2 min-h-[36px] text-[13px] font-semibold leading-snug text-[#1b2437]">{c.name}</span>
              <span className="mt-1 text-[11px] text-[#6c6c80]">{c.tag}</span>
              <span className="mt-2 text-[12px] font-semibold text-[#275df5]">View jobs</span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[22px] font-bold text-[#1b2437] sm:text-[24px]">Jobs for you</h2>
            <p className="mt-1 text-[14px] text-[#6c6c80]">Same details you see on a Naukri job card.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href={active.href} className="hidden text-[14px] font-semibold text-[#275df5] hover:underline sm:inline">
              View all
            </Link>
            <Arrows onPrev={() => scrollBy(jobsTrack, -1, 316)} onNext={() => scrollBy(jobsTrack, 1, 316)} />
          </div>
        </div>

        <div className="mt-4 flex gap-5 border-b border-[#e7e7f1]">
          {tabs.map((t) => (
            <button
              suppressHydrationWarning
              key={t.id}
              type="button"
              onClick={() => setTrack(t.id)}
              className={
                track === t.id
                  ? "-mb-px border-b-2 border-[#275df5] pb-2.5 text-[14px] font-semibold text-[#275df5]"
                  : "pb-2.5 text-[14px] font-medium text-[#6c6c80]"
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        {items.length ? (
          <div ref={jobsTrack} className="ah-hide-scroll mt-4 flex gap-3 overflow-x-auto pb-1">
            {items.map((job) => (
              <JobTile key={job.key} job={job} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-[14px] text-[#6c6c80]">No jobs in this list right now.</p>
        )}

        <Link href={active.href} className="mt-4 inline-block text-[14px] font-semibold text-[#275df5] hover:underline sm:hidden">
          View all
        </Link>
      </div>
    </section>
  );
}
