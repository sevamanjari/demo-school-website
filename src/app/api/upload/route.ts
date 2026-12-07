import { NextRequest, NextResponse } from "next/server";
import { getCurrentSessionUser } from "@/lib/auth";
import { saveUploadedFile } from "@/lib/storage";

export async function POST(req: NextRequest) {
  const session = await getCurrentSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "documents";

    if (!file) {
      return NextResponse.json({ error: "No file was provided in the request" }, { status: 400 });
    }

    // Validate size (max 20MB for PDF certificates)
    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "File exceeds maximum permitted size of 20MB" }, { status: 400 });
    }

    const saved = await saveUploadedFile(file, folder);

    return NextResponse.json({
      success: true,
      file: saved,
    });
  } catch (error: any) {
    console.error("File upload error:", error);
    return NextResponse.json({ error: error.message || "Failed to upload file" }, { status: 500 });
  }
}

