"use client";
import { useActionState, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck,
  Search,
  CheckCircle2,
  XCircle,
  CalendarX,
  Trash2,
  Phone,
  Clock,
} from "lucide-react";
import {
  updateAppointmentStatus,
  deleteAppointment,
  type ActionResult,
} from "@/app/actions/admin";
import type { AdminAppointment } from "@/lib/admin-data";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-medical-100 text-medical-700",
  completed: "bg-blue-100 text-blue-700",
  cancelled: "bg-heart-100 text-heart-700",
};

export default function AppointmentsManager({
  appointments,
}: {
  appointments: AdminAppointment[];
}) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [statusState, statusAction, statusPending] = useActionState<ActionResult | undefined, FormData>(
    updateAppointmentStatus,
    undefined
  );
  const [deleteState, deleteAction, deletePending] = useActionState<ActionResult | undefined, FormData>(
    deleteAppointment,
    undefined
  );

  const filters = ["all", "pending", "confirmed", "completed", "cancelled"];

  const filtered = appointments.filter((a) => {
    const matchesFilter = filter === "all" || a.status === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      a.patient.name.toLowerCase().includes(q) ||
      a.patient.phone.toLowerCase().includes(q) ||
      a.doctor.name.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
            Appointments
          </h2>
          <p className="text-sm text-slate-500">Manage and update appointment status</p>
        </div>
      </div>

      {/* Filter tabs + search */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-xs font-bold capitalize transition-all ${
                filter === f
                  ? "bg-medical-600 text-white shadow"
                  : "bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-medical-50"
              }`}
            >
              {f}
              <span className="ml-1 opacity-70">
                ({f === "all" ? appointments.length : appointments.filter((a) => a.status === f).length})
              </span>
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
          />
        </div>
      </div>

      {/* List */}
      <div className="mt-5 space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-16 text-center text-slate-400">
            <CalendarCheck className="mx-auto mb-2 h-10 w-10 text-slate-200" />
            No appointments found.
          </div>
        ) : (
          filtered.map((a) => (
            <motion.div
              key={a.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md sm:flex-row sm:items-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-medical-100 text-medical-600">
                <CalendarCheck className="h-6 w-6" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-slate-800">{a.patient.name}</p>
                  <span className="text-xs text-slate-400">
                    {a.patient.age} yrs · {a.patient.gender}
                  </span>
                </div>
                <p className="text-sm text-slate-500">{a.doctor.name} · {a.doctor.specialty}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {new Date(a.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    · {a.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {a.patient.phone}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusStyles[a.status]}`}
                  >
                    {a.status}
                  </span>
                </div>
                {a.reason && (
                  <p className="mt-1 text-xs italic text-slate-400">Reason: {a.reason}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {a.status !== "confirmed" && (
                  <form action={statusAction}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="status" value="confirmed" />
                    <button
                      disabled={statusPending}
                      className="inline-flex items-center gap-1 rounded-lg bg-medical-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Confirm
                    </button>
                  </form>
                )}
                {a.status !== "completed" && (
                  <form action={statusAction}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="status" value="completed" />
                    <button
                      disabled={statusPending}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Complete
                    </button>
                  </form>
                )}
                {a.status !== "cancelled" && (
                  <form action={statusAction}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="status" value="cancelled" />
                    <button
                      disabled={statusPending}
                      className="inline-flex items-center gap-1 rounded-lg bg-heart-100 px-3 py-2 text-xs font-semibold text-heart-700 transition-colors hover:bg-heart-200 disabled:opacity-50"
                    >
                      <XCircle className="h-3.5 w-3.5" /> Cancel
                    </button>
                  </form>
                )}
                <form action={deleteAction}>
                  <input type="hidden" name="id" value={a.id} />
                  <button
                    disabled={deletePending}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:border-heart-300 hover:bg-heart-50 hover:text-heart-600 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {(statusState?.error || deleteState?.error) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 rounded-xl bg-heart-50 p-3 text-sm text-heart-700"
          >
            <CalendarX className="h-5 w-5" /> {statusState?.error || deleteState?.error}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
