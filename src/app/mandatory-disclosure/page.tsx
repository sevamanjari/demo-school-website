import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import {
  FileCheck2,
  Download,
  Calendar,
  Building2,
  FileText,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  AlertCircle
} from "lucide-react";

export const revalidate = 60;

export default async function MandatoryDisclosurePage() {
  const school = await resolveCurrentSchool();

  const categories = await prisma.disclosureCategory.findMany({
    where: { schoolId: school?.id },
    include: {
      records: {
        where: { status: "PUBLISHED" },
        include: { documents: true },
        orderBy: { sectionCode: "asc" },
      },
    },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <main className="flex-1 bg-slate-50 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header Banner */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-10 mb-8 border-l-4 border-l-amber-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck size={14} className="text-amber-600" />
                  <span>MP Board Statutory Compliance Portal</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900">
                  Mandatory Public Disclosure
                </h1>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Published in accordance with the mandatory disclosure norms prescribed by the Madhya Pradesh Board of Secondary Education (MPBSE), Bhopal and Department of School Education, Govt. of Madhya Pradesh.
                </p>
              </div>

              {/* School Identification Meta Card */}
              <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 text-xs space-y-2 shrink-0 md:w-80">
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">School Code:</span>
                  <span className="font-semibold text-amber-400">{school?.code}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">MPBSE Affiliation:</span>
                  <span className="font-semibold text-white">{school?.affiliationNumber}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">U-DISE+ Code:</span>
                  <span className="font-semibold text-white">{school?.diseCode}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-slate-400">Status:</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                    <CheckCircle size={12} /> Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Important Regulatory Note */}
          <div className="mb-8 p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
            <AlertCircle size={18} className="text-amber-700 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Statutory Declaration:</strong> The documents and particulars displayed below represent the certified public record of the institution. All certificates (Fire Safety, PWD Building Fitness, Water Testing, and Recognition Orders) have been verified by competent statutory authorities.
            </div>
          </div>

          {/* Category Sections */}
          <div className="space-y-8">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 px-6 py-4 text-white flex items-center justify-between">
                  <h2 className="text-base sm:text-lg font-bold font-heading">
                    {cat.title}
                  </h2>
                  <span className="text-xs bg-white/10 text-slate-200 font-medium px-2.5 py-0.5 rounded">
                    {cat.records.length} Record{cat.records.length > 1 ? "s" : ""}
                  </span>
                </div>

                <div className="p-6 space-y-6">
                  {cat.records.map((rec) => {
                    let parsedContent: Record<string, string> = {};
                    try {
                      parsedContent = JSON.parse(rec.contentJson);
                    } catch {
                      parsedContent = { Details: rec.contentJson };
                    }

                    return (
                      <div
                        key={rec.id}
                        className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3 mb-4">
                          <div className="flex items-center gap-2.5">
                            <span className="bg-blue-700 text-white font-mono text-xs font-bold px-2 py-0.5 rounded">
                              {rec.sectionCode}
                            </span>
                            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                              {rec.sectionTitle}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Calendar size={13} />
                            <span>
                              Updated:{" "}
                              {new Date(rec.lastUpdated).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                        </div>

                        {/* Structured Key-Value Table */}
                        <div className="overflow-x-auto mb-4">
                          <table className="w-full text-xs text-left border-collapse">
                            <tbody>
                              {Object.entries(parsedContent).map(([key, val], idx) => (
                                <tr
                                  key={idx}
                                  className="border-b border-slate-200/70 hover:bg-white/80 transition"
                                >
                                  <td className="py-2.5 px-3 font-semibold text-slate-700 w-1/3 sm:w-2/5 bg-slate-100/60">
                                    {key}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-800 font-medium">
                                    {val}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        {/* Attached Verified PDF Documents */}
                        {rec.documents && rec.documents.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                              Downloadable Verified Certificates & Documents:
                            </span>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {rec.documents.map((doc) => (
                                <div
                                  key={doc.id}
                                  className="flex items-center justify-between p-3 rounded-lg bg-white border border-slate-200 shadow-2xs hover:shadow-xs transition"
                                >
                                  <div className="flex items-center gap-2.5 overflow-hidden">
                                    <div className="w-8 h-8 rounded bg-rose-50 text-rose-700 flex items-center justify-center shrink-0">
                                      <FileText size={18} />
                                    </div>
                                    <div className="overflow-hidden">
                                      <p className="text-xs font-semibold text-slate-900 truncate">
                                        {doc.documentName}
                                      </p>
                                      {doc.issuedBy && (
                                        <p className="text-[10px] text-slate-500 truncate">
                                          Issued by: {doc.issuedBy}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <a
                                    href={doc.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    download
                                    className="ml-3 inline-flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-3 py-1.5 rounded-md shadow-2xs transition shrink-0"
                                  >
                                    <Download size={13} />
                                    <span>Download</span>
                                  </a>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Portals Reference Link Grid */}
          <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <h3 className="font-heading font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
              <ExternalLink size={16} className="text-blue-700" />
              <span>Official Madhya Pradesh Education Portals</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <a
                href="https://mpbse.nic.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-200 hover:border-blue-600 bg-slate-50/50 hover:bg-blue-50/30 transition group"
              >
                <span className="font-bold text-blue-900 block group-hover:underline">
                  MPBSE Official Portal (mpbse.nic.in)
                </span>
                <span className="text-slate-500 mt-0.5 block text-[11px]">
                  Board examination schedules, admit cards, and circulars.
                </span>
              </a>

              <a
                href="https://shikshaportal.mp.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-200 hover:border-blue-600 bg-slate-50/50 hover:bg-blue-50/30 transition group"
              >
                <span className="font-bold text-blue-900 block group-hover:underline">
                  MP Shiksha Portal (shikshaportal.mp.gov.in)
                </span>
                <span className="text-slate-500 mt-0.5 block text-[11px]">
                  State student tracking, scholarships, and Samagra integration.
                </span>
              </a>

              <a
                href="https://vimarsh.mp.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-200 hover:border-blue-600 bg-slate-50/50 hover:bg-blue-50/30 transition group"
              >
                <span className="font-bold text-blue-900 block group-hover:underline">
                  Vimarsh Portal (vimarsh.mp.gov.in)
                </span>
                <span className="text-slate-500 mt-0.5 block text-[11px]">
                  Academic curriculum, quarterly question banks & model papers.
                </span>
              </a>
            </div>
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

