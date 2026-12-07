import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Calendar as CalendarIcon, Clock, Award, BookOpen } from "lucide-react";

export const revalidate = 60;

export default async function CalendarPage() {
  const school = await resolveCurrentSchool();

  const events = await prisma.academicCalendar.findMany({
    where: { schoolId: school?.id },
    orderBy: { startDate: "asc" },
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Session 2026-27 Schedule
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Academic Calendar & Exam Schedules
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Important dates for quarterly, half-yearly, pre-board and final MPBSE board examinations, as well as state holidays.
            </p>
          </div>

          <div className="space-y-4">
            {events.map((evt) => {
              const isExam = evt.eventType === "EXAM";
              const isHoliday = evt.eventType === "HOLIDAY";

              return (
                <div
                  key={evt.id}
                  className={`bg-white rounded-xl p-5 border shadow-2xs hover:shadow-xs transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isExam
                      ? "border-l-4 border-l-rose-500"
                      : isHoliday
                      ? "border-l-4 border-l-amber-500"
                      : "border-l-4 border-l-blue-600"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                          isExam
                            ? "bg-rose-100 text-rose-800"
                            : isHoliday
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {evt.eventType}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-slate-900 text-base">{evt.title}</h3>
                    {evt.description && (
                      <p className="text-xs text-slate-600 max-w-xl">{evt.description}</p>
                    )}
                  </div>

                  <div className="text-left sm:text-right shrink-0 bg-slate-50 sm:bg-transparent p-2.5 sm:p-0 rounded-lg">
                    <span className="text-xs font-bold text-slate-900 block">
                      {new Date(evt.startDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {evt.endDate && (
                      <span className="text-[11px] text-slate-500 block">
                        to{" "}
                        {new Date(evt.endDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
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

