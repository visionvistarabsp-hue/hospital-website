import { getVisits, getPatientList, getAllDoctors } from "@/lib/admin-data";
import OPDManager from "@/components/admin/OPDManager";

export const dynamic = "force-dynamic";

export default async function OPDPage() {
  const [visits, patients, doctors] = await Promise.all([
    getVisits(200),
    getPatientList(),
    getAllDoctors(),
  ]);
  return <OPDManager visits={visits} patients={patients} doctors={doctors} />;
}
