import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { GraduationCap, Target, Eye, History, Award, BookCheck, Shield } from "lucide-react";

export const revalidate = 60;

export default async function AboutPage() {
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
          {/* Hero Banner */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-4xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              About Our Institution
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              {school?.name || "Govt Excellence Higher Secondary School, Dewas"}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Established in {school?.foundedYear || 1968}, dedicated to academic distinction, state merit leadership, and holistic personality development under the Madhya Pradesh Board of Secondary Education.
            </p>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Eye size={24} />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">Our Vision</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To be a premier higher secondary educational institution recognized across Madhya Pradesh for setting benchmarks in board examination outcomes, scientific inquiry through innovation labs, moral integrity, and social responsibility.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <Target size={24} />
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">Our Mission</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To deliver inclusive, high-quality, and state-aligned education for all students regardless of socio-economic background; to empower youth with modern STEM and digital competencies; and to nurture responsible citizens of India.
              </p>
            </div>
          </div>

          {/* Institutional History & Milestones */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm mb-12">
            <div className="flex items-center gap-3 mb-6">
              <History size={24} className="text-blue-700" />
              <h2 className="text-2xl font-bold font-heading text-slate-900">
                Institutional History & Heritage
              </h2>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                Govt Excellence Higher Secondary School, Dewas was founded over five decades ago under the School Education Department, Govt. of Madhya Pradesh. Conferred with the prestigious &apos;Excellence&apos; designation by the state administration, the institution receives specialized educational grants, modern laboratory infrastructure, and faculty mentorship.
              </p>
              <p>
                From humble beginnings in the historic district of Dewas, the school has expanded to a 4-acre campus encompassing 36 modern classrooms, Atal Tinkering STEM robotics hub, specialized science laboratories, and an expansive athletic field. Over 15,000 alumni have graduated from its halls, serving with distinction as civil servants, doctors, engineers, military officers, educators, and community leaders throughout India.
              </p>
            </div>
          </div>

          {/* Core Institutional Objectives */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs">
              <Award size={24} className="text-amber-500 mb-3" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">State Merit Excellence</h3>
              <p className="text-xs text-slate-600">
                Consistently producing top 100 merit rankers in MPBSE Class 10th and 12th annual examinations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs">
              <BookCheck size={24} className="text-blue-600 mb-3" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">Holistic Curriculum</h3>
              <p className="text-xs text-slate-600">
                Balancing rigorous academic syllabi with arts, sports, NCC, Scout & Guide, and yoga.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs">
              <Shield size={24} className="text-emerald-600 mb-3" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">Affordable & Accessible</h3>
              <p className="text-xs text-slate-600">
                Nominal state-regulated fees with full tuition fee waivers and scholarships for eligible girl students and reserved categories.
              </p>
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

