"use client";
import { useActionState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Suspense } from "react";
import { HeartPulse, Lock, Mail, AlertCircle } from "lucide-react";
import { loginAdmin, type LoginResult } from "@/app/actions/auth";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, formAction, pending] = useActionState<LoginResult | undefined, FormData>(
    loginAdmin,
    undefined
  );

  useEffect(() => {
    if (state?.ok) {
      router.replace("/admin/dashboard");
    }
  }, [state, router]);

  const expired = searchParams.get("expired");

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-medical-900 via-medical-800 to-medical-950 px-4"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-medical-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-heart-600/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md"
      >
        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-400 to-medical-600 text-white shadow-lg">
              <HeartPulse className="h-9 w-9 animate-heartbeat" />
            </div>
            <h1 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-white">
              Narayani Admin
            </h1>
            <p className="mt-1 text-sm text-medical-200/80">
              Hospital Management Login
            </p>
          </div>

          {expired && (
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-amber-500/20 p-3 text-sm text-amber-100">
              <AlertCircle className="h-5 w-5 shrink-0" />
              Your session expired. Please log in again.
            </div>
          )}

          {state && !state.ok && state.error && (
            <div className="mb-4 flex items-start gap-2 rounded-xl bg-heart-500/20 p-3 text-sm text-heart-100">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <span>{state.error}</span>
            </div>
          )}

          <form action={formAction} className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-medical-100">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-medical-300" />
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="admin@narayani.com"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-12 pr-4 text-sm text-white placeholder:text-medical-300/50 outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-500/20"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-medical-100">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-medical-300" />
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-white/10 py-3 pl-12 pr-4 text-sm text-white placeholder:text-medical-300/50 outline-none transition-all focus:border-medical-400 focus:ring-4 focus:ring-medical-500/20"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-500 to-medical-400 px-6 py-3.5 text-sm font-bold text-medical-950 shadow-lg shadow-medical-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3 text-center text-xs text-medical-200/70">
            <p>
              <span className="font-semibold text-white">Default login:</span>{" "}
              admin@narayani.com / admin123
            </p>
            <p className="mt-1">Set via ADMIN_EMAIL &amp; ADMIN_PASSWORD in .env</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
