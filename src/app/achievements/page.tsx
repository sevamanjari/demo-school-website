import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Trophy, Award, Star, Medal, Sparkles } from "lucide-react";

export const revalidate = 60;

export default async function AchievementsPage() {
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Honors & Recognition
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Student & Institutional Achievements
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Celebrating MP Board state merit toppers, National Science Fair innovators, and athletic champions.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                <Trophy size={24} />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-lg mb-2">
                24 State Merit Positions (2025-26)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                24 students from our Science and Commerce batches secured top rank positions in Madhya Pradesh Board Higher Secondary state merit list.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center mb-4">
                <Medal size={24} />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-lg mb-2">
                State Science Exhibition Winners
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Atal Tinkering Lab student teams clinched 1st Prize in renewable agro-robotics at the MP State Science & Mathematics Fair, Bhopal.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                <Star size={24} />
              </div>
              <h3 className="font-heading font-bold text-slate-900 text-lg mb-2">
                Division Athletics Champions
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Gold medals in 400m sprint, high jump, and district volleyball championship under MP School Games Federation (SGF).
              </p>
            </div>
          </div>

          {/* Toppers Roll of Honor Table */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold font-heading text-slate-900 mb-6 flex items-center gap-2">
              <Award size={20} className="text-amber-500" />
              <span>MPBSE State Merit Roll of Honor (Recent Batch)</span>
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Rank</th>
                    <th className="py-3 px-4">Student Name</th>
                    <th className="py-3 px-4">Stream / Class</th>
                    <th className="py-3 px-4">Marks & Percentage</th>
                    <th className="py-3 px-4">State Recognition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-amber-600">State Rank 4</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">Ankit Patidar</td>
                    <td className="py-3 px-4 text-slate-600">Class 12th Science (PCM)</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">489 / 500 (97.8%)</td>
                    <td className="py-3 px-4 text-slate-700">Felicitated by Hon&apos;ble Chief Minister MP</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-amber-600">State Rank 7</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">Pooja Rathore</td>
                    <td className="py-3 px-4 text-slate-600">Class 12th Commerce</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">484 / 500 (96.8%)</td>
                    <td className="py-3 px-4 text-slate-700">Laxman Singh Gaur Memorial Award</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition">
                    <td className="py-3 px-4 font-bold text-blue-600">District Rank 1</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">Deepak Verma</td>
                    <td className="py-3 px-4 text-slate-600">Class 10th High School</td>
                    <td className="py-3 px-4 font-bold text-emerald-600">491 / 500 (98.2%)</td>
                    <td className="py-3 px-4 text-slate-700">Dewas District Gold Medal</td>
                  </tr>
                </tbody>
              </table>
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

