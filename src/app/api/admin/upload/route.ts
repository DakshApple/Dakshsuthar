import { mkdir, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { slugify } from "@/lib/content";
import { supabaseAdmin } from "@/lib/supabase";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};
const MAX_BYTES = 5 * 1024 * 1024;

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }
    if (!ALLOWED_TYPES[file.type]) {
      return NextResponse.json({ error: "Unsupported image format. Use JPG, PNG, WebP, GIF, or AVIF." }, { status: 400 });
    }
    if (file.size === 0) {
      return NextResponse.json({ error: "Uploaded file is empty." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File exceeds 5MB limit." }, { status: 400 });
    }

    const now = new Date();
    const yyyy = String(now.getUTCFullYear());
    const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
    const rawExt = extname(file.name || "").toLowerCase();
    const ext = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"].includes(rawExt) ? rawExt : ALLOWED_TYPES[file.type];
    const baseName = slugify((file.name || "image").replace(/\.[^.]+$/, "")) || "image";
    const filename = `${Date.now()}-${baseName.slice(0, 60)}${ext}`;
    const objectPath = `journal/${yyyy}/${mm}/${filename}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) {
      const { error } = await supabaseAdmin.storage.from("media").upload(objectPath, bytes, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });
      if (error) {
        console.error("Supabase storage error:", error);
        return NextResponse.json({ error: `Supabase storage upload failed: ${error.message}` }, { status: 500 });
      }
      const { data: pub } = supabaseAdmin.storage.from("media").getPublicUrl(objectPath);
      return NextResponse.json({ url: pub.publicUrl, path: objectPath });
    }

    const uploadDir = join(process.cwd(), "data", "uploads", yyyy, mm);
    await mkdir(uploadDir, { recursive: true });
    await writeFile(join(uploadDir, filename), bytes);

    return NextResponse.json({ url: `/uploads/${yyyy}/${mm}/${filename}`, path: `${yyyy}/${mm}/${filename}` });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
