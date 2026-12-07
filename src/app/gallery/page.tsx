import React from "react";
import prisma from "@/lib/prisma";
import { resolveCurrentSchool } from "@/lib/tenant";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { Image as ImageIcon, Calendar } from "lucide-react";

export const revalidate = 60;

export default async function GalleryPage() {
  const school = await resolveCurrentSchool();

  const albums = await prisma.galleryAlbum.findMany({
    where: { schoolId: school?.id, isPublished: true },
    include: { images: { orderBy: { order: "asc" } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Navbar
        schoolName={school?.name}
        affiliationNumber={school?.affiliationNumber}
        phone={school?.phonePrimary}
        email={school?.email}
      />

      <main className="flex-1 bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 sm:p-12 mb-10 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
              Photo Showcase & Moments
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-3">
              Campus Photo Gallery
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Capturing vibrant academic functions, annual festivals, sports tournaments, and student life.
            </p>
          </div>

          <div className="space-y-12">
            {albums.map((album) => (
              <div key={album.id} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                <div className="border-b border-slate-200 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded">
                      {album.category}
                    </span>
                    <h2 className="text-xl font-bold font-heading text-slate-900 mt-2">
                      {album.title}
                    </h2>
                    {album.description && (
                      <p className="text-xs text-slate-600 mt-1">{album.description}</p>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 font-medium">Session: {album.academicYear}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {album.images.map((img) => (
                    <div
                      key={img.id}
                      className="rounded-xl overflow-hidden border border-slate-200 group bg-slate-50 shadow-2xs hover:shadow-md transition"
                    >
                      <div className="h-56 overflow-hidden">
                        <img
                          src={img.imageUrl}
                          alt={img.title || album.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      {(img.title || img.caption) && (
                        <div className="p-3">
                          {img.title && <h4 className="font-bold text-slate-900 text-xs">{img.title}</h4>}
                          {img.caption && <p className="text-[11px] text-slate-600 mt-0.5">{img.caption}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer
        schoolName={school?.name}
        address={school?.address}
        phone={school?.phonePrimary}
        email={school?.email}
        affiliationNumber={school?.affiliationNumber}
        code={school?.code}
        diseCode={school?.diseCode || ""}
      />
    </>
  );
}

