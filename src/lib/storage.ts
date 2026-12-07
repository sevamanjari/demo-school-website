import fs from "fs";
import path from "path";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

// Ensure upload root directory exists
if (!fs.existsSync(UPLOAD_ROOT)) {
  fs.mkdirSync(UPLOAD_ROOT, { recursive: true });
}

export interface SavedFile {
  fileName: string;
  fileUrl: string;
  fileSize: string;
  fileType: string;
}

export async function saveUploadedFile(file: File, folder: string = "general"): Promise<SavedFile> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const targetDir = path.join(UPLOAD_ROOT, folder);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Safe file naming
  const ext = path.extname(file.name).toLowerCase();
  const cleanBaseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
  const uniqueName = `${cleanBaseName}_${Date.now()}${ext}`;
  const filePath = path.join(targetDir, uniqueName);

  await fs.promises.writeFile(filePath, buffer);

  const sizeKb = (buffer.length / 1024).toFixed(1);
  const sizeMb = (buffer.length / (1024 * 1024)).toFixed(2);
  const formattedSize = buffer.length > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;

  return {
    fileName: file.name,
    fileUrl: `/uploads/${folder}/${uniqueName}`,
    fileSize: formattedSize,
    fileType: ext.replace(".", "") || "file",
  };
}

