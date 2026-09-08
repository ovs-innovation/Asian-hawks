"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, Suspense } from "react";
import { api } from "@/lib/api";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";

type Company = {
  _id: string;
  name: string;
  status: string;
  verified: boolean;
  createdAt: string;
  jobCount?: number;
  industry?: string;
  location?: string;
};

function CompaniesContent() {
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("Banking");
  const [location, setLocation] = useState("Pan India");

  const { data, isLoading } = useQuery<{ items: Company[]; total: number }>({
    queryKey: ["admin-companies", search],
    queryFn: () => {
      const params = new URLSearchParams();
      if (search) params.set("q", search);
      params.set("limit", "50");
      return api(`/admin/companies?${params}`);
    },
    placeholderData: (prev) => prev,
  });

  const createMutation = useMutation({
    mutationFn: () =>
      api("/admin/companies", {
        method: "POST",
        body: JSON.stringify({ name, industry, location }),
      }),
    onSuccess: () => {
      toast.success("Company added");
      setName("");
      qc.invalidateQueries({ queryKey: ["admin-companies"] });
      qc.invalidateQueries({ queryKey: ["admin-companies-select"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const patchMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Record<string, unknown> }) =>
      api(`/admin/companies/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
    onSuccess: () => {
      toast.success("Company updated");
      qc.invalidateQueries({ queryKey: ["admin-companies"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div className="p-6">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[#111827]">Companies</h2>
        <p className="text-sm text-[#6b7280]">Used when you post a job.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) createMutation.mutate();
        }}
        className="mb-5 flex flex-wrap gap-2"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Company name"
          className="w-52 rounded-lg border border-[#d1d5db] px-3 py-2 text-sm outline-none focus:border-[#0f5daa]"
        />
        <input
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="Industry"
          className="w-40 rounded-lg border border-[#d1d5db] px-3 py-2 text-sm outline-none focus:border-[#0f5daa]"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="w-40 rounded-lg border border-[#d1d5db] px-3 py-2 text-sm outline-none focus:border-[#0f5daa]"
        />
        <button
          type="submit"
          disabled={createMutation.isPending || !name.trim()}
          className="rounded-lg bg-[#0f5daa] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          Add company
        </button>
      </form>

      <input
        type="search"
        placeholder="Search companies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-52 rounded-lg border border-[#d1d5db] px-3 py-1.5 text-sm outline-none focus:border-[#0f5daa]"
      />

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-lg bg-[#f3f4f6]" />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#e5e7eb] bg-white">
          <table className="w-full min-w-[650px] text-sm">
            <thead className="border-b border-[#e5e7eb] bg-[#f9fafb]">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-[#6b7280]">Name</th>
                <th className="px-4 py-3 text-left font-medium text-[#6b7280]">Status</th>
                <th className="px-4 py-3 text-left font-medium text-[#6b7280]">Verified</th>
                <th className="px-4 py-3 text-left font-medium text-[#6b7280]">Added</th>
                <th className="px-4 py-3 text-right font-medium text-[#6b7280]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {(data?.items ?? []).map((c) => (
                <tr key={c._id} className="hover:bg-[#f9fafb]">
                  <td className="px-4 py-3 font-medium text-[#111827]">{c.name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        c.status === "approved" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#6b7280]">{c.verified ? "Yes" : "No"}</td>
                  <td className="px-4 py-3 text-[#9ca3af]">{timeAgo(c.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      {c.status !== "approved" ? (
                        <button
                          onClick={() => patchMutation.mutate({ id: c._id, patch: { status: "approved" } })}
                          className="rounded px-2 py-1 text-xs bg-green-50 text-green-700"
                        >
                          Approve
                        </button>
                      ) : null}
                      <button
                        onClick={() => patchMutation.mutate({ id: c._id, patch: { verified: !c.verified } })}
                        className="rounded px-2 py-1 text-xs bg-blue-50 text-blue-700"
                      >
                        {c.verified ? "Unverify" : "Verify"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!data?.items?.length ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#9ca3af]">
                    No companies yet
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function CompaniesPage() {
  return (
    <Suspense>
      <CompaniesContent />
    </Suspense>
  );
}
