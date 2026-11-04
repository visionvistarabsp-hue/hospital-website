"use client";
import { useActionState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck, Phone, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { bookAppointment, type BookResult } from "@/app/actions/book";
import { CLINIC } from "@/lib/clinic";

type Department = { id: string; name: string; slug: string };
type Doctor = { id: string; name: string; specialty: string };

export default function BookingForm({
  departments,
  doctors,
}: {
  departments: Department[];
  doctors: Doctor[];
}) {
  const [state, formAction, pending] = useActionState<BookResult | undefined, FormData>(
    bookAppointment,
    undefined
  );

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white/80 p-7 shadow-2xl shadow-medical-900/10 backdrop-blur sm:p-10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-medical-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-heart-100/60 blur-3xl" />

      <form action={formAction} className="relative space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Full Name *</label>
            <input
              name="name"
              required
              placeholder="Patient's full name"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Phone Number *</label>
            <input
              name="phone"
              type="tel"
              required
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Age *</label>
            <input
              name="age"
              type="number"
              min={0}
              max={120}
              required
              placeholder="Age"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Gender *</label>
            <select
              name="gender"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Email (optional)</label>
            <input
              name="email"
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Department *</label>
            <select
              name="department"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            >
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Doctor</label>
            <select
              name="doctor"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            >
              <option value="">Any available doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} · {d.specialty}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Preferred Date *</label>
            <input
              name="date"
              type="date"
              required
              min={today}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">Preferred Time *</label>
            <input
              name="time"
              type="time"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">
            Reason / Symptoms (optional)
          </label>
          <textarea
            name="reason"
            rows={3}
            placeholder="Briefly describe your symptoms or the reason for visit"
            className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
          />
        </div>

        <AnimatePresence>
          {state && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-start gap-3 rounded-xl p-4 text-sm font-medium ${
                state.ok
                  ? "bg-medical-50 text-medical-800"
                  : "bg-heart-50 text-heart-700"
              }`}
            >
              {state.ok ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <span>{state.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-medical-600/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? (
            <span className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 animate-spin" /> Submitting...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <CalendarCheck className="h-5 w-5" /> Confirm Appointment Request
            </span>
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <Phone className="h-3.5 w-3.5" />
          Prefer to book by phone? Call{" "}
          <a href={`tel:+91${CLINIC.phone}`} className="font-semibold text-medical-600">
            {CLINIC.phoneDisplay}
          </a>
        </p>
      </form>
    </div>
  );
}
