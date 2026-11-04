"use client";
import SectionHeader from "@/components/site/SectionHeader";
import DoctorsGrid from "@/components/site/DoctorsGrid";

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

export default function DoctorsSection({ doctors }: { doctors: Doctor[] }) {
  return (
    <section
      id="doctors"
      className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-medical-950 to-slate-900 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[32rem] w-[32rem] rounded-full bg-medical-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          light
          badge="Meet Our Doctors"
          title={
            <>
              Meet Your Care Team,{" "}
              <span className="bg-gradient-to-r from-medical-300 via-cyan-300 to-teal-200 bg-clip-text text-transparent">
                Here for You
              </span>
            </>
          }
          subtitle="Personalised care from the doctors at Narayani Multispeciality Hospital, Bilaspur. Choose a doctor and book your appointment."
        />
        <div className="mt-10 sm:mt-14">
          <DoctorsGrid doctors={doctors} />
        </div>
      </div>
    </section>
  );
}
