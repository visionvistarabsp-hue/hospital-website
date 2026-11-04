"use client";
import {
  Stethoscope,
  HeartPulse,
  Bone,
  Baby,
  Droplet,
  Sparkles,
  Smile,
  Brain,
  Activity,
  Ambulance,
  Scissors,
  Pill,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type Department = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
};

const iconMap: Record<string, LucideIcon> = {
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  bone: Bone,
  baby: Baby,
  "baby-bottle": Droplet,
  sparkles: Sparkles,
  smile: Smile,
  brain: Brain,
  activity: Activity,
  ambulance: Ambulance,
  scissors: Scissors,
  pill: Pill,
};

export default function DepartmentsGrid({ departments }: { departments: Department[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {departments.map((d, i) => {
        const Icon = iconMap[d.icon] ?? Activity;
        return (
          <Reveal key={d.id} delay={(i % 3) * 0.1}>
            <div
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/15"
            >
              {/* Top accent bar */}
              <div
                className="absolute left-0 top-0 h-1 w-full transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, ${d.color}, ${d.color}80)` }}
              />

              {/* Icon badge */}
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                style={{ background: `linear-gradient(135deg, ${d.color}, ${d.color}cc)` }}
              >
                <Icon className="h-8 w-8" />
              </div>

              {/* Title */}
              <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-slate-900">
                {d.name}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-slate-500 line-clamp-3">
                {d.description}
              </p>

              {/* Footer link */}
              <div className="mt-auto pt-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: d.color }}>
                  <span className="h-2 w-2 animate-heartbeat rounded-full" style={{ backgroundColor: d.color }} />
                  <a href="/book" className="group-hover:underline">Book Consultation</a>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
