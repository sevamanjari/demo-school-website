import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Users, Mail, BookOpen, Award, GraduationCap } from "lucide-react";

export const revalidate = 60;

export default async function FacultyPage() {
  const school = await resolveCurrentSchool();

  const facultyList = await prisma.faculty.findMany({
    where: { schoolId: school?.id, isPublished: true },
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
              Teaching Staff & Leadership
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Faculty & Staff Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Our highly qualified post-graduate lecturers and trained high school teachers dedicated to academic excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facultyList.map((f) => (
              <div
                key={f.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition text-center p-6 flex flex-col items-center justify-between"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden shadow-md border-4 border-slate-100 mb-4">
                  <img
                    src={f.photoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400"}
                    alt={f.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1 w-full">
                  <h3 className="font-bold text-slate-900 text-sm font-heading">{f.name}</h3>
                  <p className="text-xs font-semibold text-blue-700">{f.designation}</p>
                  <p className="text-[11px] text-slate-500 font-medium">{f.qualification}</p>

                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                    <div className="bg-slate-50 p-2 rounded text-[11px]">
                      <strong className="text-slate-800">Subjects:</strong> {f.subjects}
                    </div>
                    {f.experience && (
                      <div className="text-[11px] text-slate-400">
                        Experience: {f.experience}
                      </div>
                    )}
                  </div>
                </div>

                {f.email && (
                  <div className="mt-4 pt-3 border-t border-slate-100 w-full">
                    <a
                      href={`mailto:${f.email}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-700 hover:text-blue-900 font-medium"
                    >
                      <Mail size={12} />
                      <span className="truncate max-w-[180px]">{f.email}</span>
                    </a>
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

