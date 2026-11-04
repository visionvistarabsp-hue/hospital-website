"use server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { startOfDay, startOfNextDay } from "@/lib/dates";
import { canTransition, nextTokenNumber } from "@/lib/queue";

export type ActionResult = { ok: boolean; error?: string };

async function guard() {
  try {
    await requireAdmin();
  } catch {
    redirect("/admin");
  }
}

/* ---------------- Patients ---------------- */

export async function addPatient(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim() || null;
    const age = Number(formData.get("age") || 0);
    const gender = String(formData.get("gender") || "").trim();
    const address = String(formData.get("address") || "").trim() || null;
    const bloodGroup = String(formData.get("bloodGroup") || "").trim() || null;

    if (!name || !phone) return { ok: false, error: "Name and phone are required." };

    await prisma.patient.create({
      data: { name, phone, email, age, gender, address, bloodGroup },
    });
    revalidatePath("/admin/patients");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to add patient. Check database connection." };
  }
}

export async function updatePatient(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim() || null;
    const age = Number(formData.get("age") || 0);
    const gender = String(formData.get("gender") || "").trim();
    const address = String(formData.get("address") || "").trim() || null;
    const bloodGroup = String(formData.get("bloodGroup") || "").trim() || null;

    await prisma.patient.update({
      where: { id },
      data: { name, phone, email, age, gender, address, bloodGroup },
    });
    revalidatePath("/admin/patients");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to update patient." };
  }
}

export async function deletePatient(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    await prisma.patient.delete({ where: { id } });
    revalidatePath("/admin/patients");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to delete patient." };
  }
}

/* ---------------- Appointments ---------------- */

export async function updateAppointmentStatus(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    const status = String(formData.get("status") || "");
    await prisma.appointment.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin/appointments");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to update appointment." };
  }
}

export async function deleteAppointment(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    await prisma.appointment.delete({ where: { id } });
    revalidatePath("/admin/appointments");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to delete appointment." };
  }
}

/* ---------------- Billing ---------------- */

export async function createBill(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const patientId = String(formData.get("patientId") || "");
    const discount = Number(formData.get("discount") || 0);
    const paid = Number(formData.get("paid") || 0);

    const descs = formData.getAll("desc") as string[];
    const qty = (formData.getAll("qty") as string[]).map((q) => Number(q) || 1);
    const rates = (formData.getAll("rate") as string[]).map((r) => Number(r) || 0);

    const items = descs
      .map((desc, i) => ({ desc, qty: qty[i] || 1, rate: rates[i] || 0, amount: (qty[i] || 1) * (rates[i] || 0) }))
      .filter((it) => it.desc && it.rate > 0);

    if (items.length === 0) return { ok: false, error: "Add at least one bill item." };

    const subtotal = items.reduce((s, it) => s + it.amount, 0);
    const total = Math.max(0, subtotal - discount);
    const due = Math.max(0, total - paid);
    const status = due <= 0 ? "paid" : paid > 0 ? "partial" : "unpaid";

    const count = await prisma.bill.count();
    const invoiceNo = `NH-${String(count + 1).padStart(4, "0")}-${new Date().getFullYear()}`;

    await prisma.bill.create({
      data: { invoiceNo, patientId, items, subtotal, discount, total, paid, due, status },
    });

    revalidatePath("/admin/billing");
    return { ok: true, error: invoiceNo };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to create bill." };
  }
}

/* ---------------- OPD Register ---------------- */

export async function addVisit(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const patientId = String(formData.get("patientId") || "");
    const doctorId = String(formData.get("doctorId") || "") || null;
    const diagnosis = String(formData.get("diagnosis") || "").trim() || null;
    const treatment = String(formData.get("treatment") || "").trim() || null;
    const fees = Number(formData.get("fees") || 0);

    await prisma.visit.create({
      data: { patientId, doctorId, diagnosis, treatment, fees },
    });
    revalidatePath("/admin/opd");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to add visit." };
  }
}

export async function deleteVisit(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    await prisma.visit.delete({ where: { id } });
    revalidatePath("/admin/opd");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to delete visit." };
  }
}

/* ---------------- OPD Queue ---------------- */

async function createToken(
  tx: Prisma.TransactionClient,
  doctorId: string,
  extra: { patientId: string; source: "walkin" | "booked"; appointmentId?: string }
) {
  const now = new Date();
  const existing = await tx.oPDToken.findMany({
    where: { doctorId, date: { gte: startOfDay(now), lt: startOfNextDay(now) } },
    select: { number: true },
  });
  return tx.oPDToken.create({
    data: {
      ...extra,
      doctorId,
      number: nextTokenNumber(existing.map((e) => e.number)),
    },
  });
}

export async function issueWalkIn(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const doctorId = String(formData.get("doctorId") || "");
    const patientId = String(formData.get("patientId") || "");
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const age = Number(formData.get("age") || 0);
    const gender = String(formData.get("gender") || "").trim();

    if (!doctorId) return { ok: false, error: "Select a doctor." };
    if (!patientId && (!name || !phone)) return { ok: false, error: "Patient name and phone are required." };

    await prisma.$transaction(async (tx) => {
      let patient = patientId ? await tx.patient.findUnique({ where: { id: patientId } }) : null;
      if (!patient) {
        patient = await tx.patient.create({
          data: { name, phone, age, gender, bloodGroup: null, address: null },
        });
      }
      await createToken(tx, doctorId, { patientId: patient.id, source: "walkin" });
    });

    revalidatePath("/admin/queue");
    revalidatePath("/admin/patients");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to issue token." };
  }
}

export async function checkInAppointment(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const appointmentId = String(formData.get("appointmentId") || "");
    if (!appointmentId) return { ok: false, error: "Select an appointment." };

    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: { patient: { select: { id: true } } },
    });
    if (!appointment) return { ok: false, error: "Appointment not found." };

    const alreadyCheckedIn = await prisma.oPDToken.findFirst({
      where: { appointmentId: appointment.id },
    });
    if (alreadyCheckedIn) return { ok: false, error: "This appointment is already checked in." };

    await prisma.$transaction(async (tx) => {
      await createToken(tx, appointment.doctorId, {
        patientId: appointment.patient.id,
        source: "booked",
        appointmentId: appointment.id,
      });
      await tx.appointment.update({ where: { id: appointment.id }, data: { status: "confirmed" } });
    });

    revalidatePath("/admin/queue");
    revalidatePath("/admin/appointments");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to check in appointment." };
  }
}

export async function updateTokenStatus(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    const to = String(formData.get("status") || "");

    const token = await prisma.oPDToken.findUnique({
      where: { id },
      include: { visit: { select: { id: true } } },
    });
    if (!token) return { ok: false, error: "Token not found." };
    if (!canTransition(token.status as never, to as never)) {
      return { ok: false, error: `Cannot move token from ${token.status} to ${to}.` };
    }
    if (to === "completed" && token.visit) return { ok: false, error: "Token already completed." };

    const data: { calledAt?: Date; completedAt?: Date } = {};
    if (to === "called" && !token.calledAt) data.calledAt = new Date();
    if (to === "completed") data.completedAt = new Date();

    await prisma.oPDToken.update({ where: { id }, data: { status: to, ...data } });
    revalidatePath("/admin/queue");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to update token." };
  }
}

export async function completeToken(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    const diagnosis = String(formData.get("diagnosis") || "").trim() || null;
    const treatment = String(formData.get("treatment") || "").trim() || null;
    const fees = Math.max(0, Number(formData.get("fees") || 0));

    if (!id) return { ok: false, error: "Token not found." };

    await prisma.$transaction(async (tx) => {
      const token = await tx.oPDToken.findUnique({
        where: { id },
        include: { visit: { select: { id: true } } },
      });
      if (!token) throw new Error("Token not found.");
      if (!canTransition(token.status as never, "completed")) {
        throw new Error(`Cannot complete token in state ${token.status}.`);
      }
      if (token.visit) throw new Error("Token already completed.");

      await tx.visit.create({
        data: { patientId: token.patientId, doctorId: token.doctorId, diagnosis, treatment, fees, tokenId: token.id },
      });
      await tx.oPDToken.update({ where: { id }, data: { status: "completed", completedAt: new Date() } });
    });

    revalidatePath("/admin/queue");
    revalidatePath("/admin/opd");
    revalidatePath("/admin/dashboard");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: e instanceof Error ? e.message : "Failed to complete token." };
  }
}

export async function deleteToken(prev: ActionResult | undefined, formData: FormData): Promise<ActionResult> {
  await guard();
  try {
    const id = String(formData.get("id") || "");
    const token = await prisma.oPDToken.findUnique({
      where: { id },
      include: { visit: { select: { id: true } } },
    });
    if (!token) return { ok: false, error: "Token not found." };
    if (token.visit) return { ok: false, error: "Can't delete a token with a completed visit." };

    await prisma.oPDToken.delete({ where: { id } });
    revalidatePath("/admin/queue");
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Failed to delete token." };
  }
}
