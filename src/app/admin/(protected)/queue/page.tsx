import { getQueue, getTodayAppointments, getPatientList, getAllDoctors } from "@/lib/admin-data";
import QueueManager from "@/components/admin/QueueManager";

export const dynamic = "force-dynamic";

export default async function QueuePage() {
  const [tokens, appointments, patients, doctors] = await Promise.all([
    getQueue(),
    getTodayAppointments(),
    getPatientList(),
    getAllDoctors(),
  ]);
  return (
    <QueueManager
      tokens={tokens}
      appointments={appointments}
      patients={patients}
      doctors={doctors}
    />
  );
}