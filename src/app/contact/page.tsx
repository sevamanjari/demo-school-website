"use client";

import React, { useState } from "react";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Contact School Administration
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Have queries regarding admissions, board examinations, transfer certificates, or school visits? Reach out to our helpdesk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-lg font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
                  School Helpdesk & Location
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <strong className="block text-slate-900">Official Postal Address</strong>
                      <span className="text-xs text-slate-600">
                        Mandi Road, Near Civil Lines, Dewas, Madhya Pradesh - 455001
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <strong className="block text-slate-900">Telephone Lines</strong>
                      <span className="text-xs text-slate-600 block">+91 7272 254890 (Office Desk)</span>
                      <span className="text-xs text-slate-600 block">+91 94250 12345 (Principal Desk)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <strong className="block text-slate-900">Email Correspondence</strong>
                      <span className="text-xs text-slate-600 block">principal.excellence.dewas@mp.gov.in</span>
                      <span className="text-xs text-slate-600 block">admissions.dewas@mpboard.school</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                      <Clock size={18} />
                    </div>
                    <div>
                      <strong className="block text-slate-900">Public Visiting Hours</strong>
                      <span className="text-xs text-slate-600 block">
                        Monday to Saturday: 8:30 AM to 3:30 PM
                      </span>
                      <span className="text-[11px] text-slate-400 block">
                        (Principal meeting hours: 11:30 AM - 1:30 PM)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Interactive Map */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64">
                <iframe
                  title="School Location Map"
                  src="https://maps.google.com/maps?q=Dewas+Madhya+Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            {/* Right: Message Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">
                  Send an Inquiry / Message
                </h3>
                <p className="text-xs text-slate-500 mb-6">
                  Fill in the form and our administrative staff will respond to your registered email or phone within 24 working hours.
                </p>

                {submitted && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center gap-3 text-xs animate-fade-in">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <span>Your message has been sent successfully to the school administration. We will get back to you shortly!</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Shri Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Subject / Query Category *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option value="">Select Category</option>
                        <option value="Admission Enquiry">Admission Enquiry</option>
                        <option value="Transfer Certificate (TC)">Transfer Certificate (TC) Request</option>
                        <option value="Board Examination Query">Board Examination Query</option>
                        <option value="Fee Receipt & Concession">Fee Receipt & Concession</option>
                        <option value="General Administration">General Administration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Message Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Please enter your detailed query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 px-6 rounded-lg shadow-sm transition flex items-center justify-center gap-2 text-xs"
                  >
                    <Send size={14} />
                    <span>Send Message to School</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

