"use client";

import React, { useState, useEffect } from "react";
import { Bell, Plus, Trash2, Pin, Calendar, Loader2, FileText, CheckCircle2 } from "lucide-react";

interface Notice {
  id: string;
  title: string;
  category: string;
  content: string;
  isPinned: boolean;
  isPublished: boolean;
  publishDate: string;
  attachments?: { id: string; fileName: string; fileUrl: string; fileSize?: string }[];
}

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "General",
    content: "",
    isPinned: false,
    isPublished: true,
    attachmentName: "",
    attachmentUrl: "",
    attachmentSize: "",
  });

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/notices");
      const data = await res.json();
      if (res.ok) setNotices(data.notices || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setIsModalOpen(false);
        setForm({
          title: "",
          category: "General",
          content: "",
          isPinned: false,
          isPublished: true,
          attachmentName: "",
          attachmentUrl: "",
          attachmentSize: "",
        });
        fetchNotices();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this notice?")) return;
    try {
      const res = await fetch(`/api/notices?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchNotices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900">
            Notice & Circular Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Publish board orders, circulars, and announcements with downloadable attachments
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={15} />
          <span>Publish New Notice</span>
        </button>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
            <Loader2 size={16} className="animate-spin text-blue-700" />
            <span>Loading notices...</span>
          </div>
        ) : notices.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
            No notices published yet.
          </div>
        ) : (
          notices.map((n) => (
            <div
              key={n.id}
              className="bg-white rounded-xl p-5 border border-slate-200 shadow-2xs hover:shadow-xs transition flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  {n.isPinned && (
                    <span className="inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                      <Pin size={10} /> Pinned
                    </span>
                  )}
                  <span className="bg-blue-100 text-blue-900 font-bold px-2 py-0.5 rounded text-[11px]">
                    {n.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(n.publishDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading">
                  {n.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{n.content}</p>

                {n.attachments && n.attachments.length > 0 && (
                  <div className="pt-2 flex items-center gap-2 text-xs text-slate-600">
                    <FileText size={14} className="text-rose-600" />
                    <span>{n.attachments[0].fileName}</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleDelete(n.id)}
                className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition shrink-0"
                title="Delete Notice"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Create Notice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-6 animate-fade-in space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-slate-900 text-base">
                Publish Notice / Official Circular
              </h3>
            </div>

            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notice Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MP Board Annual Practical Examination Schedule 2026"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Examination">Examination</option>
                  <option value="Academic">Academic</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Holiday">Holiday & Vacation</option>
                  <option value="General">General Administration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notice Body Details *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Detailed circular text or announcement..."
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                ></textarea>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.isPinned}
                    onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
                    className="rounded text-blue-600 h-4 w-4"
                  />
                  <span>Pin Notice to Top</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white"
                >
                  {saving ? "Publishing..." : "Publish Notice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

