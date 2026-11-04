import { getPatientList, getAllDoctors } from "@/lib/admin-data";
import PrescriptionGenerator from "@/components/admin/PrescriptionGenerator";

export const dynamic = "force-dynamic";

export default async function PrescriptionsPage() {
  const [patients, doctors] = await Promise.all([getPatientList(), getAllDoctors()]);
  return <PrescriptionGenerator patients={patients} doctors={doctors} />;
}
