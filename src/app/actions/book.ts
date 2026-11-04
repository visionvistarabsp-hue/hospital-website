"use server";
import { prisma } from "@/lib/db";
import { PUBLIC_DOCTOR_NAMES } from "@/lib/site-data";
import { revalidatePath } from "next/cache";

export type BookResult = {
  ok: boolean;
  message: string;
};

export async function bookAppointment(
  prev: BookResult | undefined,
  formData: FormData
): Promise<BookResult> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const age = Number(formData.get("age") || 0);
  const gender = String(formData.get("gender") || "").trim();
  const department = String(formData.get("department") || "").trim();
  const doctorName = String(formData.get("doctor") || "").trim();
  const date = String(formData.get("date") || "");
  const time = String(formData.get("time") || "").trim();
  const reason = String(formData.get("reason") || "").trim();

  if (!name || !phone || !age || !gender || !date || !time) {
    return { ok: false, message: "Please fill in all required fields." };
  }

  try {
    const selectedDoctorName = PUBLIC_DOCTOR_NAMES.find((name) => name === doctorName);
    if (doctorName && !selectedDoctorName) {
      return { ok: false, message: "Please choose one of the available doctors." };
    }

    // Find or create patient
    let patient = await prisma.patient.findFirst({ where: { phone } });
    if (!patient) {
      patient = await prisma.patient.create({
        data: { name, phone, email: email || null, age, gender },
      });
    }

    let doctor = selectedDoctorName
      ? await prisma.doctor.findFirst({
          where: { active: true, name: selectedDoctorName },
        })
      : await prisma.doctor.findFirst({
          where: {
            active: true,
            name: { in: [...PUBLIC_DOCTOR_NAMES] },
            specialty: department,
          },
        });

    if (!doctor && !selectedDoctorName) {
      doctor = await prisma.doctor.findFirst({
        where: { active: true, name: { in: [...PUBLIC_DOCTOR_NAMES] } },
      });
    }

    if (!doctor) {
      return {
        ok: false,
        message: "Booking is temporarily unavailable. Please call +91 96441 42233 to book.",
      };
    }

    await prisma.appointment.create({
      data: {
        patientId: patient.id,
        doctorId: doctor.id,
        date: new Date(date),
        time,
        reason: reason || null,
        status: "pending",
      },
    });

    revalidatePath("/admin");
    return {
      ok: true,
      message: `Appointment requested successfully! Our team will confirm on ${phone}.`,
    };
  } catch (e) {
    console.error("Booking error:", e);
    return {
      ok: false,
      message: "Booking is temporarily offline. Please call +91 96441 42233 to book directly.",
    };
  }
}
