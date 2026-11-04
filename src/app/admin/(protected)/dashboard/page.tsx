import Link from "next/link";
import {
  Users,
  CalendarCheck,
  Banknote,
  Stethoscope,
  Clock,
  AlertTriangle,
  ArrowRight,
  Activity,
  ClipboardList,
} from "lucide-react";
import { getDashboardStats, getAppointmentsByDay, getRecentAppointments, getTokenStats } from "@/lib/admin-data";
import AppointmentsChart from "@/components/admin/AppointmentsChart";

export const dynamic = "force-dynamic";

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  color,
  href,
}: {
  icon: typeof Users;
  label: string;
  value: string;
  sub?: string;
  color: string;
  href?: string;
}) {
  const card = (
    <div className="group flex h-full items-start justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div>
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <p className="mt-1 font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {value}
        </p>
        {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  );
  return href ? <Link href={href}>{card}</Link> : card;
}

export default async function DashboardPage() {
  const [stats, chartData, recent, tokenStats] = await Promise.all([
    getDashboardStats(),
    getAppointmentsByDay(7),
    getRecentAppointments(6),
    getTokenStats(),
  ]);

  return (
    <div className="space-y-6">
      {/* Setup warning */}
      {!stats.connected && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Database not connected</p>
            <p className="mt-0.5 text-amber-700">
              Add your Neon <code className="rounded bg-amber-100 px-1">DATABASE_URL</code> to{" "}
              <code className="rounded bg-amber-100 px-1">.env</code>, run{" "}
              <code className="rounded bg-amber-100 px-1">npx prisma migrate dev</code> and{" "}
              <code className="rounded bg-amber-100 px-1">npx prisma db seed</code>. Showing live
              data will start automatically.
            </p>
          </div>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Users}
          label="Total Patients"
          value={String(stats.patients)}
          sub="Registered patients"
          color="bg-medical-100 text-medical-600"
          href="/admin/patients"
        />
        <StatCard
          icon={CalendarCheck}
          label="Appointments"
          value={String(stats.appointments)}
          sub={`${stats.todayAppointments} today · ${stats.pendingAppointments} pending`}
          color="bg-blue-100 text-blue-600"
          href="/admin/appointments"
        />
        <StatCard
          icon={Banknote}
          label="Total Billed"
          value={`₹${(stats.revenue / 1000).toFixed(1)}k`}
          sub={`${stats.billsCount} invoices`}
          color="bg-medical-100 text-medical-600"
          href="/admin/billing"
        />
        <StatCard
          icon={Stethoscope}
          label="OPD Visits"
          value={String(stats.visits)}
          sub={`${stats.doctors} doctors on staff`}
          color="bg-heart-100 text-heart-600"
          href="/admin/opd"
        />
      </div>

      {/* OPD queue strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-medical-100 text-medical-600">
            <ClipboardList className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Today at OPD</p>
            <p className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-slate-900">
              {tokenStats.issued} token{tokenStats.issued === 1 ? "" : "s"} issued
              <span className="ml-2 text-sm font-semibold text-emerald-600">
                · {tokenStats.completed} completed
              </span>
            </p>
          </div>
        </div>
        <Link
          href="/admin/queue"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5"
        >
          Open OPD Queue <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Chart + recent appointments */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
                Appointments This Week
              </h3>
              <p className="text-xs text-slate-400">Daily appointment bookings</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-100 text-medical-600">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <AppointmentsChart data={chartData} />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
              Recent Appointments
            </h3>
            <Clock className="h-5 w-5 text-slate-300" />
          </div>
          {recent.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-400">
              No appointments yet.
              <br />
              <span className="text-xs">Bookings appear here.</span>
            </p>
          ) : (
            <ul className="space-y-4">
              {recent.map((a) => (
                <li key={a.id} className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-medical-100 text-xs font-bold text-medical-700">
                    {a.patient.name
                      .split(" ")
                      .map((w: string) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">{a.patient.name}</p>
                    <p className="truncate text-xs text-slate-400">
                      {a.doctor.name} · {a.time}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                      a.status === "confirmed"
                        ? "bg-medical-100 text-medical-700"
                        : a.status === "completed"
                        ? "bg-blue-100 text-blue-700"
                        : a.status === "cancelled"
                        ? "bg-heart-100 text-heart-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {a.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/admin/appointments"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-medical-600 hover:text-medical-700"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
