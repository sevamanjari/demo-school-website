import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Govt Excellence Higher Secondary School, Dewas | MP Board Affiliated",
  description:
    "Official portal of Govt Excellence Higher Secondary School Dewas (MPBSE Code 23140501). Admissions, MP Board announcements, faculty, public disclosure, and board examination results.",
  keywords: "MP Board School, Excellence School Dewas, MPBSE Affiliation 9402, Admissions 2026-27, Class 10th 12th Board Results",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
