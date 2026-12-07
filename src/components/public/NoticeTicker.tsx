"use client";

import React from "react";
import Link from "next/link";
import { Bell, ChevronRight, FileText } from "lucide-react";

interface NoticeItem {
  id: string;
  title: string;
  category: string;
  publishDate: string;
}

interface NoticeTickerProps {
  notices?: NoticeItem[];
}

export default function NoticeTicker({ notices = [] }: NoticeTickerProps) {
  if (!notices || notices.length === 0) return null;

  return (
    <div className="bg-amber-500 text-slate-950 text-xs py-2 px-4 shadow-sm border-b border-amber-600">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider bg-slate-950 text-amber-400 px-2.5 py-1 rounded shrink-0 text-[11px] shadow-xs">
          <Bell size={13} className="animate-bounce" />
          <span>Latest Announcements</span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-none whitespace-nowrap py-0.5">
            {notices.map((n) => (
              <Link
                key={n.id}
                href="/notices"
                className="hover:underline flex items-center gap-1.5 font-semibold text-slate-900"
              >
                <FileText size={12} className="opacity-70" />
                <span>{n.title}</span>
                <span className="text-[10px] bg-amber-600/30 text-slate-900 font-bold px-1.5 py-0.2 rounded ml-1">
                  NEW
                </span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/notices"
          className="hidden sm:flex items-center gap-1 font-bold text-slate-950 hover:text-white transition shrink-0 ml-2"
        >
          <span>View All</span>
          <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
}

