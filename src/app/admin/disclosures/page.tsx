"use client";

import React, { useState, useEffect } from "react";
import {
  FileCheck2,
  Download,
  Plus,
  Edit2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ExternalLink
} from "lucide-react";

interface Document {
  id: string;
  documentName: string;
  fileUrl: string;
  docType: string;
  issuedBy?: string;
  validUntil?: string;
}

interface RecordItem {
  id: string;
  sectionCode: string;
  sectionTitle: string;
  contentJson: string;
  notes?: string;
  status: string;
  lastUpdated: string;
  documents: Document[];
}

interface Category {
  id: string;
  title: string;
  records: RecordItem[];
}

export default function AdminDisclosuresPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRecord, setEditingRecord] = useState<RecordItem | null>(null);
  const [editJson, setEditJson] = useState("");
  const [editStatus, setEditStatus] = useState("PUBLISHED");
  const [saving, setSaving] = useState(false);

  // New Document Attachment Modal
  const [attachModalRecord, setAttachModalRecord] = useState<RecordItem | null>(null);
  const [docName, setDocName] = useState("");
  const [docUrl, setDocUrl] = useState("");
  const [issuedBy, setIssuedBy] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [attaching, setAttaching] = useState(false);

  const fetchDisclosures = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/disclosures");
      const data = await res.json();
      if (res.ok) setCategories(data.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisclosures();
  }, []);

  const handleSaveRecord = async () => {
    if (!editingRecord) return;
    setSaving(true);
    try {
      const res = await fetch("/api/disclosures", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recordId: editingRecord.id,
          contentJson: editJson,
          status: editStatus,
        }),
      });

      if (res.ok) {
        setEditingRecord(null);
        fetchDisclosures();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleAttachDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!attachModalRecord) return;
    setAttaching(true);
    try {
      const res = await fetch("/api/disclosures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recordId: attachModalRecord.id,
          documentName: docName,
          fileUrl: docUrl,
          issuedBy,
          validUntil: validUntil || null,
        }),
      });

      if (res.ok) {
        setAttachModalRecord(null);
        setDocName("");
        setDocUrl("");
        setIssuedBy("");
        setValidUntil("");
        fetchDisclosures();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAttaching(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900">
            MP Board Mandatory Public Disclosure Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Maintain statutory records, certificates, and compliance declarations in accordance with MPBSE norms
          </p>
        </div>

        <button
          onClick={fetchDisclosures}
          className="text-xs font-semibold text-blue-700 bg-white border border-slate-200 px-3.5 py-1.5 rounded-lg shadow-2xs"
        >
          Refresh Portal
        </button>
      </div>

      {loading ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <Loader2 size={16} className="animate-spin text-blue-700" />
          <span>Loading MP Board disclosure records...</span>
        </div>
      ) : (
        <div className="space-y-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
            >
              <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between">
                <h2 className="font-heading font-bold text-sm sm:text-base">
                  {cat.title}
                </h2>
                <span className="text-xs bg-slate-800 text-amber-400 font-semibold px-2.5 py-0.5 rounded">
                  {cat.records.length} Section{cat.records.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="p-6 space-y-6">
                {cat.records.map((rec) => {
                  let parsedJson: Record<string, string> = {};
                  try {
                    parsedJson = JSON.parse(rec.contentJson);
                  } catch {
                    parsedJson = { Details: rec.contentJson };
                  }

                  return (
                    <div
                      key={rec.id}
                      className="p-5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="bg-blue-700 text-white font-mono text-xs font-bold px-2 py-0.5 rounded">
                            {rec.sectionCode}
                          </span>
                          <h3 className="font-bold text-slate-900 text-sm">{rec.sectionTitle}</h3>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              rec.status === "PUBLISHED"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {rec.status}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setEditingRecord(rec);
                              setEditJson(JSON.stringify(parsedJson, null, 2));
                              setEditStatus(rec.status);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:bg-blue-100/60 bg-blue-50 px-2.5 py-1 rounded transition"
                          >
                            <Edit2 size={12} />
                            <span>Edit Particulars</span>
                          </button>

                          <button
                            onClick={() => setAttachModalRecord(rec)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100/60 bg-emerald-50 px-2.5 py-1 rounded transition"
                          >
                            <Plus size={12} />
                            <span>Attach Document</span>
                          </button>
                        </div>
                      </div>

                      {/* Particulars preview */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {Object.entries(parsedJson).map(([k, v], idx) => (
                          <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200">
                            <span className="font-semibold text-slate-500 block text-[11px]">{k}</span>
                            <span className="font-medium text-slate-800">{v}</span>
                          </div>
                        ))}
                      </div>

                      {/* Documents */}
                      {rec.documents && rec.documents.length > 0 && (
                        <div className="pt-2">
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                            Attached Verified PDF Certificates:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {rec.documents.map((doc) => (
                              <div
                                key={doc.id}
                                className="flex items-center justify-between p-3 rounded-lg bg-white border border-slate-200 text-xs"
                              >
                                <div className="truncate pr-2">
                                  <span className="font-semibold text-slate-900 block truncate">
                                    {doc.documentName}
                                  </span>
                                  {doc.issuedBy && (
                                    <span className="text-[10px] text-slate-400 block truncate">
                                      {doc.issuedBy}
                                    </span>
                                  )}
                                </div>
                                <a
                                  href={doc.fileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-700 hover:underline shrink-0 text-xs font-bold"
                                >
                                  View PDF
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Particulars Modal */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-xl w-full p-6 animate-fade-in space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-slate-900 text-base">
                Edit {editingRecord.sectionTitle} ({editingRecord.sectionCode})
              </h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Publication Status
              </label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
              >
                <option value="PUBLISHED">PUBLISHED (Visible to Public)</option>
                <option value="DRAFT">DRAFT (Hidden until approved)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                JSON Data Structure (Key-Value pairs)
              </label>
              <textarea
                rows={10}
                value={editJson}
                onChange={(e) => setEditJson(e.target.value)}
                className="w-full text-xs font-mono p-3 rounded-lg border border-slate-300"
              ></textarea>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingRecord(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleSaveRecord}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white"
              >
                {saving ? "Saving..." : "Save Particulars"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Attach Document Modal */}
      {attachModalRecord && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-6 animate-fade-in space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-slate-900 text-base">
                Attach Verified Document to {attachModalRecord.sectionCode}
              </h3>
            </div>

            <form onSubmit={handleAttachDocument} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fire_Safety_NOC_Certificate_2026.pdf"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  File URL or Path *
                </label>
                <input
                  type="text"
                  required
                  placeholder="/uploads/disclosures/Fire_Safety_Certificate.pdf"
                  value={docUrl}
                  onChange={(e) => setDocUrl(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Issuing Authority / Agency
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chief Fire Officer / Municipal Corporation"
                  value={issuedBy}
                  onChange={(e) => setIssuedBy(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Validity Expiry Date (Optional)
                </label>
                <input
                  type="date"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setAttachModalRecord(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={attaching}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-800 text-white"
                >
                  {attaching ? "Attaching..." : "Attach Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

