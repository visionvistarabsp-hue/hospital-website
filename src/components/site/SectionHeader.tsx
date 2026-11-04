"use client";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  badge: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
};

export default function SectionHeader({ badge, title, subtitle, center = true, light }: Props) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${
          light ? "bg-white/10 text-medical-200" : "bg-medical-100 text-medical-700"
        }`}
      >
        {badge}
      </span>
      <h2
        className={`mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 leading-relaxed ${light ? "text-medical-100/80" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
