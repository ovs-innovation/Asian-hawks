export type TemplateId = "ats" | "modern" | "minimal" | "creative" | "executive";

export type PersonalInfo = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  city?: string;
  country?: string;
  headline: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
};

export type ExperienceItem = {
  company: string;
  title: string;
  employmentType?: string;
  location?: string;
  start: string;
  end: string;
  current?: boolean;
  description?: string;
  highlights?: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  field?: string;
  startYear?: string;
  year: string;
  grade?: string;
  description?: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  technologies?: string;
  githubUrl?: string;
  liveUrl?: string;
  url?: string;
  link?: string;
  startDate?: string;
  endDate?: string;
};

export type CertItem = {
  name: string;
  issuer?: string;
  year?: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
};

export type LanguageItem = {
  language: string;
  proficiency: string;
};

export type AchievementItem = {
  title: string;
  description?: string;
  date?: string;
};

export type ResumeData = {
  _id?: string;
  title?: string;
  headline?: string;
  summary?: string;
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certificates: CertItem[];
  languages: LanguageItem[];
  achievements: AchievementItem[];
  isFresher: boolean;
  template: TemplateId;
  completeness: number;
  status: "draft" | "published";
  source?: "profile" | "upload" | "manual";
  fileUrl?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type MissingField = {
  id: string;
  label: string;
  section: string;
  stepIndex: number;
  importance: "required" | "recommended";
};

export const TEMPLATES_META: Record<
  TemplateId,
  {
    id: TemplateId;
    name: string;
    description: string;
    badge?: string;
    isRecommended?: boolean;
    accentColor: string;
    category: "ats" | "modern" | "minimal" | "creative" | "executive";
  }
> = {
  ats: {
    id: "ats",
    name: "ATS Professional",
    description: "Standard single-column resume optimized for ATS parsing and corporate applications.",
    badge: "Recommended for ATS",
    isRecommended: true,
    accentColor: "#0f5daa",
    category: "ats",
  },
  modern: {
    id: "modern",
    name: "Modern Professional",
    description: "Clean corporate layout with subtle modern styling and strong section hierarchy.",
    accentColor: "#0284c7",
    category: "modern",
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    description: "Typography-focused layout with generous whitespace and a clean professional appearance.",
    accentColor: "#334155",
    category: "minimal",
  },
  creative: {
    id: "creative",
    name: "Creative",
    description: "Modern visual layout with tasteful accent styling for technology, marketing and creative roles.",
    accentColor: "#6366f1",
    category: "creative",
  },
  executive: {
    id: "executive",
    name: "Executive",
    description: "Formal structured layout with strong hierarchy for experienced and leadership-oriented candidates.",
    accentColor: "#0f294a",
    category: "executive",
  },
};

export function createBlankResume(template: TemplateId = "ats"): ResumeData {
  return {
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      headline: "",
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certificates: [],
    languages: [],
    achievements: [],
    isFresher: true,
    template,
    completeness: 0,
    status: "draft",
    source: "manual",
  };
}

export function normalizeResume(raw: Partial<ResumeData> | null | undefined, template: TemplateId = "ats"): ResumeData {
  const blank = createBlankResume(template);
  if (!raw || typeof raw !== "object") return blank;
  return {
    ...blank,
    ...raw,
    template: raw.template || template,
    personalInfo: { ...blank.personalInfo, ...(raw.personalInfo || {}) },
    experience: Array.isArray(raw.experience) ? raw.experience : [],
    education: Array.isArray(raw.education) ? raw.education : [],
    skills: Array.isArray(raw.skills) ? raw.skills.filter(Boolean) : [],
    projects: Array.isArray(raw.projects) ? raw.projects : [],
    certificates: Array.isArray(raw.certificates) ? raw.certificates : [],
    languages: Array.isArray(raw.languages) ? raw.languages : [],
    achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
    isFresher: Boolean(raw.isFresher),
    completeness: typeof raw.completeness === "number" ? raw.completeness : 0,
  };
}

export function calculateResumeCompleteness(data: Partial<ResumeData>): number {
  let score = 0;
  const p = data.personalInfo || ({} as Partial<PersonalInfo>);

  if (p.fullName && p.fullName.trim()) score += 10;
  if (p.email && p.email.trim()) score += 10;
  if (p.phone && p.phone.trim()) score += 10;
  if ((p.location && p.location.trim()) || (p.city && p.city.trim())) score += 10;
  if (p.headline && p.headline.trim()) score += 10;
  if (data.summary && data.summary.trim().length > 10) score += 10;
  if (data.education && data.education.length > 0) score += 15;
  if ((data.experience && data.experience.length > 0) || data.isFresher) score += 15;
  if (data.skills && data.skills.length >= 3) score += 10;
  else if (data.skills && data.skills.length > 0) score += 5;

  return Math.min(100, score);
}

export function detectMissingFields(data: ResumeData): MissingField[] {
  const missing: MissingField[] = [];
  const p = data.personalInfo || ({} as PersonalInfo);

  if (!p.fullName || !p.fullName.trim()) {
    missing.push({ id: "fullName", label: "Full Name", section: "Personal", stepIndex: 0, importance: "required" });
  }
  if (!p.email || !p.email.trim()) {
    missing.push({ id: "email", label: "Email Address", section: "Personal", stepIndex: 0, importance: "required" });
  }
  if (!p.phone || !p.phone.trim()) {
    missing.push({ id: "phone", label: "Phone Number", section: "Personal", stepIndex: 0, importance: "required" });
  }
  if (!p.location || !p.location.trim()) {
    missing.push({ id: "location", label: "Location / City", section: "Personal", stepIndex: 0, importance: "required" });
  }
  if (!p.headline || !p.headline.trim()) {
    missing.push({ id: "headline", label: "Professional Title", section: "Personal", stepIndex: 0, importance: "recommended" });
  }
  if (!data.summary || data.summary.trim().length < 15) {
    missing.push({ id: "summary", label: "Professional Summary", section: "Summary", stepIndex: 1, importance: "recommended" });
  }
  if (!data.education || data.education.length === 0) {
    missing.push({ id: "education", label: "Education Details", section: "Education", stepIndex: 2, importance: "required" });
  }
  if (!data.isFresher && (!data.experience || data.experience.length === 0)) {
    missing.push({ id: "experience", label: "Work Experience (or toggle Fresher)", section: "Experience", stepIndex: 3, importance: "required" });
  }
  if (!data.skills || data.skills.length < 3) {
    missing.push({ id: "skills", label: "At least 3 Key Skills", section: "Skills", stepIndex: 4, importance: "required" });
  }

  return missing;
}
