"use client";
import { useMemo, useState } from "react";
import { useActionState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Plus,
  X,
  Check,
  PhoneCall,
  MessageCircle,
  UserPlus,
  ClipboardList,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";
import {
  issueWalkIn,
  checkInAppointment,
  updateTokenStatus,
  completeToken,
  deleteToken,
  type ActionResult,
} from "@/app/actions/admin";
import type { QueueToken, TodayAppointment, PatientRow } from "@/lib/admin-data";
import { buildSlipMessage, whatsAppLink } from "@/lib/queue";

type Doctor = { id: string; name: string; specialty: string };

const HOSPITAL = "Narayani Multispeciality Hospital";

function activePosition(tokens: QueueToken[], tokenId: string): number {
  const active = tokens
    .filter((t) => t.status === "waiting" || t.status === "called" || t.status === "in_consultation")
    .sort((a, b) => a.number - b.number);
  return active.findIndex((t) => t.id === tokenId) + 1;
}

function Submit({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60"
    >
      {pending ? "Working..." : label}
    </button>
  );
}

function asFormAction(fn: (prev: ActionResult | undefined, formData: FormData) => Promise<ActionResult>) {
  return (formData: FormData) => {
    void fn(undefined, formData);
  };
}

function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
                {title}
              </h3>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto px-6 py-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TokenRow({
  token,
  doctorTokens,
}: {
  token: QueueToken;
  doctorTokens: QueueToken[];
}) {
  const pos = activePosition(doctorTokens, token.id);
  const slip = buildSlipMessage({
    hospitalName: HOSPITAL,
    patientName: token.patient.name,
    doctorName: token.doctor.name,
    tokenNumber: token.number,
    position: pos || undefined,
    done: token.status === "completed",
  });
  const wa = whatsAppLink(token.patient.phone, slip);

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-800">
          Tok-{String(token.number).padStart(2, "0")}
          {pos > 0 && (
            <span className="ml-1.5 text-xs font-medium text-slate-400">#{pos}</span>
          )}
        </p>
        <p className="truncate text-xs text-slate-500">{token.patient.name}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp slip"
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-200 text-emerald-600 transition-colors hover:bg-emerald-50"
        >
          <MessageCircle className="h-3.5 w-3.5" />
        </a>
        {token.status === "waiting" && (
          <>
            <form action={asFormAction(updateTokenStatus)}>
              <input type="hidden" name="id" value={token.id} />
              <input type="hidden" name="status" value="called" />
              <button
                title="Call"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-medical-200 bg-medical-50 text-medical-600 transition-colors hover:bg-medical-100"
              >
                <PhoneCall className="h-3.5 w-3.5" />
              </button>
            </form>
            <form action={asFormAction(deleteToken)}>
              <input type="hidden" name="id" value={token.id} />
              <button
                title="Cancel / remove"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-heart-200 text-heart-500 transition-colors hover:bg-heart-50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          </>
        )}
        {token.status === "called" && (
          <>
            <form action={asFormAction(updateTokenStatus)}>
              <input type="hidden" name="id" value={token.id} />
              <input type="hidden" name="status" value="in_consultation" />
              <button
                title="Start consultation"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-200 text-emerald-600 transition-colors hover:bg-emerald-50"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
            </form>
            <form action={asFormAction(updateTokenStatus)}>
              <input type="hidden" name="id" value={token.id} />
              <input type="hidden" name="status" value="cancelled" />
              <button
                title="Cancel"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-heart-200 text-heart-500 transition-colors hover:bg-heart-50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          </>
        )}
        {token.status === "in_consultation" && (
          <>
            <form action={asFormAction(updateTokenStatus)}>
              <input type="hidden" name="id" value={token.id} />
              <input type="hidden" name="status" value="cancelled" />
              <button
                title="Cancel"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-heart-200 text-heart-500 transition-colors hover:bg-heart-50"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function QueueManager({
  tokens,
  appointments,
  patients,
  doctors,
}: {
  tokens: QueueToken[];
  appointments: TodayAppointment[];
  patients: PatientRow[];
  doctors: Doctor[];
}) {
  const [mode, setMode] = useState<"booked" | "walkin">("booked");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PatientRow | null>(null);
  const [quickAdd, setQuickAdd] = useState(false);
  const [completing, setCompleting] = useState<QueueToken | null>(null);

  const [issueState, issueAction, issuePending] = useActionState<ActionResult | undefined, FormData>(
    async (prev, formData) => {
      const res = await issueWalkIn(prev, formData);
      if (res.ok) {
        setSelected(null);
        setQuickAdd(false);
        setSearch("");
      }
      return res;
    },
    undefined
  );

  const [completeState, completeAction, completePending] = useActionState<ActionResult | undefined, FormData>(
    async (prev, formData) => {
      const res = await completeToken(prev, formData);
      if (res.ok) setCompleting(null);
      return res;
    },
    undefined
  );
  const byDoctor = useMemo(() => {
    const map = new Map<string, QueueToken[]>();
    for (const t of tokens) {
      const list = map.get(t.doctorId) ?? [];
      list.push(t);
      map.set(t.doctorId, list);
    }
    return [...map.entries()].map(([doctorId, list]) => ({
      doctorId,
      doctorName: list[0]?.doctor.name ?? "",
      specialty: list[0]?.doctor.specialty ?? "",
      tokens: list.sort((a, b) => a.number - b.number),
    }));
  }, [tokens]);

  const matches = patients.filter((p) => {
    const q = search.toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || p.phone.toLowerCase().includes(q);
  });

  return (
    <>
      {/* Complete popup */}
      <Modal open={completing !== null} onClose={() => setCompleting(null)} title="Complete Consultation">
        {completing && (
          <form action={completeAction} className="space-y-4">
            <input type="hidden" name="id" value={completing.id} />
            <div className="rounded-xl bg-medical-50 p-3 text-sm text-medical-800">
              <p className="font-semibold">
                Tok-{String(completing.number).padStart(2, "0")} · {completing.patient.name}
              </p>
              <p className="text-xs text-medical-600">This will be logged in the OPD Register.</p>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Diagnosis</label>
              <input
                name="diagnosis"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Treatment</label>
              <input
                name="treatment"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Fees (₹)</label>
              <input
                name="fees"
                type="number"
                min="0"
                step="0.01"
                defaultValue={0}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
              />
            </div>
            {completeState && !completeState.ok && completeState.error && (
              <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{completeState.error}</p>
            )}
            <Submit label="Save & Complete" pending={completePending} />
          </form>
        )}
      </Modal>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
            OPD Queue
          </h2>
          <p className="text-sm text-slate-500">
            {tokens.length} token{tokens.length === 1 ? "" : "s"} issued today
          </p>
        </div>
        <a
          href="/queue/display"
          target="_blank"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-medical-300 hover:text-medical-600"
        >
          <ClipboardList className="h-4 w-4" /> Waiting Room Screen
        </a>
      </div>

      {/* Check-in panel */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex gap-2">
          <button
            onClick={() => setMode("booked")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              mode === "booked"
                ? "bg-medical-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <CalendarCheck className="h-4 w-4" /> Booked ({appointments.length})
          </button>
          <button
            onClick={() => setMode("walkin")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              mode === "walkin"
                ? "bg-medical-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <UserPlus className="h-4 w-4" /> Walk-in
          </button>
        </div>

        {mode === "booked" ? (
          appointments.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
              No appointments booked for today.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {appointments.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{a.patient.name}</p>
                    <p className="text-xs text-slate-400">
                      {a.doctor.name} · {a.time}
                    </p>
                  </div>
                  <form action={asFormAction(checkInAppointment)}>
                    <input type="hidden" name="appointmentId" value={a.id} />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-medical-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-medical-700"
                    >
                      <Check className="h-3.5 w-3.5" /> Check-in
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )
        ) : (
          <div className="space-y-4">
            {!quickAdd && !selected && (
              <>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search existing patient by name or phone..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
                  />
                </div>
                {search && (
                  <ul className="max-h-56 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
                    {matches.slice(0, 8).map((p) => (
                      <li key={p.id}>
                        <button
                          onClick={() => setSelected(p)}
                          className="flex w-full items-center justify-between px-4 py-2.5 text-left hover:bg-medical-50"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                            <p className="text-xs text-slate-400">{p.phone}</p>
                          </div>
                          <span className="text-xs font-semibold text-medical-600">Select</span>
                        </button>
                      </li>
                    ))}
                    {matches.length === 0 && (
                      <li className="px-4 py-4 text-sm text-slate-400">No patient found.</li>
                    )}
                  </ul>
                )}
                <button
                  onClick={() => setQuickAdd(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-600 hover:text-medical-700"
                >
                  <Plus className="h-4 w-4" /> Add new patient
                </button>
              </>
            )}

            {selected && (
              <div className="flex items-center justify-between rounded-xl border border-medical-200 bg-medical-50 px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-slate-800">{selected.name}</p>
                  <p className="text-xs text-slate-500">
                    {selected.phone} · {selected.age} yrs · {selected.gender}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <form
              action={issueAction}
              className={selected || quickAdd ? "space-y-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4" : "hidden"}
            >
              {selected ? (
                <input type="hidden" name="patientId" value={selected.id} />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    name="name"
                    required
                    placeholder="Full name *"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
                  />
                  <input
                    name="phone"
                    required
                    placeholder="Phone *"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
                  />
                  <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
                  />
                  <select
                    name="gender"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
                  >
                    <option value="">Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              )}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Doctor *</label>
                <select
                  name="doctorId"
                  required
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
                >
                  <option value="">Select doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} — {d.specialty}
                    </option>
                  ))}
                </select>
              </div>
              {issueState && !issueState.ok && issueState.error && (
                <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{issueState.error}</p>
              )}
              <Submit label={selected ? "Issue Token" : "Save Patient & Issue Token"} pending={issuePending} />
            </form>
          </div>
        )}
      </div>

      {/* Queue board */}
      <div className="mt-6 space-y-6">
        {byDoctor.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <ClipboardList className="mx-auto h-12 w-12 text-slate-200" />
            <p className="mt-3 text-sm font-semibold text-slate-500">No tokens issued yet today.</p>
            <p className="text-xs text-slate-400">Check in bookings or issue walk-in tokens above.</p>
          </div>
        ) : (
          byDoctor.map((group) => {
            const waiting = group.tokens.filter((t) => t.status === "waiting");
            const inRoom = group.tokens.filter(
              (t) => t.status === "called" || t.status === "in_consultation"
            );
            const done = group.tokens.filter((t) => t.status === "completed");
            return (
              <div key={group.doctorId} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
                  <div>
                    <p className="font-[family-name:var(--font-outfit)] font-bold text-slate-900">
                      {group.doctorName}
                    </p>
                    <p className="text-xs text-slate-400">{group.specialty}</p>
                  </div>
                  <span className="rounded-full bg-medical-100 px-3 py-1 text-xs font-bold text-medical-700">
                    {waiting.length} waiting · {inRoom.length} in room
                  </span>
                </div>
                <div className="grid gap-4 p-4 md:grid-cols-3">
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-amber-600">
                      Waiting
                    </p>
                    <div className="space-y-2">
                      {waiting.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-300">
                          Empty
                        </p>
                      ) : (
                        waiting.map((t) => (
                          <TokenRow key={t.id} token={t} doctorTokens={group.tokens} />
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-emerald-600">
                      In Consultation
                    </p>
                    <div className="space-y-2">
                      {inRoom.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-300">
                          Empty
                        </p>
                      ) : (
                        inRoom.map((t) => (
                          <div key={t.id}>
                            <TokenRow token={t} doctorTokens={group.tokens} />
                            {t.status === "in_consultation" && (
                              <button
                                onClick={() => setCompleting(t)}
                                className="mt-1.5 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-3 py-2 text-xs font-bold text-white shadow transition-all hover:-translate-y-0.5"
                              >
                                <CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />
                                Complete & Log Visit
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                      Completed Today ({done.length})
                    </p>
                    <div className="space-y-2">
                      {done.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-300">
                          Empty
                        </p>
                      ) : (
                        done.map((t) => (
                          <div
                            key={t.id}
                            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-800">
                                Tok-{String(t.number).padStart(2, "0")}
                              </p>
                              <p className="truncate text-xs text-slate-500">{t.patient.name}</p>
                            </div>
                            <a
                              href={whatsAppLink(
                                t.patient.phone,
                                buildSlipMessage({
                                  hospitalName: HOSPITAL,
                                  patientName: t.patient.name,
                                  doctorName: t.doctor.name,
                                  tokenNumber: t.number,
                                  done: true,
                                })
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp completion slip"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-200 text-emerald-600 transition-colors hover:bg-emerald-50"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <p className="text-xs text-slate-400">
          Tip: the “Completed” WhatsApp sends a done slip; print slips from the browser for paper tokens.
        </p>
      </div>
    </>
  );
}