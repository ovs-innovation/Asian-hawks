"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { inputClass, labelClass, textareaClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

type Category = { _id: string; name: string };
type Company = { _id: string; name: string; location?: string; industry?: string };
export type JobRecord = {
  _id: string;
  title?: string;
  department?: string;
  category?: string;
  industry?: string;
  employmentType?: string;
  workplace?: string;
  experience?: string;
  minSalary?: number;
  maxSalary?: number;
  vacancies?: number;
  skills?: string[];
  responsibilities?: string;
  requirements?: string;
  benefits?: string;
  location?: string;
  featured?: boolean;
  urgent?: boolean;
  status?: string;
  deadline?: string;
  company?: { _id: string } | string;
};

type FormState = {
  title: string;
  category: string;
  company: string;
  companyName: string;
  employmentType: string;
  workplace: string;
  experience: string;
  location: string;
  vacancies: number;
  minSalary: number;
  maxSalary: number;
  deadline: string;
  skills: string;
  responsibilities: string;
  requirements: string;
  benefits: string;
  featured: boolean;
  urgent: boolean;
};

const emptyForm: FormState = {
  title: "",
  category: "",
  company: "",
  companyName: "",
  employmentType: "Full Time",
  workplace: "Onsite",
  experience: "Freshers Welcome",
  location: "Pan India",
  vacancies: 1,
  minSalary: 20000,
  maxSalary: 25000,
  deadline: "",
  skills: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
  featured: false,
  urgent: false,
};

function companyId(value?: JobRecord["company"]) {
  if (!value) return "";
  return typeof value === "string" ? value : value._id;
}

function toDateInput(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export function JobForm({ job, initialCategory }: { job?: JobRecord; initialCategory?: string }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState<"draft" | "published" | "paused" | null>(null);

  const { data: categoryData } = useQuery<{ items: Category[] }>({
    queryKey: ["admin-categories"],
    queryFn: () => api("/admin/categories"),
  });
  const { data: companyData } = useQuery<{ items: Company[] }>({
    queryKey: ["admin-companies-select"],
    queryFn: () => api("/admin/companies?limit=100"),
  });

  const categories = categoryData?.items ?? [];
  const companies = companyData?.items ?? [];

  useEffect(() => {
    if (!job) return;
    setForm({
      title: job.title || "",
      category: job.category || "",
      company: companyId(job.company),
      companyName: "",
      employmentType: job.employmentType || "Full Time",
      workplace: job.workplace || "Onsite",
      experience: job.experience || "Freshers Welcome",
      location: job.location || "Pan India",
      vacancies: job.vacancies || 1,
      minSalary: job.minSalary || 0,
      maxSalary: job.maxSalary || 0,
      deadline: toDateInput(job.deadline),
      skills: (job.skills || []).join(", "),
      responsibilities: job.responsibilities || "",
      requirements: job.requirements || "",
      benefits: job.benefits || "",
      featured: Boolean(job.featured),
      urgent: Boolean(job.urgent),
    });
  }, [job]);

  useEffect(() => {
    if (job) return;
    if (!form.category && (initialCategory || categories[0])) {
      setForm((prev) => ({ ...prev, category: prev.category || initialCategory || categories[0].name }));
    }
    if (!form.company && companies[0]) {
      setForm((prev) => ({
        ...prev,
        company: prev.company || companies[0]._id,
        location: prev.location || companies[0].location || "Pan India",
      }));
    }
  }, [categories, companies, form.category, form.company, job, initialCategory]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function payload(status: "draft" | "published" | "paused") {
    return {
      title: form.title.trim(),
      category: form.category,
      company: form.company || undefined,
      companyName: form.company ? undefined : form.companyName.trim(),
      department: form.category,
      employmentType: form.employmentType,
      workplace: form.workplace,
      experience: form.experience,
      location: form.location,
      vacancies: form.vacancies,
      minSalary: form.minSalary,
      maxSalary: form.maxSalary,
      currency: "INR",
      deadline: form.deadline || null,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      responsibilities: form.responsibilities,
      requirements: form.requirements,
      benefits: form.benefits,
      featured: form.featured,
      urgent: form.urgent,
      status,
    };
  }

  async function submit(status: "draft" | "published" | "paused") {
    if (!form.title.trim()) return toast.error("Job title is required");
    if (!form.category) return toast.error("Select a category");
    if (!form.company && !form.companyName.trim()) return toast.error("Select or add a company");
    setSaving(status);
    try {
      if (job?._id) {
        await api(`/admin/jobs/${job._id}`, { method: "PATCH", body: JSON.stringify(payload(status)) });
        toast.success("Job saved");
      } else {
        await api("/admin/jobs", { method: "POST", body: JSON.stringify(payload(status)) });
        toast.success(status === "published" ? "Job published" : "Draft saved");
      }
      router.push("/jobs");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save job");
    } finally {
      setSaving(null);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit("published");
      }}
      className="space-y-5"
    >
      <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 sm:p-6">
        <h3 className="mb-4 text-sm font-semibold text-[#111827]">Basic details</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass}>Job title *</label>
            <input className={inputClass} value={form.title} onChange={(e) => set("title", e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>Category *</label>
            <select className={inputClass} value={form.category} onChange={(e) => set("category", e.target.value)} required>
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Company *</label>
            <select className={inputClass} value={form.company} onChange={(e) => set("company", e.target.value)}>
              <option value="">Add new company below</option>
              {companies.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          {!form.company ? (
            <div className="md:col-span-2">
              <label className={labelClass}>New company name</label>
              <input className={inputClass} value={form.companyName} onChange={(e) => set("companyName", e.target.value)} placeholder="e.g. Acme Services" />
            </div>
          ) : null}
          <div>
            <label className={labelClass}>Employment type</label>
            <select className={inputClass} value={form.employmentType} onChange={(e) => set("employmentType", e.target.value)}>
              {["Full Time", "Part Time", "Contract", "Internship"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Workplace</label>
            <select className={inputClass} value={form.workplace} onChange={(e) => set("workplace", e.target.value)}>
              {["Onsite", "Hybrid", "Remote"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Experience</label>
            <input className={inputClass} value={form.experience} onChange={(e) => set("experience", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input className={inputClass} value={form.location} onChange={(e) => set("location", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 sm:p-6">
        <h3 className="mb-4 text-sm font-semibold text-[#111827]">Salary & openings</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div>
            <label className={labelClass}>Vacancies</label>
            <input className={inputClass} type="number" min={1} value={form.vacancies} onChange={(e) => set("vacancies", Number(e.target.value))} />
          </div>
          <div>
            <label className={labelClass}>Min salary (₹)</label>
            <input className={inputClass} type="number" min={0} value={form.minSalary} onChange={(e) => set("minSalary", Number(e.target.value))} />
          </div>
          <div>
            <label className={labelClass}>Max salary (₹)</label>
            <input className={inputClass} type="number" min={0} value={form.maxSalary} onChange={(e) => set("maxSalary", Number(e.target.value))} />
          </div>
          <div>
            <label className={labelClass}>Last date</label>
            <input className={inputClass} type="date" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm text-[#374151]">
            <input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-[#374151]">
            <input type="checkbox" checked={form.urgent} onChange={(e) => set("urgent", e.target.checked)} />
            Urgent
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 sm:p-6">
        <h3 className="mb-4 text-sm font-semibold text-[#111827]">Job description</h3>
        <div className="grid gap-4">
          <div>
            <label className={labelClass}>Skills (comma separated)</label>
            <input className={inputClass} value={form.skills} onChange={(e) => set("skills", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Responsibilities</label>
            <textarea className={textareaClass} value={form.responsibilities} onChange={(e) => set("responsibilities", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Requirements</label>
            <textarea className={textareaClass} value={form.requirements} onChange={(e) => set("requirements", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Benefits</label>
            <textarea className={textareaClass} value={form.benefits} onChange={(e) => set("benefits", e.target.value)} />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={!!saving}
          onClick={() => submit("draft")}
          className={cn("rounded-xl border border-[#d1d5db] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151]", saving === "draft" && "opacity-60")}
        >
          Save draft
        </button>
        {job ? (
          <button
            type="button"
            disabled={!!saving}
            onClick={() => submit("paused")}
            className="rounded-xl border border-[#d1d5db] bg-white px-5 py-2.5 text-sm font-semibold text-[#374151]"
          >
            Pause
          </button>
        ) : null}
        <button
          type="submit"
          disabled={!!saving}
          className={cn("rounded-xl bg-[#0f5daa] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0c4d8c]", saving === "published" && "opacity-60")}
        >
          {job ? "Save & publish" : "Publish job"}
        </button>
      </div>
    </form>
  );
}
