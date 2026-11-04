import { prisma } from "@/lib/db";
import { startOfDay, startOfNextDay, buildDayBuckets } from "@/lib/dates";

export type RecentAppointment = Awaited<
  ReturnType<typeof getRecentAppointmentsRaw>
>[number];
export type AdminAppointment = Awaited<
  ReturnType<typeof getAdminAppointmentsRaw>
>[number];
export type PatientRow = Awaited<ReturnType<typeof getPatientListRaw>>[number];
export type BillRow = Awaited<ReturnType<typeof getBillsRaw>>[number];
export type VisitRow = Awaited<ReturnType<typeof getVisitsRaw>>[number];
export type QueueToken = Awaited<ReturnType<typeof getQueueRaw>>[number];
export type TodayAppointment = Awaited<
  ReturnType<typeof getTodayAppointmentsRaw>
>[number];

async function getRecentAppointmentsRaw(limit = 6) {
  return prisma.appointment.findMany({
    take: limit,
    orderBy: { createdAt: "desc" },
    include: {
      patient: { select: { name: true, phone: true } },
      doctor: { select: { name: true, specialty: true } },
    },
  });
}

async function getAdminAppointmentsRaw() {
  return prisma.appointment.findMany({
    orderBy: { date: "desc" },
    include: {
      patient: { select: { name: true, phone: true, age: true, gender: true } },
      doctor: { select: { name: true, specialty: true } },
    },
  });
}

async function getPatientListRaw() {
  return prisma.patient.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { appointments: true, visits: true } } },
  });
}

async function getBillsRaw() {
  return prisma.bill.findMany({
    orderBy: { createdAt: "desc" },
    include: { patient: { select: { name: true, phone: true } } },
    take: 100,
  });
}

async function getVisitsRaw(limit = 100) {
  return prisma.visit.findMany({
    take: limit,
    orderBy: { date: "desc" },
    include: {
      patient: { select: { name: true, phone: true, age: true } },
    },
  });
}

async function getQueueRaw() {
  const now = new Date();
  return prisma.oPDToken.findMany({
    where: { date: { gte: startOfDay(now), lt: startOfNextDay(now) } },
    orderBy: [{ doctorId: "asc" }, { number: "asc" }],
    include: {
      patient: { select: { name: true, phone: true, age: true, gender: true } },
      doctor: { select: { name: true, specialty: true } },
      visit: { select: { id: true } },
    },
  });
}

async function getTodayAppointmentsRaw() {
  const now = new Date();
  return prisma.appointment.findMany({
    where: { date: { gte: startOfDay(now), lt: startOfNextDay(now) } },
    orderBy: { time: "asc" },
    include: {
      patient: { select: { name: true, phone: true, gender: true } },
      doctor: { select: { name: true, specialty: true } },
    },
  });
}

export async function getDashboardStats() {
  try {
    const [patients, appointments, bills, visits, doctors] = await Promise.all([
      prisma.patient.count(),
      prisma.appointment.count(),
      prisma.bill.aggregate({ _sum: { total: true }, _count: true }),
      prisma.visit.count(),
      prisma.doctor.count(),
    ]);

    const pendingAppointments = await prisma.appointment.count({ where: { status: "pending" } });
    const today = new Date();
    const todayAppointments = await prisma.appointment.count({
      where: { date: { gte: startOfDay(today), lt: startOfNextDay(today) } },
    });

    return {
      connected: true,
      patients,
      appointments,
      revenue: bills._sum.total ?? 0,
      billsCount: bills._count,
      visits,
      doctors,
      pendingAppointments,
      todayAppointments,
    };
  } catch {
    return {
      connected: false,
      patients: 0,
      appointments: 0,
      revenue: 0,
      billsCount: 0,
      visits: 0,
      doctors: 0,
      pendingAppointments: 0,
      todayAppointments: 0,
    };
  }
}

export async function getAppointmentsByDay(days = 7) {
  try {
    const start = startOfDay(new Date());
    start.setDate(start.getDate() - (days - 1));

    const appts = await prisma.appointment.findMany({
      where: { date: { gte: start } },
      select: { date: true },
    });

    return buildDayBuckets(
      appts.map((a) => a.date),
      days
    ).map(({ date, appointments }) => ({
      date: date.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
      }),
      appointments,
    }));
  } catch {
    return [{ date: "N/A", appointments: 0 }];
  }
}

export async function getRecentAppointments(limit = 6): Promise<RecentAppointment[]> {
  try {
    return await getRecentAppointmentsRaw(limit);
  } catch {
    return [];
  }
}

export async function getPatientList(): Promise<PatientRow[]> {
  try {
    return await getPatientListRaw();
  } catch {
    return [];
  }
}

export async function getAdminAppointments(): Promise<AdminAppointment[]> {
  try {
    return await getAdminAppointmentsRaw();
  } catch {
    return [];
  }
}

export async function getBills(): Promise<BillRow[]> {
  try {
    return await getBillsRaw();
  } catch {
    return [];
  }
}

export async function getVisits(limit = 100): Promise<VisitRow[]> {
  try {
    return await getVisitsRaw(limit);
  } catch {
    return [];
  }
}

export async function getQueue(): Promise<QueueToken[]> {
  try {
    return await getQueueRaw();
  } catch {
    return [];
  }
}

export async function getTodayAppointments(): Promise<TodayAppointment[]> {
  try {
    return await getTodayAppointmentsRaw();
  } catch {
    return [];
  }
}

export async function getTokenStats() {
  try {
    const now = new Date();
    const where = { date: { gte: startOfDay(now), lt: startOfNextDay(now) } };
    const [issued, completed] = await Promise.all([
      prisma.oPDToken.count({ where }),
      prisma.oPDToken.count({ where: { ...where, status: "completed" } }),
    ]);
    return { issued, completed };
  } catch {
    return { issued: 0, completed: 0 };
  }
}

export async function getAllDoctors() {
  try {
    const docs = await prisma.doctor.findMany({
      where: { active: true },
      select: { id: true, name: true, specialty: true },
      orderBy: { name: "asc" },
    });
    return docs;
  } catch {
    return [];
  }
}
