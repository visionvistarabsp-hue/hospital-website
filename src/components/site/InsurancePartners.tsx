"use client";
import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeader from "@/components/site/SectionHeader";
import { INSURANCE_PARTNERS } from "@/lib/clinic";

export default function InsurancePartners() {
  return (
    <section id="insurance" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          badge="Insurance & TPA"
          title={
            <>
              Cashless &amp; Insurance <span className="text-gradient">Support</span>
            </>
          }
          subtitle="We work with major insurers and TPAs to make care affordable and accessible. Empanelment status to be confirmed with hospital management — please verify eligibility before your visit."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {INSURANCE_PARTNERS.map((partner, i) => (
            <Reveal key={partner} delay={(i % 4) * 0.08}>
              <div className="flex h-full items-center gap-3 rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-medical-50/40 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical-200 hover:shadow-lg">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-100 text-medical-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold leading-snug text-slate-800">
                  {partner}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
