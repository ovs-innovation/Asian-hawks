"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toast } from "sonner";
import { formatSalary, timeAgo } from "@/lib/utils";
import type { DemoJob } from "@/lib/demo-data";
import { CompanyLogo } from "@/components/company-logo";
import { IconBriefcase, IconPin, IconRupee } from "@/components/icons/naukri-icons";
import type { RootState } from "@/store";
import { updateUser } from "@/store/authSlice";
import { api } from "@/lib/api";

export function JobCard({
  job,
  href,
  preview = false,
}: {
  job: Partial<DemoJob> & { _id?: string; title?: string; createdAt?: string; publishedAt?: string };
  variant?: "grid" | "list";
  href?: string;
  preview?: boolean;
}) {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);

  const companyName = job.company?.name || "Asian Hawks Manpower Services Pvt. Ltd.";
  const location = (job.location || job.company?.location || "Pan India").split(",")[0];
  const cardHref = href || (job.slug ? `/jobs/${job.slug}` : "/signup");
  const salary = formatSalary(job.minSalary, job.maxSalary, job.currency || "INR");
  const posted = job.publishedAt || job.createdAt;
  const skills = (job.skills || []).slice(0, 4);
  const isSaved = Boolean(job._id && user?.savedJobs?.includes(String(job._id)));

  async function handleToggleSave(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.error("Please sign in to save jobs");
      return;
    }
    if (!job._id) return;
    try {
      const res = await api<{ saved: boolean; savedJobs: string[] }>(`/jobs/${job._id}/save`, {
        method: "POST",
      });
      dispatch(updateUser({ savedJobs: res.savedJobs.map(String) }));
      toast.success(res.saved ? "Job saved" : "Removed from saved jobs");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not save job");
    }
  }

  const inner = (
    <div className="flex items-start gap-3.5">
      <CompanyLogo name={companyName} logo={job.company?.logo} size={50} className="mt-0.5 hidden sm:block" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[17px] font-semibold leading-snug text-[#275df5]">{job.title || "Job title"}</h3>
            <p className="mt-0.5 truncate text-[13px] text-[#6c6c80]">{companyName}</p>
          </div>
          {!preview && job._id ? (
            <button
              type="button"
              onClick={handleToggleSave}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#8c8ca1] hover:bg-[#f4f5f7] hover:text-[#275df5]"
              title={isSaved ? "Remove from saved" : "Save"}
            >
              {isSaved ? <BookmarkCheck size={18} className="text-[#275df5]" /> : <Bookmark size={18} />}
            </button>
          ) : null}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#474d6a]">
          <span className="inline-flex items-center gap-1">
            <IconBriefcase className="h-3.5 w-3.5 text-[#8c8ca1]" />
            {job.experience || "Any"}
          </span>
          <span className="inline-flex items-center gap-1">
            <IconRupee className="h-3.5 w-3.5 text-[#8c8ca1]" />
            {salary}
          </span>
          <span className="inline-flex items-center gap-1">
            <IconPin className="h-3.5 w-3.5 text-[#8c8ca1]" />
            {location}
          </span>
        </div>

        {skills.length ? (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span key={skill} className="rounded bg-[#f4f5f7] px-2 py-0.5 text-[11px] text-[#474d6a]">
                {skill}
              </span>
            ))}
          </div>
        ) : job.category ? (
          <div className="mt-2.5">
            <span className="rounded bg-[#f4f5f7] px-2 py-0.5 text-[11px] text-[#474d6a]">{job.category}</span>
          </div>
        ) : null}

        <p className="mt-3 text-[12px] font-medium text-[#00a86b]">{posted ? timeAgo(posted) : "Recently"}</p>
      </div>
    </div>
  );

  const className =
    "group block rounded-[12px] border border-[#e7e7f1] bg-white px-4 py-4 hover:shadow-[0_6px_18px_rgba(39,93,245,0.08)] sm:px-5 sm:py-[18px]";

  if (preview) {
    return <article className={className}>{inner}</article>;
  }

  return (
    <Link href={cardHref} className={className}>
      {inner}
    </Link>
  );
}
