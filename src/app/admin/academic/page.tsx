"use client";

import React, { useState } from "react";
import { BookOpen, Calendar, Award, CheckCircle } from "lucide-react";

export default function AdminAcademicPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900">
          Academic Management
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage academic sessions, class sections, subjects, examination schedules, and results
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <Calendar size={18} className="text-blue-700" />
            <h3 className="font-heading font-bold text-slate-900 text-sm">
              Current Academic Session: 2026-2027
            </h3>
          </div>
          <p className="text-xs text-slate-600">
            Commenced: <strong>01 April 2026</strong> | Closes: <strong>31 March 2027</strong>
          </p>
          <div className="bg-slate-50 p-3 rounded-lg text-xs space-y-1 text-slate-700">
            <div>• Quarterly Exams: September 2026 (Completed)</div>
            <div>• Half-Yearly Assessments: December 2026</div>
            <div>• MPBSE Annual Board Exams: February-March 2027</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <BookOpen size={18} className="text-emerald-700" />
            <h3 className="font-heading font-bold text-slate-900 text-sm">
              Enrolled Class Streams
            </h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2 bg-slate-50 rounded">
              <span className="font-semibold text-slate-800">Class 12th Science (PCM/PCB)</span>
              <span className="text-slate-500">2 Sections (90 Seats)</span>
            </div>
            <div className="flex justify-between p-2 bg-slate-50 rounded">
              <span className="font-semibold text-slate-800">Class 12th Commerce</span>
              <span className="text-slate-500">1 Section (45 Seats)</span>
            </div>
            <div className="flex justify-between p-2 bg-slate-50 rounded">
              <span className="font-semibold text-slate-800">Class 10th High School</span>
              <span className="text-slate-500">3 Sections (135 Seats)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

