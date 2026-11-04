"use server";
import { prisma } from "@/lib/db";

export type ContactResult = {
  ok: boolean;
  message: string;
};

export async function sendContactMessage(
  prev: ContactResult | undefined,
  formData: FormData
): Promise<ContactResult> {
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const email = String(formData.get("email") || "").trim() || null;
  const message = String(formData.get("message") || "").trim();

  if (!name || !phone || !message) {
    return { ok: false, message: "Please fill in all required fields." };
  }

  try {
    await prisma.contactMessage.create({
      data: { name, phone, email, message },
    });
    return { ok: true, message: "Message sent successfully! We will get back to you soon." };
  } catch (e) {
    console.error("Contact error:", e);
    return { ok: false, message: "Failed to send message. Please try again." };
  }
}
