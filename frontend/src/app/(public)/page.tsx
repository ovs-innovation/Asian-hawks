"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Building2, ChevronRight, FileText, GraduationCap, Home, Landmark, Mail, Users } from "lucide-react";
import { IconBriefcase, IconChevron, IconPin, IconSearch } from "@/components/icons/naukri-icons";
import { useJobs } from "@/hooks/use-jobs";
import { CourseCard } from "@/components/courses/course-card";
import { ExclusiveOffer } from "@/components/platform/exclusive-offer";
import { CampaignBanner } from "@/components/platform/campaign-banner";
import { CandidateFeedback } from "@/components/platform/candidate-feedback";
import { ImmediateVacanciesPanel } from "@/components/jobs/latest-jobs-strip";
import { JobsForYou } from "@/components/jobs/jobs-for-you";
import { DEMO_COURSES, PLATFORM_STATS } from "@/lib/platform-data";

export default function HomePage() {
  const router = useRouter();
  const { data: jobs = [] } = useJobs();
  const [q, setQ] = useState({ keyword: "", location: "", experience: "" });
  const [email, setEmail] = useState("");

  function search(e: FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.keyword) p.set("keyword", q.keyword);
    if (q.location) p.set("location", q.location);
    if (q.experience) p.set("experience", q.experience);
    router.push(`/jobs?${p.toString()}`);
  }

  return (
    <div id="top">
      <section className="relative bg-[#f8f9ff] pb-8 pt-10 sm:pt-14">
        <div className="mx-auto w-full max-w-[820px] px-4 sm:px-5">
          <h1 className="font-display text-center text-[28px] font-bold text-[#1b2437] sm:text-[35px]">
            Find your dream job now
          </h1>
          <p className="mt-2 text-center text-[15px] text-[#6c6c80] sm:text-[17px]">
            {PLATFORM_STATS.jobs.toLocaleString()}+ jobs for you to explore
          </p>

          <form
            onSubmit={search}
            className="mt-7 flex w-full flex-col overflow-hidden rounded-2xl border border-[#e7e7f1] bg-white shadow-[0_4px_14px_rgba(40,50,90,0.08)] sm:h-[70px] sm:flex-row sm:items-center sm:rounded-full"
          >
            <label className="flex min-w-0 flex-[1.6] items-center gap-3 px-5 py-3.5">
              <IconSearch className="h-[18px] w-[18px] shrink-0 text-[#8c8ca1]" />
              <input
                suppressHydrationWarning
                value={q.keyword}
                onChange={(e) => setQ({ ...q, keyword: e.target.value })}
                placeholder="Enter skills / designations / companies"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#1b2437] outline-none placeholder:text-[#8c8ca1]"
              />
            </label>
            <span className="hidden h-7 w-px shrink-0 bg-[#ececf4] sm:block" />
            <label className="relative flex min-w-0 items-center gap-2 px-5 py-3.5 sm:w-[200px] sm:shrink-0">
              <IconBriefcase className="h-[18px] w-[18px] shrink-0 text-[#8c8ca1]" />
              <select
                suppressHydrationWarning
                value={q.experience}
                onChange={(e) => setQ({ ...q, experience: e.target.value })}
                className="w-full appearance-none bg-transparent pr-6 text-[14px] text-[#1b2437] outline-none"
              >
                <option value="">Select experience</option>
                <option value="fresher">Fresher</option>
                <option value="1">1 year</option>
                <option value="2">2 years</option>
                <option value="5">5+ years</option>
              </select>
              <IconChevron className="pointer-events-none absolute right-5 h-4 w-4 text-[#8c8ca1]" />
            </label>
            <span className="hidden h-7 w-px shrink-0 bg-[#ececf4] sm:block" />
            <label className="flex min-w-0 flex-1 items-center gap-3 px-5 py-3.5">
              <IconPin className="h-[18px] w-[18px] shrink-0 text-[#8c8ca1]" />
              <input
                suppressHydrationWarning
                value={q.location}
                onChange={(e) => setQ({ ...q, location: e.target.value })}
                placeholder="Enter location"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#1b2437] outline-none placeholder:text-[#8c8ca1]"
              />
            </label>
            <button
              suppressHydrationWarning
              type="submit"
              className="m-1.5 h-[54px] shrink-0 rounded-full bg-[#275df5] px-8 text-[16px] font-semibold text-white hover:bg-[#1f4ed8]"
            >
              Search
            </button>
          </form>

          <p className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px] text-[#6c6c80]">
            <span className="font-medium">Trending searches:</span>
            {[
              ["ATM Mitra", "ATM"],
              ["Bank Clerk", "Clerk"],
              ["Data Entry", "Data Entry"],
              ["KYC", "KYC"],
              ["Fresher", "Fresher"],
              ["Work from home", "Remote"],
            ].map(([label, keyword]) => (
              <Link
                key={label}
                href={`/jobs?keyword=${encodeURIComponent(keyword)}`}
                className="rounded-full bg-white px-3 py-1 text-[#3d4663] ring-1 ring-[#e4e4ef] hover:text-[#275df5]"
              >
                {label}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section className="border-b border-[#ececf4] bg-white py-8">
        <div className="mx-auto grid w-full max-w-[var(--max-w)] grid-cols-2 gap-4 px-4 sm:grid-cols-4 sm:px-5">
          {[
            { href: "/jobs?keyword=Remote", label: "Remote", jobs: "2.1K+", Icon: Home },
            { href: "/jobs?keyword=Internship", label: "Internship", jobs: "1.2K+", Icon: GraduationCap },
            { href: "/jobs?keyword=Bank", label: "Banking", jobs: "3.4K+", Icon: Landmark },
            { href: "/jobs?keyword=Fresher", label: "Freshers", jobs: "1.8K+", Icon: Briefcase },
          ].map(({ href, label, jobs, Icon }) => (
            <Link key={label} href={href} className="flex flex-col items-center text-center">
              <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white text-[#275df5] shadow-[0_2px_8px_rgba(39,93,245,0.12)] ring-1 ring-[#eef2ff]">
                <Icon size={28} strokeWidth={1.6} />
              </span>
              <span className="mt-2.5 text-[14px] font-semibold text-[#1b2437]">{label}</span>
              <span className="text-[12px] text-[#6c6c80]">{jobs} Jobs</span>
            </Link>
          ))}
        </div>
      </section>

      <CampaignBanner />

      <section className="border-b border-[#ececf4] bg-white py-6">
        <div className="mx-auto grid w-full max-w-[var(--max-w)] grid-cols-1 gap-2.5 px-4 sm:grid-cols-2 sm:px-5 lg:grid-cols-5">
          {[
            {
              href: "/jobs?keyword=Bank",
              label: "Banking Jobs",
              sub: "Leading Private Banks",
              count: "Active",
              Icon: Landmark,
              tone: "bg-[#eef3f8] text-[#03224c]",
            },
            {
              href: "/private-jobs",
              label: "Private Jobs",
              sub: "Salary listed upfront",
              count: "Live",
              Icon: Building2,
              tone: "bg-[#eaf3fb] text-[#0f5daa]",
            },
            {
              href: "/training",
              label: "Training",
              sub: "Banking batches open",
              count: "Courses",
              Icon: GraduationCap,
              tone: "bg-[#e8f6f2] text-[#0b6b5c]",
            },
            {
              href: "/resume-builder",
              label: "Resume Builder",
              sub: "Bank-ready CV",
              count: "Free tool",
              Icon: FileText,
              tone: "bg-[#fdecef] text-[#b31b43]",
            },
            {
              href: "/contact",
              label: "Career Guidance",
              sub: "Talk to our HR team",
              count: "Support",
              Icon: Users,
              tone: "bg-[#f3eef8] text-[#5b21b6]",
            },
          ].map(({ href, label, sub, count, Icon, tone }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-3 rounded-xl border border-[#e8eef5] bg-white px-3.5 py-3 hover:border-[#c5d4e8] hover:bg-[#f8fbff]"
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${tone}`}>
                <Icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-[14px] font-semibold text-[#1b2437]">{label}</span>
                  <span className="shrink-0 text-[11px] font-semibold text-[#6c6c80]">{count}</span>
                </span>
                <span className="mt-0.5 block truncate text-[12px] text-[#6c6c80]">{sub}</span>
              </span>
              <ChevronRight size={16} className="shrink-0 text-[#c5c5d0]" />
            </Link>
          ))}
        </div>
      </section>

      {/* NEW ₹99 EXCLUSIVE OFFER SECTION */}
      <ExclusiveOffer />

      <JobsForYou jobs={jobs} />

      {/* Stats */}
      <section className="py-12">
        <div className="mx-auto grid w-full max-w-[var(--max-w)] grid-cols-2 gap-2 px-4 sm:gap-3 sm:px-5 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[var(--border)]">
          {[
            [Briefcase, `${PLATFORM_STATS.jobs.toLocaleString()}+`, "Jobs Available"],
            [Building2, "850+", "Companies"],
            [Users, `${PLATFORM_STATS.placements.toLocaleString()}+`, "Students placed"],
            [Landmark, "50+", "Banking tie-ups"],
            [GraduationCap, "120+", "Hiring partners"],
          ].map(([Icon, n, l]) => (
            <div key={l as string} className="flex flex-col gap-1 rounded-xl bg-[#f8fafc] px-3 py-3.5 sm:flex-row sm:items-center sm:gap-3 sm:bg-transparent sm:px-4 sm:py-5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#eaf3fb] text-[var(--primary)] sm:h-10 sm:w-10">
                <Icon size={16} strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-[18px] font-extrabold text-[var(--heading)] sm:text-[20px]">{n as string}</p>
                <p className="text-[11px] leading-snug text-[var(--muted)] sm:text-[12px]">{l as string}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#ececf4] bg-white py-8 sm:py-10">
        <div className="mx-auto w-full max-w-[var(--max-w)] px-4 sm:px-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[22px] font-bold text-[#1b2437] sm:text-[24px]">Banking courses</h2>
            <Link href="/training" className="shrink-0 text-[14px] font-semibold text-[#275df5] hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {DEMO_COURSES.slice(0, 4).map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>

      <CandidateFeedback />

      {/* Newsletter */}
      <section className="bg-[#eaf3fb] py-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setEmail("");
          }}
          className="mx-auto flex w-full max-w-[var(--max-w)] flex-col items-stretch justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-5"
        >
          <div className="flex items-center gap-3">
            <Mail className="text-[var(--primary)]" size={22} />
            <p className="text-[15px] font-semibold text-[var(--heading)]">Get career alerts</p>
          </div>
          <div className="flex w-full min-w-0 max-w-md gap-2">
            <input
              suppressHydrationWarning
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="h-11 min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-white px-3 text-[14px] outline-none"
            />
            <button
              suppressHydrationWarning
              type="submit"
              className="h-11 shrink-0 rounded-lg bg-[var(--cta)] px-4 text-[14px] font-bold text-white hover:bg-[var(--cta-hover)] sm:px-5"
            >
              Subscribe
            </button>
          </div>
        </form>
      </section>
      <ImmediateVacanciesPanel />
    </div>
  );
}
