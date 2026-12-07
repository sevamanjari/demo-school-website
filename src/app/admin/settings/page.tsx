"use client";

import React, { useState, useEffect } from "react";
import { Settings, Save, CheckCircle2, Building2, Loader2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    name: "Govt Excellence Higher Secondary School, Dewas",
    code: "23140501",
    diseCode: "23220501234",
    affiliationNumber: "MPBSE-SCH-9402",
    principalName: "Dr. Rameshwar Sharma",
    principalMessage: "",
    address: "Mandi Road, Near Civil Lines, Dewas, Madhya Pradesh",
    phonePrimary: "+91 7272 254890",
    phoneSecondary: "+91 94250 12345",
    email: "principal.excellence.dewas@mp.gov.in",
    primaryColor: "#1e3a8a",
    accentColor: "#d97706",
    heroTitle: "Inspiring Academic Excellence Under MP Board (MPBSE)",
    heroSubtitle: "Premier higher secondary education in Madhya Pradesh with modern smart classrooms, Atal Tinkering Lab, and dedicated faculty.",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.school) {
          setForm((prev) => ({ ...prev, ...data.school }));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
        <Loader2 size={16} className="animate-spin text-blue-700" />
        <span>Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900">
          School Branding & Profile Settings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Update institution details, affiliation codes, contact lines, and public website theme colors
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 animate-fade-in">
          <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          <span>School settings and branding updated successfully! Changes are live across the public portal.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="font-heading font-bold text-slate-900 text-base mb-1">
            General School Particulars
          </h2>
          <p className="text-xs text-slate-500">Official name and MP Board affiliation identification</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official School Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              MPBSE School Code
            </label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              MP Board Affiliation Number
            </label>
            <input
              type="text"
              required
              value={form.affiliationNumber}
              onChange={(e) => setForm({ ...form, affiliationNumber: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              U-DISE+ Code
            </label>
            <input
              type="text"
              value={form.diseCode || ""}
              onChange={(e) => setForm({ ...form, diseCode: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Principal In-Charge Name
            </label>
            <input
              type="text"
              value={form.principalName}
              onChange={(e) => setForm({ ...form, principalName: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="border-b border-slate-100 pb-4 pt-2">
          <h2 className="font-heading font-bold text-slate-900 text-base mb-1">
            Communication & Location Details
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Postal Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Primary Phone Helpline
            </label>
            <input
              type="text"
              value={form.phonePrimary}
              onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>
        </div>

        <div className="border-b border-slate-100 pb-4 pt-2">
          <h2 className="font-heading font-bold text-slate-900 text-base mb-1">
            Homepage Hero Banners & Theme
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={3}
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
            ></textarea>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-xs transition"
          >
            <Save size={14} />
            <span>{saving ? "Saving Changes..." : "Save Settings"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

