"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Mail,
  FileCheck2,
  Lock,
  GraduationCap,
  Sparkles,
  ChevronRight
} from "lucide-react";

interface NavbarProps {
  schoolName?: string;
  affiliationNumber?: string;
  phone?: string;
  email?: string;
}

export default function Navbar({
  schoolName = "Govt Excellence H.S. School, Dewas",
  affiliationNumber = "MPBSE-SCH-9402",
  phone = "+91 7272 254890",
  email = "principal.excellence.dewas@mp.gov.in",
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Principal's Desk", href: "/principal-desk" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Faculty", href: "/faculty" },
    { label: "Achievements", href: "/achievements" },
    { label: "Gallery", href: "/gallery" },
    { label: "Notices", href: "/notices" },
    { label: "Results", href: "/results" },
    { label: "Mandatory Disclosure", href: "/mandatory-disclosure", highlight: true },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm bg-white/95 backdrop-blur-md transition-all">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Affiliated with MPBSE, Bhopal | Code: 23140501
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <a href={`tel:${phone}`} className="hidden md:flex items-center gap-1 text-slate-300 hover:text-white transition">
              <Phone size={12} /> {phone}
            </a>
            <a href={`mailto:${email}`} className="hidden lg:flex items-center gap-1 text-slate-300 hover:text-white transition">
              <Mail size={12} /> {email}
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <Link
              href="/mandatory-disclosure"
              className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-2.5 py-0.5 rounded text-[11px] transition shadow-xs"
            >
              <FileCheck2 size={12} />
              <span>MP Board Disclosure</span>
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white font-medium px-2 py-0.5 rounded hover:bg-slate-800 transition"
              title="Admin Portal"
            >
              <Lock size={11} />
              <span className="hidden sm:inline">Admin Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-950 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <GraduationCap size={28} className="text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 font-heading leading-tight">
                  {schoolName}
                </h1>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                शासकीय उत्कृष्ट उच्चतर माध्यमिक विद्यालय, देवास • MPBSE Affiliation No: {affiliationNumber}
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow transition"
            >
              <Sparkles size={14} className="text-amber-300" />
              <span>Admission Enquiry 2026-27</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/admissions"
              className="bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-md"
            >
              Admission
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 hover:text-blue-700 hover:bg-slate-100 rounded-lg"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:block bg-slate-50/80 border-b border-slate-200 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-md font-medium text-xs whitespace-nowrap transition-colors flex items-center gap-1 ${
                isActive(link.href)
                  ? "bg-blue-700 text-white shadow-xs font-semibold"
                  : link.highlight
                  ? "text-amber-800 bg-amber-100/80 hover:bg-amber-200/80 font-semibold"
                  : "text-slate-700 hover:text-blue-700 hover:bg-slate-200/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white shadow-xl animate-fade-in">
          <div className="px-4 py-3 space-y-1 max-h-[75vh] overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive(link.href)
                    ? "bg-blue-700 text-white font-semibold"
                    : link.highlight
                    ? "bg-amber-50 text-amber-900 border border-amber-200 font-semibold"
                    : "text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight size={16} className="opacity-60" />
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <Link
                href="/admin/login"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-700 font-medium py-1"
              >
                <Lock size={12} /> Staff & Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

