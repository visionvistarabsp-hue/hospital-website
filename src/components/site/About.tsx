"use client";
import { CheckCircle2, HeartPulse, Stethoscope, Activity, Pill } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC } from "@/lib/clinic";

const features = ["Medical consultation & diagnostics (X-ray, ECG, pathology)", "Physiotherapy services", "General & related surgical care", "Narayani Medicos & Med Sarthi medicine delivery"];
const cards = [
  { icon: Stethoscope, title: "Medical Unit", desc: "Consultation, pathology, X-ray, ECG, dressing & injection services and inpatient care.", color: "from-medical-400 to-cyan-400", glow: "bg-medical-500/20" },
  { icon: Activity, title: "Physiotherapy Unit", desc: "Care for neck, back, knee and joint pain, mobility rehabilitation and cerebral palsy physiotherapy.", color: "from-blue-400 to-teal-400", glow: "bg-blue-500/20" },
  { icon: HeartPulse, title: "Surgical Unit", desc: "General surgical procedures, with laparoscopic and thyroid surgery as listed in the brochure (pending verification).", color: "from-rose-400 to-pink-500", glow: "bg-rose-500/20" },
  { icon: Pill, title: "Med Sarthi", desc: "A unit of Narayani Medicos — online medicine delivery with app-based ordering. Discounts as advertised, terms apply.", color: "from-amber-400 to-orange-500", glow: "bg-amber-500/20" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-medical-950 to-slate-900 py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[32rem] w-[32rem] rounded-full bg-medical-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-medical-200">About Us</span>
            <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Caring for the Community of{" "}
              <span className="bg-gradient-to-r from-medical-300 via-cyan-300 to-teal-200 bg-clip-text text-transparent">Bilaspur &amp; Beyond</span>
            </h2>
            <p className="mt-5 leading-relaxed text-white/70">Narayani Multispeciality Hospital, Bilaspur, Chhattisgarh, provides a range of healthcare services, including medical consultation, diagnostic services, physiotherapy and surgical care — serving the community of Bilaspur with dignity and care.</p>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {features.map((f, i) => (
              <Reveal key={f} delay={i * 0.1}>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white/80 backdrop-blur">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-medical-300" />{f}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.07]">
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${c.glow} blur-2xl`} />
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-white shadow-lg shadow-black/30`}>
                  <c.icon className="h-6 w-6 transition-transform group-hover:scale-110" />
                </div>
                <h3 className="font-[family-name:var(--font-outfit)] font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-6 py-4 text-center backdrop-blur">
              <p className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-white">{CLINIC.tagline}</p>
              <p className="text-xs font-medium text-white/60">Care for the entire family</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-6 py-4 text-center backdrop-blur">
              <p className="font-[family-name:var(--font-outfit)] text-sm font-bold text-white">10+ Consulting Doctors</p>
              <p className="text-xs text-white/60">As listed in the brochure</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}