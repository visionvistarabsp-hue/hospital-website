"use client";
import { useState } from "react";
import { Printer, Stethoscope, Plus, Trash2, Search } from "lucide-react";
import type { PatientRow } from "@/lib/admin-data";

type Medicine = {
  name: string;
  dose: string;
  frequency: string;
  days: string;
  timing: MedicineTiming[];
};

type MedicineTiming = "subah" | "dopahar" | "shaam";

const timingOptions = [
  { value: "subah", label: "Subah (Morning)" },
  { value: "dopahar", label: "Dopahar (Afternoon)" },
  { value: "shaam", label: "Shaam (Evening)" },
] as const;

export default function PrescriptionGenerator({
  patients,
  doctors,
}: {
  patients: PatientRow[];
  doctors: { id: string; name: string; specialty: string }[];
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PatientRow | null>(null);
  const [doctorName, setDoctorName] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [advice, setAdvice] = useState("");
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [topOffset, setTopOffset] = useState("0");
  const [leftOffset, setLeftOffset] = useState("0");
  const topOffsetMm = Number(topOffset) || 0;
  const leftOffsetMm = Number(leftOffset) || 0;

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.phone.includes(q);
  });

  const updateMed = (i: number, patch: Partial<Medicine>) =>
    setMedicines((prev) => prev.map((m, idx) => (idx === i ? { ...m, ...patch } : m)));

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-2">
      {/* Input panel */}
      <div className="min-w-0 space-y-4">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
            Prescription
          </h2>
          <p className="text-sm text-slate-500">Generate and print patient prescriptions</p>
        </div>

        {/* Patient select */}
        {!selected ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient to prescribe..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
              />
            </div>
            <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left transition-colors hover:border-medical-300 hover:bg-medical-50"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                    <p className="text-xs text-slate-400">
                      {p.age} yrs · {p.gender} · {p.phone}
                    </p>
                  </div>
                  <Stethoscope className="h-5 w-5 text-medical-400" />
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-400">No patients found.</p>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Patient: <span className="text-medical-700">{selected.name}</span>
                </p>
                <p className="text-xs text-slate-400">
                  {selected.age} yrs · {selected.gender} · {selected.phone}
                </p>
              </div>
              <button
                onClick={() => {
                  setSelected(null);
                  setMedicines([]);
                }}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50"
              >
                Change
              </button>
            </div>
          </div>
        )}

        {selected && (
          <>
            <div className="grid min-w-0 gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 sm:p-5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Doctor *</label>
                <select
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                >
                  <option value="">Select doctor</option>
                  {doctors.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} · {d.specialty}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Diagnosis</label>
                <input
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>

              <div className="min-w-0 sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Medicines / Treatment
                </label>
                <div className="space-y-2">
                  {medicines.map((m, i) => (
                    <div
                      key={i}
                      className="grid min-w-0 gap-2 rounded-xl border border-slate-100 p-3 sm:grid-cols-2"
                    >
                      <input
                        placeholder="Medicine"
                        value={m.name}
                        onChange={(e) => updateMed(i, { name: e.target.value })}
                        className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-medical-400"
                      />
                      <input
                        placeholder="Dose (e.g. 500mg)"
                        value={m.dose}
                        onChange={(e) => updateMed(i, { dose: e.target.value })}
                        className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-medical-400"
                      />
                      <input
                        placeholder="Frequency"
                        value={m.frequency}
                        onChange={(e) => updateMed(i, { frequency: e.target.value })}
                        className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-medical-400"
                      />
                      <input
                        placeholder="Days"
                        value={m.days}
                        onChange={(e) => updateMed(i, { days: e.target.value })}
                        className="w-full min-w-0 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-medical-400"
                      />
                      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:col-span-2">
                        {timingOptions.map((opt) => (
                          <label
                            key={opt.value}
                            className={`
                              flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-medical-50 cursor-pointer
                              ${m.timing.includes(opt.value)
                                ? 'bg-medical-100 text-medical-700'
                                : ''}
                            `}
                          >
                            <input
                              type="checkbox"
                              checked={m.timing.includes(opt.value)}
                              onChange={() =>
                                updateMed(
                                  i,
                                  {
                                    timing: m.timing.includes(opt.value)
                                      ? m.timing.filter((t) => t !== opt.value)
                                      : [...m.timing, opt.value],
                                  }
                                )
                              }
                              className="opacity-0 cursor-pointer h-4 w-4"
                            />
                            <span className="select-none">{opt.label}</span>
                          </label>
                        ))}
                      </div>
                      <button
                        onClick={() => setMedicines((prev) => prev.filter((_, idx) => idx !== i))}
                        className="flex h-9 w-9 items-center justify-center justify-self-end rounded-lg border border-slate-200 text-slate-400 hover:text-heart-600 sm:col-span-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setMedicines((prev) => [
                        ...prev,
                        { name: "", dose: "", frequency: "", days: "", timing: [] },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-medical-50 px-3 py-2 text-xs font-semibold text-medical-700 hover:bg-medical-100"
                  >
                    <Plus className="h-4 w-4" /> Add Medicine
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Advice / Notes</label>
                <textarea
                  value={advice}
                  onChange={(e) => setAdvice(e.target.value)}
                  rows={3}
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5"
            >
              <Printer className="h-5 w-5" /> Print Prescription
            </button>
          </>
        )}
      </div>

      {/* Preview / printable area */}
      <div className="min-w-0 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 print:hidden sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Letterhead alignment</h3>
              <p className="mt-1 text-xs text-slate-500">
                Adjust the preview to fit your pre-printed letterhead. Values are in millimeters.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setTopOffset("0");
                setLeftOffset("0");
              }}
              className="text-xs font-semibold text-medical-700 hover:text-medical-800"
            >
              Reset
            </button>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-slate-600">
              Top offset (mm)
              <input
                type="number"
                min={-50}
                max={100}
                step={1}
                value={topOffset}
                onChange={(e) => setTopOffset(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-medical-400"
              />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Left offset (mm)
              <input
                type="number"
                min={-50}
                max={100}
                step={1}
                value={leftOffset}
                onChange={(e) => setLeftOffset(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal outline-none focus:border-medical-400"
              />
            </label>
          </div>
        </div>

        <div className="print-prescription min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-8 lg:sticky lg:top-24">
          <div
            className="prescription-print-content min-w-0"
            style={{
              marginTop: `${topOffsetMm}mm`,
              marginLeft: `${leftOffsetMm}mm`,
              width:
                leftOffsetMm >= 0
                  ? `calc(100% - ${leftOffsetMm}mm)`
                  : `calc(100% + ${Math.abs(leftOffsetMm)}mm)`,
            }}
          >
            <div className="flex items-start justify-between border-b-2 border-medical-600 pb-4">
              <p className="font-bold text-slate-800">Prescription</p>
              <p className="text-xs text-slate-400">{new Date().toLocaleDateString("en-IN")}</p>
            </div>

            <div className="mt-4 flex min-w-0 justify-between gap-4 text-sm">
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wide text-slate-400">Patient</p>
                <p className="break-words font-semibold text-slate-800">{selected?.name ?? "—"}</p>
                <p className="text-xs text-slate-500">
                  {selected ? `${selected.age} yrs · ${selected.gender}` : ""}
                </p>
              </div>
              <div className="min-w-0 flex-1 break-words text-right">
                <p className="text-xs uppercase tracking-wide text-slate-400">Physician</p>
                <p className="font-semibold text-slate-800">{doctorName || "—"}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">Diagnosis</p>
              <p className="mt-0.5 break-words text-sm text-slate-700">{diagnosis || "—"}</p>
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">Medicines</p>
              {medicines.length === 0 ? (
                <p className="mt-1 text-sm text-slate-300">No medicines added.</p>
              ) : (
                <table className="mt-1 w-full table-fixed text-sm">
                  <colgroup>
                    <col className="w-[36%]" />
                    <col className="w-[16%]" />
                    <col className="w-[20%]" />
                    <col className="w-[28%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                      <th className="px-1 py-1.5 font-semibold">Medicine</th>
                      <th className="px-1 py-1.5 font-semibold">Dose</th>
                      <th className="px-1 py-1.5 font-semibold">Frequency</th>
                      <th className="px-1 py-1.5 text-right font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medicines.filter((m) => m.name).map((m, i) => (
                      <tr key={i} className="border-b border-slate-50">
                        <td className="break-words px-1 py-1.5 align-top font-medium text-slate-700">{m.name}</td>
                        <td className="break-words px-1 py-1.5 align-top text-slate-600">{m.dose}</td>
                        <td className="break-words px-1 py-1.5 align-top text-slate-600">{m.frequency}</td>
                        <td className="break-words px-1 py-1.5 align-top text-right text-slate-600">
                          {m.days} days
                          {m.timing.length > 0 && (
                            <span className="text-xs ml-2">
                              {" "}
                              {m.timing
                                .map(
                                  (t) =>
                                    t === "subah"
                                      ? "Subah"
                                      : t === "dopahar"
                                        ? "Dopahar"
                                        : "Shaam"
                                )
                                .join(", ")}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-slate-400">Advice</p>
              <p className="mt-0.5 break-words text-sm text-slate-700">{advice || "—"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
