import "server-only";
import { supabaseAdmin } from "@/lib/supabase";

export type NowItem = { task: string; meta: string };

export type NowSettings = {
  updatedLabel: string;
  statusLabel: string;
  statusNow: string;
  building: NowItem[];
  consuming: NowItem[];
};

export type ProductItem = {
  num: string;
  slug: string;
  name: string;
  desc: string;
  highlight?: string;
  statusLabel: string;
  statusType: "live" | "beta";
};

export const DEFAULT_NOW_SETTINGS: NowSettings = {
  updatedLabel: "Nov 2026",
  statusLabel: "Building",
  statusNow: "Diwali 2027 goal",
  building: [
    { task: "Be the company Ahmedabad thinks of for software & AI by *Diwali 2027*.", meta: "North Star" },
    { task: "Scaling *Genartml* with our nine-person team across voice AI and workflows.", meta: "Daily" },
    { task: "Improving *Extuter* (live 3 Oct) and *Evoluter* with real aspirant feedback.", meta: "Live" },
    { task: "Publishing honest notes on building AI products on the blog.", meta: "Alt days" },
  ],
  consuming: [
    { task: "Reading *Zero to One* by Peter Thiel", meta: "Re-read" },
    { task: "Watching *How to Start a Startup* (Sam Altman, Stanford CS183B)", meta: "One lecture / week" },
    { task: "Listening to *Acquired* (Ben Gilbert & David Rosenthal)", meta: "While walking" },
    { task: "Thinking about how distribution engines get built in India", meta: "Notebook" },
  ],
};

export const DEFAULT_PRODUCTS_SETTINGS: ProductItem[] = [
  {
    num: "01",
    slug: "genartml",
    name: "Genartml",
    desc: "AI automation company in Ahmedabad. We find what should be automated, build voice AI and workflows, deploy them, and train your team.",
    statusLabel: "Taking clients",
    statusType: "live",
  },
  {
    num: "02",
    slug: "extuter",
    name: "Extuter",
    desc: "AI study companion for JEE and NEET aspirants designed to make studying active and less boring.",
    highlight: "Live since 3 Oct 2026.",
    statusLabel: "Live",
    statusType: "live",
  },
  {
    num: "03",
    slug: "evoluter",
    name: "Evoluter",
    desc: "AI-powered UPSC preparation platform built around active study, evaluation, and steady daily progress.",
    statusLabel: "Live",
    statusType: "live",
  },
];

export async function getNowSettings(): Promise<NowSettings> {
  try {
    const { data, error } = await supabaseAdmin.from("settings").select("value").eq("key", "now").maybeSingle();
    if (error || !data?.value || typeof data.value !== "object") return DEFAULT_NOW_SETTINGS;
    return { ...DEFAULT_NOW_SETTINGS, ...(data.value as Partial<NowSettings>) };
  } catch {
    return DEFAULT_NOW_SETTINGS;
  }
}

export async function saveNowSettings(val: NowSettings): Promise<NowSettings> {
  const { error } = await supabaseAdmin
    .from("settings")
    .upsert({ key: "now", value: val, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw error;
  return val;
}

export async function getProductsSettings(): Promise<ProductItem[]> {
  try {
    const { data, error } = await supabaseAdmin.from("settings").select("value").eq("key", "products").maybeSingle();
    if (error || !data?.value || !Array.isArray(data.value)) return DEFAULT_PRODUCTS_SETTINGS;
    return data.value as ProductItem[];
  } catch {
    return DEFAULT_PRODUCTS_SETTINGS;
  }
}

export async function saveProductsSettings(val: ProductItem[]): Promise<ProductItem[]> {
  const { error } = await supabaseAdmin
    .from("settings")
    .upsert({ key: "products", value: val, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw error;
  return val;
}
