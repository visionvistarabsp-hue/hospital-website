"use client";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const facilities = [
  { src: "/images/emergency_ward.jpeg", title: "Emergency Ward" },
  { src: "/images/icu.jpeg", title: "ICU" },
  { src: "/images/labour_room.jpeg", title: "Labour Room" },
  { src: "/images/lift.jpeg", title: "Lift" },
  { src: "/images/medical.jpeg", title: "Medical Ward" },
  { src: "/images/operation_therater.jpeg", title: "Operation Theatre" },
  { src: "/images/ph-room.jpeg", title: "Pharmacy Room" },
  { src: "/images/private_room.jpeg", title: "Private Room" },
];

export default function FacilitiesGallery() {
  return (
    <section id="facilities" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-block rounded-full bg-medical-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-medical-700">
              Our Facilities
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Inside Narayani Hospital
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              A glimpse of our wards, ICU, operation theatre and patient rooms.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={f.src}
                    alt={f.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent p-4">
                  <p className="font-[family-name:var(--font-outfit)] text-sm font-bold text-white">
                    {f.title}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}