import "server-only";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "./db";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "dev-secret");

export type SessionPayload = {
  adminId: string;
  email: string;
  name: string;
};

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function ensureSeedAdmin() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@narayani.com";
    const existing = await prisma.admin.findUnique({ where: { email: adminEmail } });
    if (!existing) {
      const password = process.env.ADMIN_PASSWORD || "admin123";
      const passwordHash = await hashPassword(password);
      await prisma.admin.create({
        data: {
          email: adminEmail,
          passwordHash,
          name: "Hospital Admin",
          role: "admin",
        },
      });
    }
  } catch {
    // DB not reachable yet
  }
}
