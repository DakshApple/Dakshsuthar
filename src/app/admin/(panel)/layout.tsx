import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { getAdminSession } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import "../admin.css";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const { count } = await supabaseAdmin
    .from("submissions")
    .select("*", { count: "exact", head: true })
    .eq("status", "new");

  return (
    <div className="adm-shell">
      <AdminSidebar email={session.email} unreadCount={Number(count ?? 0)} />
      <div className="adm-main">{children}</div>
    </div>
  );
}
