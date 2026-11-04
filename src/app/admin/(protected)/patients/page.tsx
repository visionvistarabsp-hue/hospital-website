import { getPatientList } from "@/lib/admin-data";
import PatientsManager from "@/components/admin/PatientsManager";

export const dynamic = "force-dynamic";

export default async function PatientsPage() {
  const patients = await getPatientList();
  return <PatientsManager patients={patients} />;
}
