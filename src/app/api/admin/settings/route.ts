import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  getNowSettings,
  getProductsSettings,
  saveNowSettings,
  saveProductsSettings,
} from "@/lib/settings";

const nowItemSchema = z.object({
  task: z.string().min(1).max(300),
  meta: z.string().min(1).max(80),
});

const nowSchema = z.object({
  updatedLabel: z.string().min(1).max(60),
  statusLabel: z.string().min(1).max(40),
  statusNow: z.string().min(1).max(80),
  building: z.array(nowItemSchema).max(12),
  consuming: z.array(nowItemSchema).max(12),
});

const productSchema = z.object({
  num: z.string().min(1).max(8),
  slug: z.string().min(1).max(80),
  name: z.string().min(1).max(80),
  desc: z.string().min(1).max(400),
  highlight: z.string().max(100).optional(),
  statusLabel: z.string().min(1).max(30),
  statusType: z.enum(["live", "beta"]),
});

const putSchema = z.object({
  now: nowSchema.optional(),
  products: z.array(productSchema).max(12).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [now, products] = await Promise.all([getNowSettings(), getProductsSettings()]);
  return NextResponse.json({ now, products });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = putSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid settings" }, { status: 400 });
    }

    if (parsed.data.now) await saveNowSettings(parsed.data.now);
    if (parsed.data.products) await saveProductsSettings(parsed.data.products);

    revalidatePath("/");
    revalidatePath("/now");
    revalidatePath("/products");
    revalidatePath("/genartml");
    revalidatePath("/extuter");
    revalidatePath("/evoluter");

    const [now, products] = await Promise.all([getNowSettings(), getProductsSettings()]);
    return NextResponse.json({ now, products });
  } catch {
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
