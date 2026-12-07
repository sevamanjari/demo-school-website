import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { BookOpen, Award, CheckCircle, GraduationCap, FileCheck } from "lucide-react";

export const revalidate = 60;

export default async function AcademicsPage() {
  const school = await resolveCurrentSchool();

  const classes = await prisma.class.findMany({
    where: { schoolId: school?.id },
    include: { subjects: true },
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

      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Academics & Curriculum
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              MPBSE Academic Curriculum & Streams
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Comprehensive higher secondary curriculum designed strictly according to Madhya Pradesh Board of Secondary Education guidelines.
            </p>
          </div>

          {/* Academic Structure Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                  9-10
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">High School Level (Class 9th & 10th)</h3>
                  <p className="text-xs text-slate-500">MP Board High School Certificate Examination</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Core subjects include Science (Physics, Chemistry, Biology), Mathematics, Social Sciences (History, Geography, Civics, Economics), Hindi Special, English General, and Sanskrit. Continuous comprehensive quarterly and half-yearly assessments prepare students for the Class 10th state board exam.
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-blue-800">
                <span className="bg-blue-50 px-2.5 py-1 rounded">Science Practicals</span>
                <span className="bg-blue-50 px-2.5 py-1 rounded">Maths Lab</span>
                <span className="bg-blue-50 px-2.5 py-1 rounded">Social Science Projects</span>
                <span className="bg-blue-50 px-2.5 py-1 rounded">Language Labs</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  11-12
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-lg">Higher Secondary Level (Class 11th & 12th)</h3>
                  <p className="text-xs text-slate-500">MPBSE Senior Secondary Four Specialized Streams</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Students can choose from specialized academic streams: Science (PCM/PCB), Commerce, Humanities / Arts, and Agriculture. Features advanced laboratory practicals, computer informatics, and state merit mentorship.
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-emerald-800">
                <span className="bg-emerald-50 px-2.5 py-1 rounded">Science (PCM / PCB)</span>
                <span className="bg-emerald-50 px-2.5 py-1 rounded">Commerce (Accountancy)</span>
                <span className="bg-emerald-50 px-2.5 py-1 rounded">Humanities / Arts</span>
                <span className="bg-emerald-50 px-2.5 py-1 rounded">Agriculture</span>
              </div>
            </div>
          </div>

          {/* Classes & Offered Subjects */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold font-heading text-slate-900 mb-6">
              Classes & Enrolled Course Catalog
            </h2>

            <div className="space-y-6">
              {classes.map((cls) => (
                <div key={cls.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{cls.name}</h3>
                      <p className="text-xs text-slate-500">Stream: {cls.stream} | Sections: {cls.section || "A & B"}</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full self-start sm:self-auto">
                      Class Capacity: {cls.capacity} Students
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 mb-3">{cls.description}</p>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                      Curriculum Subjects:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {cls.subjects.map((sub) => (
                        <span
                          key={sub.id}
                          className="text-xs bg-white border border-slate-200 text-slate-800 font-medium px-2.5 py-1 rounded shadow-2xs"
                        >
                          {sub.name} {sub.code ? `(${sub.code})` : ""}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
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

