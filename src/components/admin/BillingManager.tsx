"use client";
import { useActionState, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Trash2,
  Receipt,
  Printer,
  X,
  Banknote,
  IndianRupee,
  Search,
} from "lucide-react";
import { createBill, type ActionResult } from "@/app/actions/admin";
import type { BillRow, PatientRow } from "@/lib/admin-data";
import { CLINIC } from "@/lib/clinic";

type LineItem = { desc: string; qty: number; rate: number };

export default function BillingManager({
  bills,
  patients,
}: {
  bills: BillRow[];
  patients: PatientRow[];
}) {
  const [items, setItems] = useState<LineItem[]>([{ desc: "", qty: 1, rate: 0 }]);
  const [discount, setDiscount] = useState("0");
  const [paid, setPaid] = useState("0");
  const [viewBill, setViewBill] = useState<BillRow | null>(null);
  const [search, setSearch] = useState("");

  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(createBill, undefined);

  const subtotal = items.reduce((s, it) => s + (it.qty || 0) * (it.rate || 0), 0);
  const d = Number(discount) || 0;
  const p = Number(paid) || 0;
  const total = Math.max(0, subtotal - d);
  const due = Math.max(0, total - p);

  const updateItem = (i: number, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  };

  const filtered = bills.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.invoiceNo.toLowerCase().includes(q) ||
      b.patient.name.toLowerCase().includes(q)
    );
  });

  const billPatientName = (patientId: string) =>
    patients.find((p) => p.id === patientId)?.name;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-slate-900">
          Billing &amp; Invoices
        </h2>
        <p className="text-sm text-slate-500">Generate invoices and track payments</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Invoice generator */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Receipt className="h-5 w-5 text-medical-600" />
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
              New Invoice
            </h3>
          </div>

          <form action={action} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">Patient *</label>
              <select
                name="patientId"
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400 focus:ring-2 focus:ring-medical-100"
              >
                <option value="">Select patient</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.phone}
                  </option>
                ))}
              </select>
            </div>

            {/* Items */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600">Items / Services</label>
              <div className="space-y-2">
                {items.map((it, i) => (
                  <div key={i} className="grid grid-cols-[1fr_60px_90px_36px] items-center gap-2">
                    <input
                      name="desc"
                      required
                      placeholder="Description"
                      value={it.desc}
                      onChange={(e) => updateItem(i, { desc: e.target.value })}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-medical-400"
                    />
                    <input
                      name="qty"
                      type="number"
                      min={1}
                      placeholder="Qty"
                      value={it.qty}
                      onChange={(e) => updateItem(i, { qty: Number(e.target.value) })}
                      className="rounded-lg border border-slate-200 px-2 py-2 text-sm outline-none focus:border-medical-400"
                    />
                    <input
                      name="rate"
                      type="number"
                      min={0}
                      placeholder="Rate"
                      value={it.rate}
                      onChange={(e) => updateItem(i, { rate: Number(e.target.value) })}
                      className="rounded-lg border border-slate-200 px-2 py-2 text-sm outline-none focus:border-medical-400"
                    />
                    <button
                      type="button"
                      onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:border-heart-300 hover:text-heart-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setItems((prev) => [...prev, { desc: "", qty: 1, rate: 0 }])}
                className="inline-flex items-center gap-1.5 rounded-lg bg-medical-50 px-3 py-2 text-xs font-semibold text-medical-700 transition-colors hover:bg-medical-100"
              >
                <Plus className="h-4 w-4" /> Add Item
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Discount (₹)</label>
                <input
                  name="discount"
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Amount Paid (₹)</label>
                <input
                  name="paid"
                  type="number"
                  value={paid}
                  onChange={(e) => setPaid(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-medical-400"
                />
              </div>
            </div>

            {/* Totals */}
            <div className="rounded-xl bg-slate-50 p-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="mt-1 flex justify-between text-slate-600">
                <span>Discount</span>
                <span className="font-semibold text-heart-600">- ₹{d.toFixed(2)}</span>
              </div>
              <div className="mt-1 flex justify-between text-heart-600">
                <span>Due</span>
                <span className="font-semibold">₹{due.toFixed(2)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total</span>
                <span className="flex items-center gap-0.5">
                  <IndianRupee className="h-4 w-4" />
                  {total.toFixed(2)}
                </span>
              </div>
            </div>

            {state && !state.ok && state.error && state.error !== "Add at least one bill item." && (
              <p className="rounded-lg bg-heart-50 p-3 text-sm text-heart-700">{state.error}</p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Banknote className="h-5 w-5" /> {pending ? "Creating..." : "Create Invoice"}
            </button>
          </form>
        </div>

        {/* Recent invoices */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
              Recent Invoices
            </h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search invoice / patient"
                className="w-48 rounded-lg border border-slate-200 py-2 pl-9 pr-2 text-xs outline-none focus:border-medical-400"
              />
            </div>
          </div>

          <div className="max-h-[560px] space-y-3 overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-400">No invoices yet.</p>
            ) : (
              filtered.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition-colors hover:border-medical-200"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-800">{b.invoiceNo}</p>
                    <p className="text-xs text-slate-400">{b.patient.name}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(b.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-medical-700">₹{b.total.toFixed(2)}</p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        b.status === "paid"
                          ? "bg-medical-100 text-medical-700"
                          : b.status === "partial"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-heart-100 text-heart-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <button
                    onClick={() => setViewBill(b)}
                    className="ml-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-medical-300 hover:text-medical-600"
                    title="View / Print"
                  >
                    <Printer className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Printable invoice modal */}
      <AnimatePresence>
        {viewBill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setViewBill(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-8"
            >
              <div className="print-area">
                {/* Invoice */}
                <div className="flex items-start justify-between border-b-2 border-medical-600 pb-4">
                  <div>
                    <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-medical-700">
                      Narayani Hospital
                    </h2>
                    <p className="text-xs text-slate-500">{CLINIC.address}</p>
                    <p className="text-xs text-slate-500">Ph: {CLINIC.phoneDisplay}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase text-slate-400">Tax Invoice</p>
                    <p className="font-bold text-slate-800">{viewBill.invoiceNo}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(viewBill.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs uppercase text-slate-400">Billed To</p>
                  <p className="font-semibold text-slate-800">
                    {billPatientName(viewBill.patientId) || "Patient"}
                  </p>
                </div>

                <table className="mt-4 w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-400">
                      <th className="py-2">Description</th>
                      <th className="py-2 text-center">Qty</th>
                      <th className="py-2 text-right">Rate</th>
                      <th className="py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(viewBill.items as unknown as LineItem[]).map((it, i) => (
                      <tr key={i} className="border-b border-slate-100">
                        <td className="py-2 text-slate-700">{it.desc}</td>
                        <td className="py-2 text-center text-slate-600">{it.qty}</td>
                        <td className="py-2 text-right text-slate-600">₹{it.rate}</td>
                        <td className="py-2 text-right font-medium text-slate-800">
                          ₹{(it.qty * it.rate).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>₹{viewBill.subtotal.toFixed(2)}</span>
                  </div>
                  {viewBill.discount > 0 && (
                    <div className="flex justify-between text-slate-600">
                      <span>Discount</span>
                      <span>- ₹{viewBill.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold text-medical-700">
                    <span>Total</span>
                    <span>₹{viewBill.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Paid</span>
                    <span>₹{viewBill.paid.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-heart-600">
                    <span>Balance Due</span>
                    <span>₹{viewBill.due.toFixed(2)}</span>
                  </div>
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                  Thank you for choosing Narayani Multispeciality Hospital.
                </p>
              </div>

              <div className="mt-6 flex gap-3 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-medical-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-medical-700"
                >
                  <Printer className="h-4 w-4" /> Print
                </button>
                <button
                  onClick={() => setViewBill(null)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  <X className="h-4 w-4" /> Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
