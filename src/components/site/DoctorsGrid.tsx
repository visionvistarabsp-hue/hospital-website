"use client";
import { CalendarCheck, CalendarDays, Clock3, PhoneCall, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC } from "@/lib/clinic";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: number;
  image: string;
  bio: string;
  days: string[];
  hoursFrom: string;
  hoursTo: string;
};

export default function DoctorsGrid({ doctors }: { doctors: Doctor[] }) {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2 lg:gap-8">
      {doctors.map((doc, i) => {
        const initials = doc.name
          .replace(/^Dr\.\s*/, "")
          .split(/\s+/)
          .map((part) => part[0])
          .slice(0, 2)
          .join("");
        const accent =
          i % 2 === 0
            ? {
                ring: "from-medical-400 to-cyan-300",
                badge: "bg-medical-500/15 text-medical-200 border-medical-400/30",
                button: "from-medical-500 to-cyan-400",
                glow: "bg-medical-500/30",
              }
            : {
                ring: "from-blue-400 to-teal-300",
                badge: "bg-blue-500/15 text-blue-200 border-blue-400/30",
                button: "from-blue-500 to-teal-400",
                glow: "bg-blue-500/30",
              };

        return (
          <Reveal key={doc.id} delay={i * 0.12}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-1 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.07]">
              <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${accent.glow} blur-3xl`} />
              <div className="relative grid h-full gap-0 sm:grid-cols-[0.78fr_1.22fr]">
                <div className="relative flex flex-col items-center justify-center gap-4 border-b border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 sm:border-b-0 sm:border-r sm:p-7">
                  <div className={`relative h-28 w-28 rounded-full bg-gradient-to-br ${accent.ring} p-[3px] shadow-lg shadow-black/30 sm:h-32 sm:w-32`}>
                    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-900">
                      {doc.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={doc.image} alt={doc.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="font-[family-name:var(--font-outfit)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                          {initials}
                        </span>
                      )}
                    </div>
                    <span className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-slate-900 bg-white text-medical-700 shadow-lg">
                      <Stethoscope className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="font-[family-name:var(--font-outfit)] text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      Narayani Hospital
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-outfit)] text-3xl font-bold text-white/15">
                      0{i + 1}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col p-6 sm:p-7">
                  <span className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${accent.badge}`}>
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    Available for consultation
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-extrabold leading-tight text-white sm:text-[1.7rem]">
                    {doc.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-medical-300">{doc.specialty}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{doc.bio}</p>

                  <div className="my-5 h-px bg-white/10" />

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 text-sm text-white/70">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-medical-300" />
                      <span>{doc.days.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-white/70">
                      <Clock3 className="h-4 w-4 shrink-0 text-medical-300" />
                      <span>
                        {doc.hoursFrom}–{doc.hoursTo}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto flex gap-3 pt-6">
                    <a href="/book" className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${accent.button} px-4 py-3 text-sm font-bold text-white shadow-lg shadow-black/30 transition-all hover:shadow-xl hover:brightness-110`}>
                      <CalendarCheck className="h-4 w-4" />
                      Book appointment
                    </a>
                    <a href={`tel:${CLINIC.phone}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/70 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white" aria-label={`Call to book with ${doc.name}`}>
                      <PhoneCall className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}