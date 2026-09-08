"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import { logout } from "@/store/authSlice";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Building2,
  FileText,
  Settings,
  LogOut,
  Plus,
  GraduationCap,
  Tags,
  ShoppingBag,
  X,
} from "lucide-react";

const nav = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Applications", href: "/applications", icon: FileText },
  { label: "Companies", href: "/companies", icon: Building2 },
  { label: "Categories", href: "/categories", icon: Tags },
  { label: "Users", href: "/users", icon: Users },
  { label: "Training", href: "/training", icon: GraduationCap },
  { label: "Purchases", href: "/training/enquiries", icon: ShoppingBag },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ onCloseMobile }: { onCloseMobile?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);

  function handleLogout() {
    dispatch(logout());
    router.replace("/login");
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[#e5e7eb] bg-white">
      <div className="flex h-16 items-center justify-between border-b border-[#e5e7eb] px-4">
        <Image src="/logo.png" alt="Asian Hawks" width={220} height={56} className="h-11 w-auto max-w-[190px] object-contain" />
        {onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 md:hidden"
            title="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="p-3">
        <Link
          href="/jobs/new"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0f5daa] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0c4d8c]"
        >
          <Plus className="h-4 w-4" />
          Create job
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-3">
        {nav.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : item.href === "/training"
                ? pathname === "/training" || pathname.startsWith("/training/new") || pathname.includes("/training/") && pathname.includes("/edit")
                : pathname === item.href || (item.href !== "/jobs" && pathname.startsWith(`${item.href}/`)) || (item.href === "/jobs" && pathname.startsWith("/jobs"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium",
                isActive ? "bg-[#eaf3fb] text-[#0f5daa]" : "text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#111827]"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#e5e7eb] p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f5daa]/10 text-sm font-semibold text-[#0f5daa]">
            {user?.name?.[0]?.toUpperCase() ?? "A"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#111827]">{user?.name ?? "Admin"}</p>
            <p className="truncate text-xs text-[#9ca3af]">{user?.role ?? "admin"}</p>
          </div>
          <button onClick={handleLogout} title="Logout" className="text-[#9ca3af] hover:text-red-500">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
