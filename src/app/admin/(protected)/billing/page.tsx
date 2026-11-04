import { getBills, getPatientList } from "@/lib/admin-data";
import BillingManager from "@/components/admin/BillingManager";

export const dynamic = "force-dynamic";

export default async function BillingPage() {
  const [bills, patients] = await Promise.all([getBills(), getPatientList()]);
  return <BillingManager bills={bills} patients={patients} />;
}
