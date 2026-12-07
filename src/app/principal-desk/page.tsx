import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Award, Mail, Phone, BookOpen, Quote, Sparkles } from "lucide-react";

export const revalidate = 60;

export default async function PrincipalDeskPage() {
  const school = await resolveCurrentSchool();

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <main className="flex-1 bg-slate-50 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {/* Header banner */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 p-8 sm:p-12 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
                Institutional Leadership
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading mt-3">
                From the Principal&apos;s Desk
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl">
                Guidance, vision, and leadership inspiring our school community toward continuous intellectual and moral growth.
              </p>
            </div>

            <div className="p-8 sm:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8 pb-8 border-b border-slate-200">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-lg border-4 border-slate-100 shrink-0 mx-auto md:mx-0">
                  <img
                    src={school?.principalPhoto || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600"}
                    alt={school?.principalName || "Principal"}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200">
                    <Award size={14} className="text-amber-600" />
                    <span>State Best Principal Awardee (Govt. of Madhya Pradesh)</span>
                  </div>

                  <h2 className="text-2xl font-bold font-heading text-slate-900">
                    {school?.principalName || "Dr. Rameshwar Sharma"}
                  </h2>
                  <p className="text-xs font-semibold text-blue-700">
                    Principal & Head of Institution (Excellence Cadre)
                  </p>
                  <p className="text-xs text-slate-600">
                    M.Sc. (Organic Chemistry), Ph.D. in Chemical Sciences, B.Ed.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Phone size={13} className="text-blue-600" /> {school?.phonePrimary}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail size={13} className="text-blue-600" /> {school?.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="prose max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4">
                <div className="p-4 rounded-xl bg-blue-50/70 border-l-4 border-l-blue-700 text-blue-950 font-serif italic mb-6">
                  <Quote size={20} className="text-blue-700 mb-2 opacity-60" />
                  &ldquo;Education is not merely the accumulation of facts and formulas; it is the ignition of curiosity, the forging of character, and the commitment to serve society with honesty and competence.&rdquo;
                </div>

                <p>
                  Dear Students, Respected Parents, and Esteemed Well-Wishers,
                </p>

                <p>
                  It gives me immense pride and joy to welcome you to Govt Excellence Higher Secondary School, Dewas. As an institution affiliated with the prestigious Madhya Pradesh Board of Secondary Education (MPBSE), we carry the responsibility of shaping young women and men who will be the torchbearers of our state and country.
                </p>

                <p>
                  In this fast-evolving era of artificial intelligence, digital connectivity, and scientific innovation, our mission is two-fold: First, to ensure that every student attains academic mastery across Science, Mathematics, Commerce, and Humanities so they excel in board examinations and competitive gateways such as JEE, NEET, CUET, and NDA. Second, to cultivate moral resilience, ethical values, and mutual respect.
                </p>

                <p>
                  With the establishment of the Atal Tinkering Lab, state-of-the-art smart interactive classrooms, and advanced science practical labs, our students are gaining hands-on exposure to 21st-century problem-solving. I invite parents to partner closely with our teachers to support each child&apos;s unique talents and dreams.
                </p>

                <p className="pt-4 font-semibold text-slate-900">
                  Warm regards and best wishes,<br />
                  <span className="text-blue-900 font-bold">{school?.principalName || "Dr. Rameshwar Sharma"}</span><br />
                  <span className="text-xs text-slate-500 font-normal">Principal, Govt Excellence Higher Secondary School, Dewas (MP)</span>
                </p>
              </div>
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

