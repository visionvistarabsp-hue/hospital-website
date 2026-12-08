"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { HeartPulse, Menu, X, Phone, Clock } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top notice bar */}
      <div className="bg-medical-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-medical-300" />
              <span className="hidden sm:inline">{CLINIC.opdShort}</span>
              <span className="sm:hidden">OPD timings</span>
            </span>
            <span className="hidden items-center gap-1.5 md:flex">
              <HeartPulse className="h-3.5 w-3.5 animate-heartbeat text-heart-400" />
              <span>Narayani Multispeciality Hospital · Bilaspur</span>
            </span>
          </div>
          <a
            href={`tel:${CLINIC.phone}`}
            className="flex items-center gap-1.5 whitespace-nowrap font-semibold text-medical-200 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {CLINIC.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "glass shadow-lg shadow-medical-900/10"
            : "bg-white/60"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-lg shadow-medical-600/30">
              <HeartPulse className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              <span className="absolute inset-0 rounded-2xl bg-medical-500 opacity-30 animate-pulse-ring" />
            </span>
            <span className="leading-tight">
              <span className="block font-[family-name:var(--font-outfit)] text-base font-bold tracking-tight text-medical-900 sm:text-lg">
                Narayani
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-widest text-medical-600">
                Multispeciality
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium text-slate-700 transition-colors hover:bg-medical-50 hover:text-medical-700 xl:px-3.5 xl:text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden rounded-full bg-gradient-to-r from-medical-600 to-medical-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-medical-600/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-medical-600/40 sm:inline-flex"
            >
              Book Appointment
            </Link>
            <Link
              href="/admin"
              className="hidden rounded-full border border-medical-200 px-4 py-2.5 text-sm font-semibold text-medical-700 transition-colors hover:bg-medical-50 xl:inline-flex"
            >
              Admin
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-medical-50 hover:text-medical-700"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex gap-3 pt-2">
                  <Link
                    href="/book"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Book Appointment
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-xl border border-medical-200 px-4 py-3 text-center text-sm font-semibold text-medical-700"
                  >
                    Admin
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
