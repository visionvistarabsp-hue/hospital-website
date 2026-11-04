"use client";
import Link from "next/link";
import { HeartPulse, MapPin, Phone, Clock, Mail } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-medical-950 text-medical-100">
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-medical-400 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-400 to-medical-600 text-white shadow-lg">
                <HeartPulse className="h-6 w-6" />
              </span>
              <span className="leading-tight">
                <span className="block font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  Narayani
                </span>
                <span className="block text-[11px] font-medium uppercase tracking-widest text-medical-300">
                  Multispeciality
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-medical-200/80">
              {CLINIC.tagline} — medical consultation, diagnostics, physiotherapy and surgical
              care for the community of Bilaspur, Chhattisgarh.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-[family-name:var(--font-outfit)] text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-medical-200/80 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/book" className="text-sm text-medical-200/80 transition-colors hover:text-white">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Care Units */}
          <div>
            <h4 className="font-[family-name:var(--font-outfit)] text-sm font-bold uppercase tracking-wider text-white">
              Care Units
            </h4>
            <ul className="mt-5 space-y-3">
              {["Medical Unit", "Physiotherapy Unit", "Surgical Unit", "Med Sarthi Medicine Delivery"].map(
                (d) => (
                  <li key={d}>
                    <Link href="/#departments" className="text-sm text-medical-200/80 transition-colors hover:text-white">
                      {d}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[family-name:var(--font-outfit)] text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-medical-300" />
                <span className="text-sm text-medical-200/80">{CLINIC.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-medical-300" />
                <span className="text-sm text-medical-200/80">
                  <a href={`tel:+91${CLINIC.phone}`} className="hover:text-white">
                    {CLINIC.phoneDisplay}
                  </a>
                  {" · "}
                  <a href={`tel:${CLINIC.landline.replace(/-/g, "")}`} className="hover:text-white">
                    {CLINIC.landline}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-medical-300" />
                <span className="text-sm text-medical-200/80">
                  {CLINIC.opdWeekday} · {CLINIC.opdSunday}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-medical-300" />
                <a href={`mailto:${CLINIC.email}`} className="text-sm text-medical-200/80 hover:text-white">
                  {CLINIC.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-medical-200/60">
            © {new Date().getFullYear()} Narayani Multispeciality Hospital. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-medical-200/70 transition-colors hover:bg-white/5 hover:text-white"
          >
            Hospital Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
