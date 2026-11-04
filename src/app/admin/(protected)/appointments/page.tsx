import { getAdminAppointments } from "@/lib/admin-data";
import AppointmentsManager from "@/components/admin/AppointmentsManager";

export const dynamic = "force-dynamic";

export default async function AppointmentsPage() {
  const appointments = await getAdminAppointments();
  return <AppointmentsManager appointments={appointments} />;
}
