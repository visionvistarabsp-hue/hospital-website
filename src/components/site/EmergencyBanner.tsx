"use client";
import { motion } from "framer-motion";
import { PhoneCall, Phone, Siren } from "lucide-react";
import { CLINIC } from "@/lib/clinic";

export default function EmergencyBanner() {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-heart-600 via-heart-500 to-medical-700 p-8 sm:p-12">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <motion.div
              className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-white/40 blur-2xl"
              animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-10 right-0 h-64 w-64 rounded-full bg-white/30 blur-2xl"
              animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
              transition={{ duration: 9, repeat: Infinity }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                <Siren className="h-9 w-9 animate-bounce-slow" />
                <span className="absolute inset-0 rounded-2xl bg-white/30 animate-pulse-ring" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-white sm:text-3xl">
                  Medical Emergency? Contact Us Now
                </h3>
                <p className="mt-2 max-w-xl text-sm text-heart-50/90 sm:text-base">
                  For emergencies or urgent care, call the hospital directly. Reach us quickly
                  for immediate medical attention.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`tel:${CLINIC.phone}`}
                className="group inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 text-left shadow-xl transition-all hover:-translate-y-0.5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-heart-100 text-heart-600 transition-colors group-hover:bg-heart-600 group-hover:text-white">
                  <PhoneCall className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-400">Call Now</span>
                  <span className="block font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
                    {CLINIC.phoneDisplay}
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl bg-white/15 px-5 py-4 text-white backdrop-blur">
                <Phone className="h-8 w-8 opacity-90" />
                <div>
                  <span className="block text-xs font-medium opacity-80">Landline</span>
                  <span className="block font-[family-name:var(--font-outfit)] text-lg font-bold">
                    {CLINIC.landline}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
