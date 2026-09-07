"use client";

import { FormEvent, Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { JobCard } from "@/components/jobs/job-card";
import { IconBriefcase, IconChevron, IconPin, IconSearch } from "@/components/icons/naukri-icons";
import { useJobs } from "@/hooks/use-jobs";
import { CATEGORIES } from "@/lib/demo-data";

const DATE_OPTIONS = [
  { id: "any", label: "All" },
  { id: "1", label: "Last 24 hours" },
  { id: "7", label: "Last 7 days" },
  { id: "30", label: "Last 30 days" },
] as const;

const WORK_OPTIONS = ["All", "Onsite", "Remote", "Hybrid"] as const;

function JobsBrowser() {
  const params = useSearchParams();
  const { data: jobs = [], isLoading } = useJobs("?limit=50");
  const [role, setRole] = useState(params.get("role") || params.get("keyword") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [experience, setExperience] = useState(params.get("experience") || "");
  const [applied, setApplied] = useState({ role, location, experience });
  const [category, setCategory] = useState(params.get("category") || "All");
  const [datePosted, setDatePosted] = useState<"any" | "1" | "7" | "30">("any");
  const [workplace, setWorkplace] = useState<(typeof WORK_OPTIONS)[number]>("All");

  const chips = useMemo(() => {
    const fromJobs = [...new Set(jobs.map((j) => j.category).filter(Boolean))];
    return ["All", ...(fromJobs.length ? fromJobs : CATEGORIES)];
  }, [jobs]);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    setApplied({ role, location, experience });
  }

  const filtered = useMemo(() => {
    const now = Date.now();
    return jobs.filter((j) => {
      const hay = `${j.title} ${j.company?.name ?? ""} ${j.location ?? ""} ${j.category ?? ""} ${j.workplace ?? ""} ${(j.skills ?? []).join(" ")}`.toLowerCase();
      if (applied.role && !hay.includes(applied.role.toLowerCase())) return false;
      if (applied.location && !`${j.location} ${j.workplace}`.toLowerCase().includes(applied.location.toLowerCase())) {
        return false;
      }
      if (applied.experience) {
        const exp = (j.experience || "").toLowerCase();
        if (applied.experience === "fresher" && !exp.includes("fresh") && !exp.includes("0")) return false;
        if (applied.experience !== "fresher" && !exp.includes(applied.experience)) {
          /* keep if any experience listed */
        }
      }
      if (category !== "All" && j.category !== category && !hay.includes(category.toLowerCase())) return false;
      if (workplace !== "All" && (j.workplace || "Onsite").toLowerCase() !== workplace.toLowerCase()) return false;
      if (datePosted !== "any") {
        const daysLimit = Number(datePosted);
        const jobDateStr = j.publishedAt || j.createdAt;
        if (jobDateStr) {
          const diffDays = (now - new Date(jobDateStr).getTime()) / 86400000;
          if (diffDays > daysLimit) return false;
        }
      }
      return true;
    });
  }, [jobs, applied, category, datePosted, workplace]);

  return (
    <section className="min-h-[70vh] bg-[#f8f9ff]">
      <div className="border-b border-[#e7e7f1] bg-white">
        <div className="mx-auto w-full max-w-[1180px] px-4 py-4 sm:px-5">
          <form
            onSubmit={onSearch}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#e7e7f1] bg-white shadow-[0_4px_14px_rgba(40,50,90,0.08)] sm:h-[58px] sm:flex-row sm:items-center sm:rounded-full"
          >
            <label className="flex min-w-0 flex-[1.5] items-center gap-2.5 px-4 py-3">
              <IconSearch className="h-4 w-4 shrink-0 text-[#8c8ca1]" />
              <input
                className="w-full min-w-0 bg-transparent text-[13px] text-[#1b2437] outline-none placeholder:text-[#8c8ca1]"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Enter skills / designations / companies"
              />
            </label>
            <span className="hidden h-6 w-px shrink-0 bg-[#ececf4] sm:block" />
            <label className="relative flex min-w-0 items-center gap-2 px-4 py-3 sm:w-[180px]">
              <IconBriefcase className="h-4 w-4 shrink-0 text-[#8c8ca1]" />
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full appearance-none bg-transparent pr-5 text-[13px] text-[#1b2437] outline-none"
              >
                <option value="">Select experience</option>
                <option value="fresher">Fresher</option>
                <option value="1">1 year</option>
                <option value="2">2 years</option>
                <option value="5">5+ years</option>
              </select>
              <IconChevron className="pointer-events-none absolute right-4 h-3.5 w-3.5 text-[#8c8ca1]" />
            </label>
            <span className="hidden h-6 w-px shrink-0 bg-[#ececf4] sm:block" />
            <label className="flex min-w-0 flex-1 items-center gap-2.5 px-4 py-3">
              <IconPin className="h-4 w-4 shrink-0 text-[#8c8ca1]" />
              <input
                className="w-full min-w-0 bg-transparent text-[13px] text-[#1b2437] outline-none placeholder:text-[#8c8ca1]"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
              />
            </label>
            <button
              type="submit"
              className="h-[42px] shrink-0 bg-[#275df5] px-6 text-[14px] font-semibold text-white hover:bg-[#1f4ed8] sm:h-full sm:rounded-r-full sm:px-8"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1180px] gap-5 px-4 py-5 sm:px-5">
        <aside className="hidden w-[240px] shrink-0 lg:block">
          <div className="sticky top-20 rounded-xl border border-[#e7e7f1] bg-white p-4">
            <p className="text-[13px] font-bold text-[#1b2437]">All filters</p>

            <div className="mt-4 border-t border-[#f0f0f5] pt-3">
              <p className="text-[12px] font-semibold text-[#1b2437]">Date posted</p>
              <div className="mt-2 space-y-1.5">
                {DATE_OPTIONS.map((opt) => (
                  <label key={opt.id} className="flex cursor-pointer items-center gap-2 text-[13px] text-[#474d6a]">
                    <input
                      type="radio"
                      name="datePosted"
                      checked={datePosted === opt.id}
                      onChange={() => setDatePosted(opt.id)}
                      className="accent-[#275df5]"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-[#f0f0f5] pt-3">
              <p className="text-[12px] font-semibold text-[#1b2437]">Work mode</p>
              <div className="mt-2 space-y-1.5">
                {WORK_OPTIONS.map((opt) => (
                  <label key={opt} className="flex cursor-pointer items-center gap-2 text-[13px] text-[#474d6a]">
                    <input
                      type="radio"
                      name="workplace"
                      checked={workplace === opt}
                      onChange={() => setWorkplace(opt)}
                      className="accent-[#275df5]"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-[#f0f0f5] pt-3">
              <p className="text-[12px] font-semibold text-[#1b2437]">Department</p>
              <div className="ah-hide-scroll mt-2 max-h-[220px] space-y-1.5 overflow-y-auto">
                {chips.map((item) => (
                  <label key={item} className="flex cursor-pointer items-center gap-2 text-[13px] text-[#474d6a]">
                    <input
                      type="radio"
                      name="category"
                      checked={category === item}
                      onChange={() => setCategory(item)}
                      className="accent-[#275df5]"
                    />
                    <span className="truncate">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-[16px] font-bold text-[#1b2437]">
              {isLoading ? "Loading jobs…" : `${filtered.length} jobs`}
              <span className="ml-1 font-medium text-[#6c6c80]">found</span>
            </h1>
            <div className="flex gap-2 overflow-x-auto lg:hidden">
              {chips.slice(0, 8).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-medium ${
                    category === item ? "bg-[#275df5] text-white" : "bg-white text-[#474d6a] ring-1 ring-[#e7e7f1]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((job) => (
              <JobCard key={job._id || job.slug} job={job} />
            ))}
            {!isLoading && filtered.length === 0 ? (
              <p className="rounded-xl border border-[#e7e7f1] bg-white px-5 py-12 text-center text-[14px] text-[#6c6c80]">
                No jobs match these filters. Try another keyword or department.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="bg-[#f8f9ff] px-6 py-16 text-sm text-[#6c6c80]">Loading jobs…</div>}>
      <JobsBrowser />
    </Suspense>
  );
}
