"use client";
import {
  Stethoscope,
  Microscope,
  FlaskConical,
  Activity,
  Scan,
  Syringe,
  HeartPulse,
  ShieldPlus,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeader from "@/components/site/SectionHeader";

type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const services: Service[] = [
  { icon: Stethoscope, title: "Medical Consultation", desc: "OPD consultation across the hospital's medical unit." },
  { icon: Microscope, title: "Pathology & Laboratory", desc: "Diagnostic laboratory tests as listed in the brochure." },
  { icon: Scan, title: "X-Ray & Diagnostics", desc: "X-ray and related diagnostic investigations." },
  { icon: Activity, title: "ECG & Investigations", desc: "ECG and other cardiac-related investigations." },
  { icon: Syringe, title: "Dressing & Injections", desc: "Dressing and injection services at the hospital." },
  { icon: HeartPulse, title: "Inpatient Care", desc: "Inpatient care with patient monitoring." },
  { icon: ShieldPlus, title: "Surgical Care", desc: "General and related surgical procedures, as listed in the brochure." },
  { icon: FlaskConical, title: "Physiotherapy", desc: "Care for back, knee and joint pain; mobility rehabilitation." },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-medical-50/60 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          badge="Our Services"
          title={
            <>
              Comprehensive Care, <span className="text-gradient">Under One Roof</span>
            </>
          }
          subtitle="From diagnosis to recovery, every service you need for complete healthcare — delivered with the latest technology and a caring touch."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-medical-200">
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-medical-500 to-heart-500 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-50 to-medical-100 text-medical-600 transition-colors duration-300 group-hover:from-medical-600 group-hover:to-medical-500 group-hover:text-white">
                  <s.icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
