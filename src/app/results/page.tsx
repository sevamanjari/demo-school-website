import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Award, BarChart3, CheckCircle2, TrendingUp, ExternalLink } from "lucide-react";

export const revalidate = 60;

export default async function ResultsPage() {
  const school = await resolveCurrentSchool();

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Academic Performance & Outcomes
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              MP Board Examination Results
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Annual performance metrics, pass percentages, and subject distinction counts for Class 10th and Class 12th.
            </p>
          </div>

          {/* Quick Result Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs text-center">
              <span className="text-3xl font-extrabold text-blue-700 block">99.2%</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">Class 12th Pass Percentage</span>
              <span className="text-[11px] text-slate-500">Session 2024-25 Board Exam</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs text-center">
              <span className="text-3xl font-extrabold text-emerald-700 block">98.6%</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">Class 10th Pass Percentage</span>
              <span className="text-[11px] text-slate-500">Session 2024-25 Board Exam</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs text-center">
              <span className="text-3xl font-extrabold text-amber-600 block">24</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">State Merit Positions</span>
              <span className="text-[11px] text-slate-500">Top 100 in Madhya Pradesh</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs text-center">
              <span className="text-3xl font-extrabold text-purple-700 block">180+</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block">First Division Honors</span>
              <span className="text-[11px] text-slate-500">Distinction in 3+ subjects</span>
            </div>
          </div>

          {/* 3-Year Comparison Table */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10">
            <h2 className="text-xl font-bold font-heading text-slate-900 mb-6 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-700" />
              <span>Three-Year MPBSE Board Performance Trend</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Academic Year</th>
                    <th className="py-3 px-4">Class</th>
                    <th className="py-3 px-4">Enrolled Students</th>
                    <th className="py-3 px-4">Passed</th>
                    <th className="py-3 px-4">Pass Rate</th>
                    <th className="py-3 px-4">First Division</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">2024-2025</td>
                    <td className="py-3 px-4">Class 12th Senior Secondary</td>
                    <td className="py-3 px-4">122</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">121</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">99.2%</td>
                    <td className="py-3 px-4 font-semibold text-blue-700">98 (80.3%)</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">2024-2025</td>
                    <td className="py-3 px-4">Class 10th High School</td>
                    <td className="py-3 px-4">148</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">146</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">98.6%</td>
                    <td className="py-3 px-4 font-semibold text-blue-700">114 (77.0%)</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">2023-2024</td>
                    <td className="py-3 px-4">Class 12th Senior Secondary</td>
                    <td className="py-3 px-4">115</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">112</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">97.4%</td>
                    <td className="py-3 px-4 font-semibold text-blue-700">89 (77.4%)</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">2023-2024</td>
                    <td className="py-3 px-4">Class 10th High School</td>
                    <td className="py-3 px-4">142</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">137</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">96.8%</td>
                    <td className="py-3 px-4 font-semibold text-blue-700">102 (71.8%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Official MPBSE Results Link Box */}
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-blue-950 text-sm">Check Live MP Board Results Online</h3>
              <p className="text-xs text-blue-800 mt-0.5">
                Students can check their individual scorecard and roll-number based marksheet on official portal.
              </p>
            </div>
            <a
              href="https://mpresults.nic.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition shrink-0"
            >
              <span>Visit mpresults.nic.in</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </main>

      <Footer
        schoolName={school?.name}
        address={school?.address}
        phone={school?.phonePrimary}
        email={school?.email}
        affiliationNumber={school?.affiliationNumber}
        code={school?.code}
        diseCode={school?.diseCode || ""}
      />
    </>
  );
}

