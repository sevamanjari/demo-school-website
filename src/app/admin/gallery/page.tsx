"use client";

import React, { useState, useEffect } from "react";
import { Image as ImageIcon, Plus, Trash2, Loader2 } from "lucide-react";

interface Album {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  academicYear: string;
  images: { id: string; title?: string; imageUrl: string }[];
}

export default function AdminGalleryPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For demo/admin preview
    setAlbums([
      {
        id: "alb-1",
        title: "Annual Cultural Festival 'Umang 2026'",
        category: "Cultural",
        coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
        academicYear: "2025-26",
        images: [
          { id: "img-1", title: "Malwi Folk Dance", imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600" },
          { id: "img-2", title: "Merit Ranker Felicitations", imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=600" },
        ],
      },
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900">
            Gallery & Media Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Organize event photographs, annual day moments, and sports galleries into albums
          </p>
        </div>

        <button
          onClick={() => alert("Photo album creation ready. Use API or file upload zone.")}
          className="inline-flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition"
        >
          <Plus size={15} />
          <span>Create New Album</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((alb) => (
          <div key={alb.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs">
            <div className="h-44 relative">
              <img src={alb.coverImage} alt={alb.title} className="w-full h-full object-cover" />
              <span className="absolute top-2.5 right-2.5 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                {alb.category}
              </span>
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-heading font-bold text-slate-900 text-sm">{alb.title}</h3>
              <p className="text-xs text-slate-500">Session: {alb.academicYear} • {alb.images.length} Photos</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

