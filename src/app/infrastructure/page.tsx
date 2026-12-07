import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Building2, FlaskConical, BookOpen, Monitor, Trophy } from "lucide-react";

export const revalidate = 60;

export default async function InfrastructurePage() {
  const school = await resolveCurrentSchool();

  const facilities = await prisma.schoolFacility.findMany({
    where: { schoolId: school?.id },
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
              Campus & Infrastructure
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Campus Facilities & Scientific Infrastructure
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              4-Acre campus featuring Atal Tinkering Lab, Senior Secondary Practical Labs, Computer Center, and Athletic Grounds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="h-52 relative overflow-hidden">
                  <img
                    src={fac.imageUrl || "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600"}
                    alt={fac.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-xs text-white text-xs font-bold px-3 py-1 rounded-md">
                    {fac.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-slate-900 text-lg">{fac.name}</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>

                  {fac.features && (
                    <div className="pt-3 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Key Features:
                      </span>
                      <ul className="text-xs text-slate-700 space-y-1">
                        {fac.features.split(",").map((feat, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="text-blue-600 font-bold">✓</span> {feat.trim()}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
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

