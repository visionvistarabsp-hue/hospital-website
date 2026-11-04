"use client";
import { useActionState, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Pencil, Trash2, Users, X, Phone, Droplet } from "lucide-react";
import { addPatient, updatePatient, deletePatient, type ActionResult } from "@/app/actions/admin";
import type { PatientRow } from "@/lib/admin-data";

const emptyForm = {
  id: "",
  name: "",
  phone: "",
  email: "",
  age: "",
  gender: "",
  address: "",
  bloodGroup: "",
};

function PatientFields({ form }: { form: typeof emptyForm }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={form.id} />
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Full Name *</label>
        <input
          name="name"
          required
          defaultValue={form.name}
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Phone *</label>
        <input
          name="phone"
          required
          defaultValue={form.phone}
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Email</label>
        <input
          name="email"
          type="email"
          defaultValue={form.email}
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Age *</label>
          <input
            name="age"
            type="number"
            required
            defaultValue={form.age}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Gender *</label>
          <select
            name="gender"
            required
            defaultValue={form.gender}
            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-600">Blood Group</label>
        <select
          name="bloodGroup"
          defaultValue={form.bloodGroup}
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
        >
          <option value="">Select</option>
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-xs font-semibold text-slate-600">Address</label>
        <input
          name="address"
          defaultValue={form.address}
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
        />
      </div>
    </div>
  );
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

function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60"
    >
      {pending ? "Saving..." : label}
    </button>
  );
}

export default function PatientsManager({ patients }: { patients: PatientRow[] }) {
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<PatientRow | null>(null);
  const [deleting, setDeleting] = useState<PatientRow | null>(null);

  const [addState, addAction, addPending] = useActionState<ActionResult | undefined, FormData>(
    async (prev, formData) => {
      const res = await addPatient(prev, formData);
      if (res.ok) setAddOpen(false);
      return res;
    },
    undefined
  );
  const [editState, editAction, editPending] = useActionState<ActionResult | undefined, FormData>(
    async (prev, formData) => {
      const res = await updatePatient(prev, formData);
      if (res.ok) setEditing(null);
      return res;
    },
    undefined
  );
  const [deleteState, deleteAction, deletePending] = useActionState<ActionResult | undefined, FormData>(
    async (prev, formData) => {
      const res = await deletePatient(prev, formData);
      if (res.ok) setDeleting(null);
      return res;
    },
    undefined
  );

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      (p.email ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* Add / Edit Patient Modal */}
      <Modal
        open={addOpen || editing !== null}
        onClose={() => {
          setAddOpen(false);
          setEditing(null);
        }}
        title={editing ? "Edit Patient" : "Add New Patient"}
      >
        {editing ? (
          <form action={editAction} className="space-y-4">
            <PatientFields
              form={{
                id: editing.id,
                name: editing.name,
                phone: editing.phone,
                email: editing.email ?? "",
                age: String(editing.age),
                gender: editing.gender,
                address: editing.address ?? "",
                bloodGroup: editing.bloodGroup ?? "",
              }}
            />
            {editState && !editState.ok && editState.error && (
              <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{editState.error}</p>
            )}
            <SubmitButton label="Save Changes" pending={editPending} />
          </form>
        ) : (
          <form action={addAction} className="space-y-4">
            <PatientFields form={emptyForm} />
            {addState && !addState.ok && addState.error && (
              <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{addState.error}</p>
            )}
            <SubmitButton label="Add Patient" pending={addPending} />
          </form>
        )}
      </Modal>

      {/* Delete Modal */}
      <Modal open={deleting !== null} onClose={() => setDeleting(null)} title="Delete Patient">
        {deleting && (
          <form action={deleteAction} className="space-y-4">
            <input type="hidden" name="id" value={deleting.id} />
            <p className="text-sm text-slate-600">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-800">{deleting.name}</span>? This action
              cannot be undone.
            </p>
            {deleteState && !deleteState.ok && deleteState.error && (
              <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{deleteState.error}</p>
            )}
            <button
              type="submit"
              disabled={deletePending}
              className="w-full rounded-xl bg-gradient-to-r from-heart-600 to-heart-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-heart-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60"
            >
              {deletePending ? "Deleting..." : "Delete Patient"}
            </button>
          </form>
        )}
      </Modal>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
            Patients
          </h2>
          <p className="text-sm text-slate-500">{patients.length} registered patients</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5"
        >
          <Plus className="h-5 w-5" /> Add Patient
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-5">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, phone or email..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-100"
        />
      </div>

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Patient</th>
                <th className="px-5 py-3.5 font-semibold">Contact</th>
                <th className="px-5 py-3.5 font-semibold">Age / Gender</th>
                <th className="px-5 py-3.5 font-semibold">Blood</th>
                <th className="px-5 py-3.5 font-semibold">Activity</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center text-slate-400">
                    <Users className="mx-auto mb-2 h-10 w-10 text-slate-200" />
                    No patients found.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-medical-50/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-400">#{p.id.slice(-6)}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-1.5 text-slate-700">
                        <Phone className="h-3.5 w-3.5 text-medical-500" /> {p.phone}
                      </p>
                      {p.email && <p className="mt-0.5 text-xs text-slate-400">{p.email}</p>}
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {p.age} yrs · {p.gender}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-heart-50 px-2.5 py-1 text-xs font-semibold text-heart-600">
                        <Droplet className="h-3.5 w-3.5" />
                        {p.bloodGroup ?? "—"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <span className="mr-3 rounded-md bg-medical-100 px-2 py-0.5 text-xs font-semibold text-medical-700">
                        {p._count.appointments} appts
                      </span>
                      <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                        {p._count.visits} visits
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditing(p)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-medical-300 hover:bg-medical-50 hover:text-medical-600"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleting(p)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-heart-300 hover:bg-heart-50 hover:text-heart-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
