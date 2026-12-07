import React from "react";
import prisma from "@/lib/prisma";
import { getCurrentSessionUser } from "@/lib/auth";
import Link from "next/link";
import {
  Users,
  Bell,
  GraduationCap,
  FileCheck2,
  Image as ImageIcon,
  ArrowUpRight,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  CheckCircle2,
  Building2
} from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getCurrentSessionUser();

  if (!session) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-600 mb-4">Please log in to access the school administration portal.</p>
        <Link
          href="/admin/login"
          className="bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  // Fetch tenant statistics
  const [
    totalEnquiries,
    newEnquiries,
    totalNotices,
    totalFaculty,
    totalDisclosures,
    verifiedDocs,
    recentEnquiries,
  ] = await Promise.all([
    prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId } }),
    prisma.admissionEnquiry.count({ where: { schoolId: session.schoolId, status: "NEW" } }),
    prisma.notice.count({ where: { schoolId: session.schoolId } }),
    prisma.faculty.count({ where: { schoolId: session.schoolId } }),
    prisma.disclosureRecord.count({ where: { schoolId: session.schoolId } }),
    prisma.disclosureDocument.count({
      where: { record: { schoolId: session.schoolId } },
    }),
    prisma.admissionEnquiry.findMany({
      where: { schoolId: session.schoolId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
            Academic Session 2026-27 Administration
          </span>
          <h1 className="text-2xl font-bold font-heading text-slate-900 mt-2">
            Welcome back, {session.name}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Role: <strong>{session.role}</strong> | MP Board Affiliation Code: <strong>23140501</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/admissions"
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xs transition"
          >
            <Users size={14} />
            <span>Manage Enquiries ({newEnquiries} New)</span>
          </Link>
          <Link
            href="/admin/disclosures"
            className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition"
          >
            <FileCheck2 size={14} />
            <span>MP Board Disclosures</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Enquiries */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Admission Enquiries</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <Users size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{totalEnquiries}</div>
          <div className="mt-1 flex items-center gap-1 text-xs">
            <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
              {newEnquiries} Action Required
            </span>
            <span className="text-slate-400">new entries</span>
          </div>
        </div>

        {/* Card 2: Published Notices */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Active Notices</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Bell size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{totalNotices}</div>
          <p className="text-xs text-slate-400 mt-1">Circulars, exam schedules & orders</p>
        </div>

        {/* Card 3: Faculty Members */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Faculty & Staff</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <GraduationCap size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{totalFaculty}</div>
          <p className="text-xs text-slate-400 mt-1">PGT, TGT & administrative staff</p>
        </div>

        {/* Card 4: Disclosures */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">MP Board Disclosures</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center">
              <FileCheck2 size={16} />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">{totalDisclosures} Sections</div>
          <div className="mt-1 flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <CheckCircle2 size={13} />
            <span>{verifiedDocs} Verified Certificates</span>
          </div>
        </div>
      </div>

      {/* Recent Enquiries & Quick Management */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Recent Enquiries Table */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold font-heading text-slate-900">
                Recent Admission Enquiries
              </h2>
              <p className="text-xs text-slate-500">Live submissions from prospective parents and students</p>
            </div>
            <Link
              href="/admin/admissions"
              className="text-xs text-blue-700 font-bold hover:underline flex items-center gap-1"
            >
              <span>View All Table</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <th className="py-2.5 px-3">Student Name</th>
                  <th className="py-2.5 px-3">Class</th>
                  <th className="py-2.5 px-3">Phone</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{enq.studentName}</td>
                    <td className="py-2.5 px-3 text-slate-600">{enq.classApplied}</td>
                    <td className="py-2.5 px-3 text-slate-700">{enq.phone}</td>
                    <td className="py-2.5 px-3 text-slate-400">
                      {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          enq.status === "NEW"
                            ? "bg-amber-100 text-amber-900"
                            : enq.status === "CONVERTED"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-blue-100 text-blue-900"
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick Action Hub */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
            <h3 className="font-heading font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
              Administrative Quick Actions
            </h3>

            <div className="space-y-2">
              <Link
                href="/admin/notices"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:text-blue-900 transition"
              >
                <div className="flex items-center gap-2.5">
                  <Bell size={16} className="text-amber-600" />
                  <span>Publish New Board Notice</span>
                </div>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>

              <Link
                href="/admin/faculty"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:text-blue-900 transition"
              >
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={16} className="text-emerald-600" />
                  <span>Add Faculty / Teacher Profile</span>
                </div>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>

              <Link
                href="/admin/disclosures"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:text-blue-900 transition"
              >
                <div className="flex items-center gap-2.5">
                  <FileCheck2 size={16} className="text-purple-600" />
                  <span>Update Mandatory Disclosures</span>
                </div>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>

              <Link
                href="/admin/settings"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:text-blue-900 transition"
              >
                <div className="flex items-center gap-2.5">
                  <Building2 size={16} className="text-blue-600" />
                  <span>Edit School Branding & Info</span>
                </div>
                <ArrowUpRight size={14} className="opacity-60" />
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
            <span className="font-bold flex items-center gap-1.5">
              <ShieldAlert size={14} className="text-amber-700" /> MPBSE Compliance Checklist
            </span>
            <p className="text-[11px] leading-relaxed">
              Ensure annual fire safety certificates, building fitness approvals, and fee structure details are kept up to date to comply with MP Education Department directives.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

