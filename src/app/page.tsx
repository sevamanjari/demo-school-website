import React from "react";
import Link from "next/link";
import Image from "next/image";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import NoticeTicker from "@/components/public/NoticeTicker";
import AdmissionForm from "@/components/public/AdmissionForm";
import {
  GraduationCap,
  Award,
  BookOpen,
  FlaskConical,
  Trophy,
  Users,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Sparkles,
  ArrowRight,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  ExternalLink
} from "lucide-react";

export const revalidate = 60; // ISR cache revalidation every minute

export default async function HomePage() {
  const school = await resolveCurrentSchool();

  // Fetch banners, notices, facilities, faculty preview, and albums
  const [banners, notices, facilities, facultyList, albums, latestResults] = await Promise.all([
    prisma.banner.findMany({
      where: { schoolId: school?.id, isActive: true },
      orderBy: { order: "asc" },
      take: 3,
    }),
    prisma.notice.findMany({
      where: { schoolId: school?.id, isPublished: true },
      include: { attachments: true },
      orderBy: [{ isPinned: "desc" }, { publishDate: "desc" }],
      take: 5,
    }),
    prisma.schoolFacility.findMany({
      where: { schoolId: school?.id },
      orderBy: { order: "asc" },
      take: 4,
    }),
    prisma.faculty.findMany({
      where: { schoolId: school?.id, isPublished: true },
      orderBy: { order: "asc" },
      take: 4,
    }),
    prisma.galleryAlbum.findMany({
      where: { schoolId: school?.id, isPublished: true },
      include: { images: { take: 3 } },
      take: 1,
    }),
    prisma.disclosureRecord.findFirst({
      where: { schoolId: school?.id, sectionCode: "SEC-04" },
    }),
  ]);

  const activeBanner = banners[0];
  const tickerNotices = notices.map((n) => ({
    id: n.id,
    title: n.title,
    category: n.category,
    publishDate: n.publishDate.toISOString(),
  }));

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <NoticeTicker notices={tickerNotices} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-slate-950 text-white py-16 sm:py-24">
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Hero Copy */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-xs">
                  <Award size={14} className="text-amber-400" />
                  <span>MP Board (MPBSE) Premier Affiliated Institution</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading leading-tight sm:leading-none text-white">
                  {school?.heroTitle || "Inspiring Academic Excellence Under MP Board"}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
                  {school?.heroSubtitle ||
                    "Premier higher secondary education in Madhya Pradesh with modern smart classrooms, Atal Tinkering Lab, state-of-the-art science laboratories, and dedicated faculty."}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition text-sm"
                  >
                    <Sparkles size={16} />
                    <span>Apply for Admission 2026-27</span>
                  </Link>

                  <Link
                    href="/mandatory-disclosure"
                    className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-700/90 text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 transition text-sm backdrop-blur-xs"
                  >
                    <FileCheck2 size={16} className="text-amber-400" />
                    <span>MP Board Disclosure</span>
                  </Link>
                </div>

                {/* Key Institutional Stats Bar */}
                <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80">
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                    <span className="block text-2xl font-extrabold text-amber-400">99.2%</span>
                    <span className="text-[11px] text-slate-400 font-medium">MPBSE Board Pass Rate</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                    <span className="block text-2xl font-extrabold text-blue-400">1,180+</span>
                    <span className="text-[11px] text-slate-400 font-medium">Active Students</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                    <span className="block text-2xl font-extrabold text-emerald-400">38+</span>
                    <span className="text-[11px] text-slate-400 font-medium">Qualified Lecturers</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                    <span className="block text-2xl font-extrabold text-purple-400">55+</span>
                    <span className="text-[11px] text-slate-400 font-medium">Years of Legacy</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                  <img
                    src={school?.heroImageUrl || "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1000"}
                    alt={school?.name || "School Campus"}
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-white">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                      <Building2 size={14} />
                      <span>Govt Excellence Campus, Dewas</span>
                    </div>
                    <p className="text-xs text-slate-200">
                      Sprawling 4-acre campus equipped with NITI Aayog Atal Tinkering Lab, Senior Secondary Science Labs, and 8,500+ Volume Library.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Principal's Message & Leadership Section */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 text-center">
                <div className="relative inline-block">
                  <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden shadow-xl border-4 border-blue-900 mx-auto">
                    <img
                      src={school?.principalPhoto || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600"}
                      alt={school?.principalName || "Principal"}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 font-bold px-3 py-1 rounded-full text-xs shadow-md whitespace-nowrap">
                    State Awardee Principal
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-bold text-slate-900 font-heading">
                    {school?.principalName || "Dr. Rameshwar Sharma"}
                  </h3>
                  <p className="text-xs text-blue-700 font-semibold mt-0.5">
                    Principal & Head of Institution
                  </p>
                  <p className="text-[11px] text-slate-500">M.Sc. (Chem), Ph.D., B.Ed.</p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                  Leadership & Vision
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
                  Principal&apos;s Message to Students & Parents
                </h2>
                <div className="text-sm sm:text-base text-slate-600 leading-relaxed space-y-3 italic font-serif">
                  <p>
                    &ldquo;{school?.principalMessage || "Welcome to Govt Excellence Higher Secondary School, Dewas. Established under the aegis of the School Education Department, Govt. of Madhya Pradesh and affiliated with MPBSE, our institution has stood as a beacon of academic rigor, character building, and inclusive student development for over five decades."}&rdquo;
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    href="/principal-desk"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-900 transition underline underline-offset-4"
                  >
                    <span>Read Full Profile & Vision</span>
                    <ChevronRight size={14} />
                  </Link>
                  <span className="text-slate-300">•</span>
                  <Link
                    href="/about"
                    className="text-xs text-slate-600 hover:text-slate-900 font-medium"
                  >
                    Explore School History & Objectives
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Announcements & Notice Board */}
        <section className="py-14 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                  Official Bulletin
                </span>
                <h2 className="text-2xl font-bold font-heading text-slate-900 mt-2">
                  Notices, Circulars & Examination Orders
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Verified updates from Madhya Pradesh Board of Secondary Education (MPBSE) and school administration
                </p>
              </div>

              <Link
                href="/notices"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-white border border-slate-300 px-4 py-2 rounded-lg shadow-2xs hover:shadow-xs transition shrink-0"
              >
                <span>View All Notices</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {notices.slice(0, 3).map((notice) => (
                <div
                  key={notice.id}
                  className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:shadow-md transition school-card-hover flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {notice.category}
                      </span>
                      <span className="text-slate-400">
                        {new Date(notice.publishDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">
                      {notice.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {notice.content}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    {notice.attachments && notice.attachments.length > 0 ? (
                      <span className="text-emerald-700 font-medium inline-flex items-center gap-1">
                        <FileCheck2 size={13} />
                        <span>PDF Attached ({notice.attachments[0].fileSize || "1 MB"})</span>
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[11px]">Notice Entry</span>
                    )}

                    <Link
                      href="/notices"
                      className="text-blue-700 hover:text-blue-900 font-bold inline-flex items-center gap-1"
                    >
                      <span>Read More</span>
                      <ChevronRight size={13} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Facilities & Infrastructure Showcase */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                Campus Infrastructure
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
                World-Class Academic & STEM Facilities
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Conforming strictly to MP Board affiliation norms with fully equipped science laboratories, computer centers, and spacious sports grounds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {facilities.map((fac) => (
                <div
                  key={fac.id}
                  className="rounded-xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition school-card-hover bg-slate-50 flex flex-col"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={fac.imageUrl || "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600"}
                      alt={fac.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {fac.category}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm font-heading">{fac.name}</h3>
                      <p className="text-xs text-slate-600 line-clamp-3 mt-1 leading-relaxed">
                        {fac.description}
                      </p>
                    </div>

                    {fac.features && (
                      <div className="pt-2 border-t border-slate-200/80 text-[11px] text-blue-800 font-medium">
                        ✓ {fac.features.split(",")[0]}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/infrastructure"
                className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition"
              >
                <span>Explore All Classrooms, Labs & Sports Ground</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Admission Enquiry & Apply Section */}
        <section className="py-16 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                  Admissions Open for 2026-27
                </span>

                <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white leading-tight">
                  Join Madhya Pradesh&apos;s Leading Center of Excellence
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  Admissions to Class 9th and Class 11th (Science, Commerce, Arts & Agriculture) are conducted strictly on merit basis with full compliance to state education norms.
                </p>

                <div className="space-y-3 pt-2 text-xs text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Free textbooks under MP Samagra Shiksha Scheme</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Dedicated NEET, JEE & Olympiad preparatory guidance</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Nominal state-regulated fee structure (No hidden charges)</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <span>Hostel facilities & scholarship support for meritorious students</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 text-xs">
                  <span className="font-semibold text-amber-400 block mb-1">Admission Helplines:</span>
                  <p className="text-slate-300">
                    Phone: {school?.phonePrimary || "+91 7272 254890"} | Email: {school?.admissionEmail || school?.email}
                  </p>
                </div>
              </div>

              {/* Functional Interactive Admission Enquiry Form */}
              <div className="lg:col-span-7">
                <AdmissionForm />
              </div>
            </div>
          </div>
        </section>

        {/* Mandatory Disclosure Callout Bar */}
        <section className="py-8 bg-amber-500 text-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center shrink-0">
                <FileCheck2 size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-slate-950">
                  MP Board Mandatory Public Disclosure (14 Sections)
                </h3>
                <p className="text-xs text-slate-900 font-medium">
                  Complete statutory declarations, building safety, fire NOC, water testing, and audited accounts under MPBSE guidelines.
                </p>
              </div>
            </div>

            <Link
              href="/mandatory-disclosure"
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition shrink-0"
            >
              <span>View Mandatory Disclosure Portal</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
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

