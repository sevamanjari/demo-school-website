import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import AdmissionForm from "@/components/public/AdmissionForm";
import { FileText, CheckCircle2, AlertCircle, HelpCircle } from "lucide-react";

export const revalidate = 60;

export default async function AdmissionsPage() {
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
              Admission Session 2026-27
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Admissions & Online Registration
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Merit-based admission process for Classes 6th, 9th, and 11th (Science, Commerce, Arts & Agriculture)
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Procedure & Requirements */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  Admission Procedure & Guidelines
                </h3>
                <ol className="space-y-3 text-xs text-slate-600 list-decimal list-inside leading-relaxed">
                  <li>
                    <strong className="text-slate-800">Online / Counter Enquiry:</strong> Submit student particulars through the online admission enquiry form or visit the school office during working hours.
                  </li>
                  <li>
                    <strong className="text-slate-800">Document Scrutiny:</strong> Bring certified marksheets of the previous class, transfer certificate (TC), and Samagra ID.
                  </li>
                  <li>
                    <strong className="text-slate-800">Merit List & Stream Allotment:</strong> Class 11th streams (PCM, PCB, Commerce, Arts) are allocated based on MP Board Class 10th marks.
                  </li>
                  <li>
                    <strong className="text-slate-800">Final Enrollment:</strong> Complete fee deposition and receive the official student admission slip.
                  </li>
                </ol>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  Required Documents Checklist
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Previous Class Original Marksheet + 2 Photocopies</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Original Transfer Certificate (TC) signed by Principal / BEO</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Samagra Samajik Suraksha ID (9-Digit MP State ID)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Student Aadhar Card Copy</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Caste Certificate (for SC / ST / OBC category reservations)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>4 Recent Passport Sized Colour Photographs</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 text-xs text-blue-900 space-y-2">
                <h4 className="font-bold flex items-center gap-2">
                  <HelpCircle size={16} /> Need Assistance with Admissions?
                </h4>
                <p>
                  Contact the Admission In-charge on <strong>{school?.phonePrimary}</strong> or email <strong>{school?.email}</strong>.
                </p>
              </div>
            </div>

            {/* Right: Functional Admission Form */}
            <div className="lg:col-span-7">
              <AdmissionForm />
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

