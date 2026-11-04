import { getQueue } from "@/lib/admin-data";
import QueueDisplay from "@/components/admin/QueueDisplay";

export const dynamic = "force-dynamic";

export default async function QueueDisplayPage() {
  const tokens = await getQueue();
  return <QueueDisplay tokens={tokens} />;
}