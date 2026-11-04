"use client";
import { useActionState, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NotebookPen, Plus, Trash2, Search, Stethoscope, IndianRupee } from "lucide-react";
import { addVisit, deleteVisit, type ActionResult } from "@/app/actions/admin";
import type { VisitRow, PatientRow } from "@/lib/admin-data";

export default function OPDManager({
  visits,
  patients,
  doctors,
}: {
  visits: VisitRow[];
  patients: PatientRow[];
  doctors: { id: string; name: string; specialty: string }[];
}) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [addState, addAction, addPending] = useActionState<ActionResult | undefined, FormData>(
    addVisit,
    undefined
  );
  const [, delAction, delPending] = useActionState<ActionResult | undefined, FormData>(
    deleteVisit,
    undefined
  );

  const filtered = visits.filter((v) => {
    const q = search.toLowerCase();
    return v.patient.name.toLowerCase().includes(q) || v.patient.phone.includes(q);
  });

  const doctorsById = new Map(doctors.map((d) => [d.id, d.name]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
            OPD Register
          </h2>
          <p className="text-sm text-slate-500">Daily outpatient consultation register</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5"
        >
          <Plus className="h-5 w-5" /> Register Visit
        </button>
      </div>

      {/* Add visit form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form
              action={addAction}
              className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Patient *</label>
                <select
                  name="patientId"
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                >
                  <option value="">Select patient</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} · {p.phone}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Doctor</label>
                <select
                  name="doctorId"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                >
                  <option value="">Select doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} · {d.specialty}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Diagnosis</label>
                <input
                  name="diagnosis"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Treatment</label>
                <input
                  name="treatment"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Consultation Fee (₹)</label>
                <input
                  name="fees"
                  type="number"
                  min={0}
                  defaultValue={0}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={addPending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg disabled:opacity-60"
                >
                  <NotebookPen className="h-4 w-4" /> {addPending ? "Saving..." : "Save Visit"}
                </button>
              </div>
              {addState && !addState.ok && addState.error && (
                <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700 md:col-span-2">
                  {addState.error}
                </p>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by patient name or phone..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm outline-none focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
        />
      </div>

      {/* Visits table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Date</th>
                <th className="px-5 py-3.5 font-semibold">Patient</th>
                <th className="px-5 py-3.5 font-semibold">Doctor</th>
                <th className="px-5 py-3.5 font-semibold">Diagnosis</th>
                <th className="px-5 py-3.5 font-semibold">Treatment</th>
                <th className="px-5 py-3.5 font-semibold">Fee</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center text-slate-400">
                    <Stethoscope className="mx-auto mb-2 h-10 w-10 text-slate-200" />
                    No OPD visits recorded yet.
                  </td>
                </tr>
              ) : (
                filtered.map((v) => (
                  <tr key={v.id} className="transition-colors hover:bg-medical-50/40">
                    <td className="px-5 py-4 text-slate-600">
                      {new Date(v.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{v.patient.name}</p>
                      <p className="text-xs text-slate-400">
                        {v.patient.age} yrs · {v.patient.phone}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {v.doctorId ? doctorsById.get(v.doctorId) ?? "—" : "—"}
                    </td>
                    <td className="px-5 py-4 text-slate-700">{v.diagnosis ?? "—"}</td>
                    <td className="px-5 py-4 text-slate-600">{v.treatment ?? "—"}</td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 font-semibold text-medical-700">
                        <IndianRupee className="h-3.5 w-3.5" />
                        {v.fees}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <form action={delAction}>
                        <input type="hidden" name="id" value={v.id} />
                        <button
                          disabled={delPending}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-colors hover:border-heart-300 hover:bg-heart-50 hover:text-heart-600 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </form>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
