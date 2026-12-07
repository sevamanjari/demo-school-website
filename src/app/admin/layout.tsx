import React from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { getCurrentSessionUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { ExternalLink, ShieldCheck, User } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getCurrentSessionUser();

  let userDetails: any = null;
  if (session) {
    const dbUser = await prisma.user.findUnique({
      where: { id: session.userId },
      include: { school: true },
    });
    if (dbUser) {
      userDetails = {
        name: dbUser.name,
        email: dbUser.email,
        role: dbUser.role,
        schoolName: dbUser.school?.name,
      };
    }
  }

  // If not logged in, render children directly (allows /admin/login to render standalone)
  if (!session) {
    return <div className="min-h-screen bg-slate-100">{children}</div>;
  }

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900 font-sans">
      <AdminSidebar user={userDetails} />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Admin Top Header Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Tenant:</span>
            <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded">
              {userDetails?.schoolName || "MP Board Demo School"}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition"
            >
              <ExternalLink size={13} />
              <span>Preview Public Website</span>
            </Link>

            <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
              <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                {userDetails?.name ? userDetails.name.charAt(0) : "A"}
              </div>
              <span className="text-xs font-semibold text-slate-800 hidden md:inline">
                {userDetails?.name || "Admin"}
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Admin View */}
        <main className="p-6 sm:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}

