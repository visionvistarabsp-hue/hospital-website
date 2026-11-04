"use server";
import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/auth";
import { createSession, destroySession } from "@/lib/session";
import { redirect } from "next/navigation";

export type LoginResult = {
  ok: boolean;
  error?: string;
};

export async function loginAdmin(
  prev: LoginResult | undefined,
  formData: FormData
): Promise<LoginResult> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { ok: false, error: "Please enter email and password." };
  }

  try {
    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin) {
      return { ok: false, error: "Invalid email or password." };
    }
    const valid = await verifyPassword(password, admin.passwordHash);
    if (!valid) {
      return { ok: false, error: "Invalid email or password." };
    }
    await prisma.admin.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
    });
    await createSession({ adminId: admin.id, email: admin.email, name: admin.name });
    return { ok: true };
  } catch (e) {
    console.error("Login error:", e);
    return {
      ok: false,
      error:
        "Could not connect to the database. Make sure your Neon DATABASE_URL is configured and the database is seeded.",
    };
  }
}

export async function logoutAdmin(): Promise<void> {
  await destroySession();
  redirect("/admin");
}
