"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function AdmissionForm() {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    classApplied: "Class 11th Science (PCM/PCB)",
    phone: "",
    email: "",
    prevSchool: "",
    city: "Dewas",
    message: "",
    consent: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.consent) {
      setError("Please check the consent box to proceed.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit Indian mobile number (e.g., 9826011223).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Unable to submit enquiry. Please verify details.");
      }

      setSuccess(`Thank you, ${formData.parentName}! Your admission enquiry (Ref #${data.data?.id?.slice(0, 8).toUpperCase()}) has been submitted successfully to the school admissions office.`);
      setFormData({
        parentName: "",
        studentName: "",
        classApplied: "Class 11th Science (PCM/PCB)",
        phone: "",
        email: "",
        prevSchool: "",
        city: "Dewas",
        message: "",
        consent: false,
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your network and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
          Session 2026-27 Online Registration
        </span>
        <h3 className="text-xl sm:text-2xl font-bold font-heading text-slate-900 mt-2">
          Admission Enquiry Form
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Fill in the details below to initiate merit-based admission registration for Classes 6th to 12th.
        </p>
      </div>

      {success && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 animate-fade-in">
          <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">{success}</div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3 animate-fade-in">
          <AlertCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">{error}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Parent / Guardian Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Shri Dinesh Sharma"
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Student Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Aditya Sharma"
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Class Applying For *
            </label>
            <select
              value={formData.classApplied}
              onChange={(e) => setFormData({ ...formData, classApplied: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            >
              <option value="Class 6th Middle">Class 6th (Middle School)</option>
              <option value="Class 7th Middle">Class 7th (Middle School)</option>
              <option value="Class 8th Middle">Class 8th (Middle School)</option>
              <option value="Class 9th High School">Class 9th (MP Board High School)</option>
              <option value="Class 10th High School">Class 10th (MP Board High School)</option>
              <option value="Class 11th Science (PCM)">Class 11th Science (PCM - Math/Physics/Chem)</option>
              <option value="Class 11th Science (PCB)">Class 11th Science (PCB - Biology/Physics/Chem)</option>
              <option value="Class 11th Commerce">Class 11th Commerce (Accountancy/Business)</option>
              <option value="Class 11th Humanities / Arts">Class 11th Humanities / Arts</option>
              <option value="Class 11th Agriculture">Class 11th Agriculture</option>
              <option value="Class 12th Science">Class 12th Science Stream</option>
              <option value="Class 12th Commerce">Class 12th Commerce Stream</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mobile Number (Calling & WhatsApp) *
            </label>
            <input
              type="tel"
              required
              maxLength={10}
              placeholder="10-digit Mobile (e.g. 9826011223)"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address (Optional)
            </label>
            <input
              type="email"
              placeholder="e.g. parent@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Previous School Attended (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Govt Middle School No. 1, Sonkatch"
              value={formData.prevSchool}
              onChange={(e) => setFormData({ ...formData, prevSchool: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Questions / Message for School Admissions Committee
          </label>
          <textarea
            rows={3}
            placeholder="Mention marks obtained in previous standard or any specific queries..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
          ></textarea>
        </div>

        <div className="pt-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            <span className="text-[11px] text-slate-600 leading-tight">
              I certify that the information provided is correct and I consent to receive official admission schedules, merit lists, and entrance exam notifications from the school.
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-700 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 text-xs uppercase tracking-wider disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send size={15} />
              <span>Submit Admission Enquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

