"use client";

import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";

type Settings = {
  siteName?: string;
  siteEmail?: string;
};

export default function SettingsPage() {
  const { data, isLoading } = useQuery<{ values?: Settings }>({
    queryKey: ["admin-settings"],
    queryFn: () => api("/admin/settings"),
  });
  const [form, setForm] = useState<Settings>({});

  useEffect(() => {
    if (data?.values) setForm(data.values);
  }, [data]);

  const mutation = useMutation({
    mutationFn: (body: Settings) => api("/admin/settings", { method: "PUT", body: JSON.stringify(body) }),
    onSuccess: () => toast.success("Settings saved"),
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="max-w-xl p-6">
      <h2 className="text-xl font-bold text-[#111827]">Settings</h2>
      <p className="mt-0.5 text-sm text-[#6b7280]">Site name and contact email.</p>
      {isLoading ? (
        <div className="mt-6 h-32 animate-pulse rounded-xl bg-[#f3f4f6]" />
      ) : (
        <div className="mt-6 space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-6">
          <div>
            <label className="mb-1 block text-sm font-medium text-[#374151]">Site name</label>
            <input
              value={form.siteName ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, siteName: e.target.value }))}
              className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm outline-none focus:border-[#0f5daa]"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-[#374151]">Contact email</label>
            <input
              type="email"
              value={form.siteEmail ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, siteEmail: e.target.value }))}
              className="w-full rounded-lg border border-[#d1d5db] px-3 py-2 text-sm outline-none focus:border-[#0f5daa]"
            />
          </div>
          <button
            type="button"
            onClick={() => mutation.mutate(form)}
            disabled={mutation.isPending}
            className="rounded-lg bg-[#0f5daa] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
}
