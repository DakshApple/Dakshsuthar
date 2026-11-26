import { InboxManager, type InboxItem } from "@/components/admin/InboxManager";
import { mapSubmissionRow, supabaseAdmin, type RawSubmissionRow } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminInboxPage() {
  const { data } = await supabaseAdmin
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(200);

  const initial: InboxItem[] = ((data as RawSubmissionRow[] | null) ?? []).map((row) => {
    const s = mapSubmissionRow(row);
    return {
      id: s.id,
      type: s.type,
      name: s.name,
      email: s.email,
      subject: s.subject,
      message: s.message,
      status: s.status,
      createdAt: s.createdAt.toISOString(),
    };
  });

  return <InboxManager initial={initial} />;
}
