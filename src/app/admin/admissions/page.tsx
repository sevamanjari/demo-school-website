"use client";

import React, { useState, useEffect } from "react";
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Edit2,
  ChevronRight,
  Loader2,
  AlertCircle
} from "lucide-react";

interface Enquiry {
  id: string;
  parentName: string;
  studentName: string;
  classApplied: string;
  phone: string;
  email: string | null;
  prevSchool: string | null;
  city: string | null;
  message: string | null;
  status: string;
  notes: string | null;
  createdAt: string;
}

export default function AdminAdmissionsPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [updateStatus, setUpdateStatus] = useState("");
  const [updateNotes, setUpdateNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const url = new URL("/api/admissions", window.location.origin);
      if (statusFilter !== "ALL") url.searchParams.set("status", statusFilter);
      if (searchTerm) url.searchParams.set("search", searchTerm);

      const res = await fetch(url.toString());
      const data = await res.json();
      if (res.ok) {
        setEnquiries(data.enquiries || []);
      }
    } catch (err) {
      console.error("Failed to load enquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchEnquiries();
  };

  const handleUpdate = async () => {
    if (!selectedEnquiry) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedEnquiry.id,
          status: updateStatus,
          notes: updateNotes,
        }),
      });

      if (res.ok) {
        setSelectedEnquiry(null);
        fetchEnquiries();
      }
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "NEW":
        return "bg-amber-100 text-amber-900 border-amber-200";
      case "CONTACTED":
        return "bg-blue-100 text-blue-900 border-blue-200";
      case "FOLLOW_UP":
        return "bg-purple-100 text-purple-900 border-purple-200";
      case "CONVERTED":
        return "bg-emerald-100 text-emerald-900 border-emerald-200";
      case "CLOSED":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900">
            Admission Enquiry Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review, track, and update prospective student admission leads
          </p>
        </div>

        <button
          onClick={fetchEnquiries}
          className="text-xs font-semibold text-blue-700 hover:text-blue-900 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs"
        >
          Refresh Data
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <form onSubmit={handleSearch} className="flex-1 w-full flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by student, parent, phone or class..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <Search size={14} className="text-slate-400 absolute left-2.5 top-2.5" />
          </div>
          <button
            type="submit"
            className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-4 py-2 rounded-lg text-xs"
          >
            Search
          </button>
        </form>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {["ALL", "NEW", "CONTACTED", "FOLLOW_UP", "CONVERTED", "CLOSED"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition shrink-0 ${
                statusFilter === s
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
            <Loader2 size={16} className="animate-spin text-blue-700" />
            <span>Loading enquiries...</span>
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-500">
            No admission enquiries match the selected filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <th className="py-3 px-4">Student & Parent</th>
                  <th className="py-3 px-4">Class Applying For</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Notes</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3 px-4">
                      <div className="font-bold text-slate-900">{enq.studentName}</div>
                      <div className="text-[11px] text-slate-500">Parent: {enq.parentName}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-800">{enq.classApplied}</span>
                      {enq.prevSchool && (
                        <div className="text-[11px] text-slate-400 truncate max-w-[180px]">
                          Prev: {enq.prevSchool}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <a href={`tel:${enq.phone}`} className="font-semibold text-blue-700 hover:underline block">
                        {enq.phone}
                      </a>
                      {enq.email && (
                        <span className="text-[11px] text-slate-400 block truncate max-w-[150px]">
                          {enq.email}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-slate-500">
                      {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="py-3 px-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(enq.status)}`}>
                        {enq.status}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-500 text-[11px] max-w-[200px] truncate">
                      {enq.notes || enq.message || "-"}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedEnquiry(enq);
                          setUpdateStatus(enq.status);
                          setUpdateNotes(enq.notes || "");
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 px-2.5 py-1 rounded-md transition"
                      >
                        <Edit2 size={12} />
                        <span>Update</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Status Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-lg w-full p-6 animate-fade-in space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-heading font-bold text-slate-900 text-base">
                Update Admission Status: {selectedEnquiry.studentName}
              </h3>
              <p className="text-xs text-slate-500">Parent: {selectedEnquiry.parentName} | Phone: {selectedEnquiry.phone}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Workflow Status
              </label>
              <select
                value={updateStatus}
                onChange={(e) => setUpdateStatus(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
              >
                <option value="NEW">NEW - Pending Initial Contact</option>
                <option value="CONTACTED">CONTACTED - Information Shared</option>
                <option value="FOLLOW_UP">FOLLOW_UP - Document Verification Pending</option>
                <option value="CONVERTED">CONVERTED - Fee Paid & Enrolled</option>
                <option value="CLOSED">CLOSED - Dropped / Not Interested</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Internal Administrative Remarks / Notes
              </label>
              <textarea
                rows={3}
                value={updateNotes}
                onChange={(e) => setUpdateNotes(e.target.value)}
                placeholder="e.g. Verified 10th marksheet (88.4%). Admission slip generated."
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300"
              ></textarea>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleUpdate}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

