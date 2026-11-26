import { readFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
};

const UPLOAD_ROOT = resolve(process.cwd(), "data", "uploads");

export async function GET(_req: Request, context: { params: Promise<{ path: string[] }> }) {
  const { path: segments } = await context.params;
  if (!segments?.length) return new Response("Not found", { status: 404 });

  const target = resolve(join(UPLOAD_ROOT, ...segments));
  if (!target.startsWith(UPLOAD_ROOT + "/")) {
    return new Response("Forbidden", { status: 403 });
  }

  const ext = extname(target).toLowerCase();
  const contentType = MIME[ext];
  if (!contentType) return new Response("Not found", { status: 404 });

  try {
    const data = await readFile(target);
    return new Response(data, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
