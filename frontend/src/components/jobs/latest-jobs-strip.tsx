"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CompanyLogo } from "@/components/company-logo";
import { useJobs } from "@/hooks/use-jobs";
import { timeAgo } from "@/lib/utils";

const DISMISS_KEY = "ah-hide-immediate-jobs";

export function ImmediateVacanciesPanel() {
  const [open, setOpen] = useState(false);
  const { data: rawJobs = [] } = useJobs("?sort=latest&limit=12");

  const jobs = [...rawJobs]
    .filter((j) => !j.status || j.status === "published")
    .sort((a, b) => {
      const timeA = new Date(a.publishedAt || a.createdAt || 0).getTime();
      const timeB = new Date(b.publishedAt || b.createdAt || 0).getTime();
      return timeB - timeA;
    })
    .slice(0, 3);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    const t = window.setTimeout(() => setOpen(true), 500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  if (!open || jobs.length === 0) return null;

  return (
    <aside
      role="dialog"
      aria-labelledby="immediate-jobs-title"
      className="vacancy-toast fixed right-3 top-[calc(3.5rem+12px)] z-40 w-[min(300px,calc(100vw-1.5rem))] overflow-hidden rounded-xl border border-[#e7e7f1] bg-white shadow-[0_16px_40px_rgba(27,36,55,0.16)] sm:right-5 sm:top-[calc(72px+14px)]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f5] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
          <h2 id="immediate-jobs-title" className="text-[13px] font-bold text-[#1b2437]">
            Immediate jobs
          </h2>
        </div>
        <button
          suppressHydrationWarning
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#8c8ca1] hover:bg-[#f4f5f7] hover:text-[#1b2437]"
        >
          <X size={16} />
        </button>
      </div>

      <ul>
        {jobs.map((job) => (
          <li key={job._id || job.slug} className="border-t border-[#f0f0f5] first:border-t-0">
            <Link href={`/jobs/${job.slug}`} className="flex items-start gap-2.5 px-3.5 py-2.5 hover:bg-[#f8f9ff]">
              <CompanyLogo name={job.company?.name} logo={job.company?.logo} size={36} className="shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-1 text-[13px] font-semibold text-[#1b2437]">{job.title}</span>
                <span className="mt-0.5 block truncate text-[11px] text-[#6c6c80]">
                  {job.company?.name || "Asian Hawks"}
                </span>
                <span className="mt-0.5 block text-[11px] font-medium text-[#275df5]">
                  {timeAgo(job.publishedAt || job.createdAt)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/jobs?sort=latest"
        className="block border-t border-[#e7e7f1] px-3.5 py-2 text-center text-[12px] font-semibold text-[#275df5] hover:underline"
      >
        View all
      </Link>
    </aside>
  );
}

export const LatestJobsStrip = ImmediateVacanciesPanel;
