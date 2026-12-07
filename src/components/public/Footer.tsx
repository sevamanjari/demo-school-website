import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ShieldCheck,
  FileText
} from "lucide-react";

interface FooterProps {
  schoolName?: string;
  address?: string;
  phone?: string;
  email?: string;
  affiliationNumber?: string;
  code?: string;
  diseCode?: string;
}

export default function Footer({
  schoolName = "Govt Excellence Higher Secondary School, Dewas",
  address = "Mandi Road, Near Civil Lines, Dewas, Madhya Pradesh - 455001",
  phone = "+91 7272 254890",
  email = "principal.excellence.dewas@mp.gov.in",
  affiliationNumber = "MPBSE-SCH-9402",
  code = "23140501",
  diseCode = "23220501234",
}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-700 flex items-center justify-center text-white shadow-sm">
                <GraduationCap size={24} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-base leading-tight">
                  {schoolName}
                </h3>
                <p className="text-[11px] text-amber-400 font-medium">Affiliated to MPBSE Bhopal</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Committed to imparting value-based quality education, fostering scientific temperament, and nurturing board toppers under the School Education Department, Govt. of Madhya Pradesh.
            </p>

            <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">School Code:</span>
                <span className="font-semibold text-white">{code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">MPBSE Affiliation:</span>
                <span className="font-semibold text-amber-400">{affiliationNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">U-DISE+ Code:</span>
                <span className="font-semibold text-white">{diseCode}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase border-b border-slate-800 pb-2">
              Important Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> About Our Institution
                </Link>
              </li>
              <li>
                <Link href="/principal-desk" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> Principal&apos;s Desk
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> Academic Curriculum & Streams
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> Admission Procedure & Criteria
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> Faculty & Teaching Staff
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> State Merit & Board Toppers
                </Link>
              </li>
              <li>
                <Link href="/results" className="hover:text-amber-400 transition flex items-center gap-1.5">
                  <span>›</span> MPBSE Board Results Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Compliance & MP Portals */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase border-b border-slate-800 pb-2">
              Statutory & Portals
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/mandatory-disclosure"
                  className="text-amber-400 font-semibold hover:text-amber-300 transition flex items-center gap-1.5"
                >
                  <FileText size={14} /> Mandatory Public Disclosure
                </Link>
              </li>
              <li>
                <a
                  href="https://mpbse.nic.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center justify-between"
                >
                  <span>MP Board Official (MPBSE)</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://shikshaportal.mp.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center justify-between"
                >
                  <span>MP Shiksha Portal</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://vimarsh.mp.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center justify-between"
                >
                  <span>Vimarsh Portal MP</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href="https://samagra.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center justify-between"
                >
                  <span>Samagra Samajik Suraksha</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              </li>
              <li>
                <Link href="/calendar" className="hover:text-white transition flex items-center gap-1.5">
                  <span>›</span> Academic Calendar 2026-27
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase border-b border-slate-800 pb-2">
              School Helpdesk
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-amber-400 shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-white transition">{phone}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-amber-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition break-all">{email}</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-amber-400 shrink-0" />
                <span>8:00 AM - 3:30 PM (Mon to Sat)</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-block w-full text-center bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 rounded-lg text-xs transition border border-slate-700"
              >
                Send Message / Reach Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {schoolName}. All Rights Reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span>Platform Engineered by</span>
            <span className="font-semibold text-amber-400">SevaManjari Labs Private Limited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

