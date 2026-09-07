"use client";

import { jsPDF } from "jspdf";
import { toast } from "sonner";
import type { ResumeData } from "@/types/resume";

const MARGIN = 16;
const PAGE_W = 210;
const PAGE_H = 297;
const MAX_W = PAGE_W - MARGIN * 2;
const LINE = 5;

function fileNameFrom(resume: ResumeData) {
  const n = resume.personalInfo?.fullName?.trim();
  if (n) return `${n.replace(/\s+/g, "_")}_Resume.pdf`;
  return "Resume.pdf";
}

export async function downloadResumePdf(resume: ResumeData) {
  try {
    const p = resume.personalInfo || {};
    if (!p.fullName?.trim()) {
      toast.error("Add your full name before downloading.");
      return;
    }

  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  doc.setFont("helvetica", "normal");
  let y = MARGIN;

  function ensure(needed: number) {
    if (y + needed > PAGE_H - MARGIN) {
      doc.addPage();
      y = MARGIN;
    }
  }

  function text(str: string, size: number, style: "normal" | "bold" = "normal") {
    if (!str) return;
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(0, 0, 0);
    const lines = doc.splitTextToSize(str, MAX_W) as string[];
    for (const line of lines) {
      ensure(LINE);
      doc.text(line, MARGIN, y);
      y += size * 0.42 + 1.2;
    }
  }

  function heading(label: string) {
    y += 3;
    ensure(10);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(label.toUpperCase(), MARGIN, y);
    y += 2;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.35);
    doc.line(MARGIN, y, PAGE_W - MARGIN, y);
    y += 5;
  }

  // Header — name first (ATS)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text((p.fullName || "").toUpperCase(), PAGE_W / 2, y, { align: "center" });
  y += 7;
  if (p.headline?.trim()) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(p.headline.trim(), PAGE_W / 2, y, { align: "center" });
    y += 6;
  }

  const contact = [p.email, p.phone, p.location || p.city, p.linkedin, p.github, p.portfolio]
    .map((s) => (s || "").trim())
    .filter(Boolean)
    .join("  |  ");
  if (contact) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    const lines = doc.splitTextToSize(contact, MAX_W) as string[];
    for (const line of lines) {
      doc.text(line, PAGE_W / 2, y, { align: "center" });
      y += 4.2;
    }
  }
  y += 2;

  if (resume.summary?.trim()) {
    heading("Summary");
    text(resume.summary.trim(), 10);
  }

  const skills = (resume.skills || []).map((s) => s.trim()).filter(Boolean);
  if (skills.length) {
    heading("Skills");
    text(skills.join(", "), 10);
  }

  const exp = resume.isFresher ? [] : resume.experience || [];
  const realExp = exp.filter((e) => e.title?.trim() || e.company?.trim());
  if (realExp.length) {
    heading("Experience");
    for (const e of realExp) {
      ensure(16);
      const dates = [e.start, e.current ? "Present" : e.end].filter(Boolean).join(" - ");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(e.title || "", MARGIN, y);
      if (dates) {
        doc.setFont("helvetica", "normal");
        doc.text(dates, PAGE_W - MARGIN, y, { align: "right" });
      }
      y += 5;
      const companyLine = [e.company, e.location].filter(Boolean).join(" | ");
      if (companyLine) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(9);
        doc.text(companyLine, MARGIN, y);
        y += 5;
      }
      if (e.description?.trim()) text(e.description.trim(), 10);
      for (const h of e.highlights || []) {
        if (h.trim()) text(`• ${h.trim()}`, 10);
      }
      y += 2;
    }
  }

  const edu = (resume.education || []).filter((e) => e.school?.trim() || e.degree?.trim());
  if (edu.length) {
    heading("Education");
    for (const e of edu) {
      ensure(12);
      const deg = [e.degree, e.field].filter(Boolean).join(" in ");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(deg || e.school || "", MARGIN, y);
      if (e.year) {
        doc.setFont("helvetica", "normal");
        doc.text(e.year, PAGE_W - MARGIN, y, { align: "right" });
      }
      y += 5;
      const school = [e.school, e.grade ? `Score: ${e.grade}` : ""].filter(Boolean).join(" | ");
      if (school) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(9);
        doc.text(school, MARGIN, y);
        y += 5;
      }
      if (e.description?.trim()) text(e.description.trim(), 10);
      y += 1;
    }
  }

  const projects = (resume.projects || []).filter((pr) => pr.name?.trim());
  if (projects.length) {
    heading("Projects");
    for (const pr of projects) {
      ensure(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(pr.name, MARGIN, y);
      y += 5;
      if (pr.technologies?.trim()) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        text(`Technologies: ${pr.technologies.trim()}`, 9);
      }
      if (pr.description?.trim()) text(pr.description.trim(), 10);
      const url = pr.liveUrl || pr.githubUrl || pr.url || pr.link;
      if (url?.trim()) text(url.trim(), 9);
      y += 1;
    }
  }

  const certs = (resume.certificates || []).filter((c) => c.name?.trim());
  if (certs.length) {
    heading("Certifications");
    for (const c of certs) {
      const line = [c.name, c.issuer, c.year].filter(Boolean).join(" — ");
      text(line, 10);
    }
  }

  const langs = (resume.languages || [])
    .map((l) => {
      const name = typeof l === "string" ? l : l.language;
      const prof = typeof l === "object" ? l.proficiency : "";
      return [name, prof].filter(Boolean).join(" — ");
    })
    .filter(Boolean);
  if (langs.length) {
    heading("Languages");
    text(langs.join(", "), 10);
  }

  const ach = (resume.achievements || []).filter((a) => a.title?.trim());
  if (ach.length) {
    heading("Awards");
    for (const a of ach) {
      const line = [a.title, a.date].filter(Boolean).join(" — ");
      text(line, 10);
      if (a.description?.trim()) text(a.description.trim(), 10);
    }
  }

  doc.save(fileNameFrom(resume));
  toast.success("ATS-friendly PDF downloaded.");
  } catch (err) {
    console.error(err);
    toast.error("Could not generate PDF. Try again.");
  }
}

/** Print fallback (browser Save as PDF). Prefer downloadResumePdf. */
export function printResume(fileName = "Resume", customElementId?: string) {
  if (typeof window === "undefined") return;

  let targetEl: Element | null = null;
  if (customElementId) targetEl = document.getElementById(customElementId);
  if (!targetEl) {
    targetEl =
      document.querySelector("#resume-print-area .resume-document") ||
      document.getElementById("resume-print-area") ||
      document.querySelector(".resume-document");
  }
  if (!targetEl) {
    toast.error("Resume preview not found.");
    return;
  }

  const originalTitle = document.title;
  document.title = fileName.replace(/\.[^/.]+$/, "").replace(/[^a-z0-9_\-]/gi, "_");

  let portalEl = document.getElementById("global-print-portal");
  if (!portalEl) {
    portalEl = document.createElement("div");
    portalEl.id = "global-print-portal";
    document.body.appendChild(portalEl);
  }
  const outer = targetEl.classList.contains("resume-document")
    ? targetEl
    : targetEl.querySelector(".resume-document") || targetEl;
  portalEl.innerHTML = outer.outerHTML;

  const cleanup = () => {
    document.title = originalTitle;
    if (portalEl) portalEl.innerHTML = "";
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  setTimeout(() => window.print(), 200);
}
