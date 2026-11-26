import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { getNowSettings, getProductsSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [now, products] = await Promise.all([getNowSettings(), getProductsSettings()]);
  return <SettingsEditor initialNow={now} initialProducts={products} />;
}
