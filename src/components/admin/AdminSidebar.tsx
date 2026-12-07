"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Bell,
  FileCheck2,
  GraduationCap,
  Image as ImageIcon,
  BookOpen,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

interface AdminSidebarProps {
  user?: {
    name: string;
    email: string;
    role: string;
    schoolName?: string;
  };
}

export default function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Admission Enquiries", href: "/admin/admissions", icon: Users, badge: "New" },
    { label: "Notices & Circulars", href: "/admin/notices", icon: Bell },
    { label: "Faculty & Staff", href: "/admin/faculty", icon: GraduationCap },
    { label: "MP Board Disclosures", href: "/admin/disclosures", icon: FileCheck2, highlight: true },
    { label: "Gallery & Media", href: "/admin/gallery", icon: ImageIcon },
    { label: "Academic Management", href: "/admin/academic", icon: BookOpen },
    { label: "School Settings", href: "/admin/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800 min-h-screen">
      <div>
        {/* School Tenant Branding */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-700 flex items-center justify-center text-white font-bold shadow-xs">
              <GraduationCap size={20} className="text-amber-400" />
            </div>
            <div className="overflow-hidden">
              <h2 className="text-xs font-bold text-white uppercase tracking-wider truncate">
                {user?.schoolName || "Excellence School"}
              </h2>
              <span className="text-[10px] text-amber-400 font-semibold flex items-center gap-1">
                <ShieldCheck size={10} /> MP Board Admin
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                  active
                    ? "bg-blue-600 text-white font-semibold shadow-xs"
                    : item.highlight
                    ? "text-amber-300 hover:bg-slate-800"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} className={active ? "text-white" : item.highlight ? "text-amber-400" : "text-slate-400"} />
                  <span>{item.label}</span>
                </div>
                {item.badge && !active && (
                  <span className="bg-amber-500 text-slate-950 font-bold text-[9px] px-1.5 py-0.5 rounded">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Actions */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between text-xs text-slate-400 hover:text-white px-2 py-1.5 rounded-lg hover:bg-slate-800 transition"
        >
          <span className="flex items-center gap-2">
            <ExternalLink size={14} /> View Public Website
          </span>
          <ChevronRight size={14} />
        </Link>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <div className="overflow-hidden pr-2">
            <p className="text-xs font-bold text-white truncate">{user?.name || "School Admin"}</p>
            <p className="text-[10px] text-slate-400 truncate">{user?.role || "ADMIN"}</p>
          </div>

          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}

