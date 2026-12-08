"use client";
import {
  Pill,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Percent,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { MED_SARTHI } from "@/lib/clinic";

export default function MedSarthi() {
  const highlights = [
    { icon: MessageCircle, title: "WhatsApp Ordering", desc: "Order medicines directly on WhatsApp at 6267312960 and get home delivery." },
    { icon: Percent, title: "Discounts 20–50%", desc: "As advertised by the service — subject to applicable terms." },
    { icon: Truck, title: "Home Delivery", desc: "Medicines delivered to your doorstep; delivery charges may apply." },
  ];

  return (
    <section id="med-sarthi" className="relative overflow-hidden bg-medical-950 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute right-1/4 top-0 h-96 w-96 rounded-full bg-medical-400 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 ring-1 ring-amber-300/20">
              <Pill className="h-3.5 w-3.5" />
              Med Sarthi
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-white sm:text-4xl">
              Medicine Delivery, <span className="text-gradient">At Your Doorstep</span>
            </h2>
            <p className="mt-4 text-medical-200/80">
              MED SARTHI — a unit of Narayani Medicos. Order medicines online and get them
              delivered to your home.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-white">
                  <h.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-lg font-bold text-white">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-medical-200/70">{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center flex-wrap gap-6 rounded-3xl bg-white/5 p-6 text-center ring-1 ring-white/10 sm:flex-row sm:text-left">
            <div className="flex items-center gap-2 text-sm text-amber-200">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Discounts subject to terms; delivery charges may apply.
            </div>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <a
                href="https://wa.me/916267312960?text=Hi%2C%20I%20would%20like%20to%20order%20medicines%20via%20Med%20Sarthi."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-600"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Order
              </a>
              {MED_SARTHI.phones.map((p) => (
                <a
                  key={p.display}
                  href={p.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-amber-500 hover:text-slate-900"
                >
                  <Phone className="h-4 w-4" />
                  {p.display}
                </a>
              ))}
              <a
                href={`mailto:${MED_SARTHI.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-amber-500 hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href={MED_SARTHI.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-amber-500 hover:text-slate-900"
              >
                <Globe className="h-4 w-4" />
                {MED_SARTHI.website}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
