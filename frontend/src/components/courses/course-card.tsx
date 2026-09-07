"use client";

import Link from "next/link";
import { Clock } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-image";
import { courseModeLabel } from "@/lib/courses";

type CourseCardCourse = {
  slug: string;
  title: string;
  category?: string;
  price?: number;
  duration?: string;
  mode?: string;
  classFormat?: "recorded" | "live_online" | "classroom" | "hybrid";
  placement?: string;
  image?: string;
};

export function CourseCard({ course }: { course: CourseCardCourse }) {
  const price = course.price ?? 0;
  const mode = courseModeLabel(course);
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-[#e8eef5] bg-white hover:border-[#c5d4e8]"
    >
      <div className="relative h-[108px] overflow-hidden bg-[#eaf3fb]">
        <SafeImage src={course.image || "/courses/bank-branch.jpg"} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-3.5 py-3">
        {course.category ? (
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0f5daa]">{course.category}</p>
        ) : null}
        <h3 className="mt-1 line-clamp-2 text-[14px] font-semibold leading-snug text-[#1b2437]">{course.title}</h3>
        <p className="mt-2 flex items-center gap-1 text-[12px] text-[#6c6c80]">
          <Clock size={12} />
          {course.duration} · {mode}
        </p>
        {course.placement ? (
          <p className="mt-0.5 text-[12px] text-[#6c6c80]">For {course.placement}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between border-t border-[#f0f0f5] pt-3">
          <span className="text-[15px] font-bold text-[#1b2437]">₹{price.toLocaleString("en-IN")}</span>
          <span className="text-[13px] font-semibold text-[#275df5]">View details</span>
        </div>
      </div>
    </Link>
  );
}
