import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { FileText, Download, Calendar, Pin, AlertCircle } from "lucide-react";

export const revalidate = 60;

export default async function NoticesPage() {
  const school = await resolveCurrentSchool();

  const notices = await prisma.notice.findMany({
    where: { schoolId: school?.id, isPublished: true },
    include: { attachments: true },
    orderBy: [{ isPinned: "desc" }, { publishDate: "desc" }],
  });

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Official School Orders
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Notices, Circulars & Announcements
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Stay updated with MP Board examination circulars, fee submission deadlines, and student notifications.
            </p>
          </div>

          <div className="space-y-4">
            {notices.map((notice) => (
              <div
                key={notice.id}
                className={`bg-white rounded-xl p-6 border transition ${
                  notice.isPinned
                    ? "border-amber-300 shadow-sm bg-gradient-to-r from-amber-50/40 via-white to-white"
                    : "border-slate-200 shadow-xs hover:shadow-sm"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    {notice.isPinned && (
                      <span className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
                        <Pin size={10} /> Pinned
                      </span>
                    )}
                    <span className="bg-blue-100 text-blue-900 font-bold px-2.5 py-0.5 rounded text-xs">
                      {notice.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar size={13} />
                    <span>
                      {new Date(notice.publishDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 font-heading mb-2">
                  {notice.title}
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {notice.content}
                </p>

                {notice.attachments && notice.attachments.length > 0 && (
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3">
                    {notice.attachments.map((att) => (
                      <a
                        key={att.id}
                        href={att.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-900 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 transition"
                      >
                        <FileText size={14} className="text-rose-600" />
                        <span>{att.fileName}</span>
                        {att.fileSize && (
                          <span className="text-[10px] text-slate-400">({att.fileSize})</span>
                        )}
                        <Download size={13} className="ml-1 opacity-70" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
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

