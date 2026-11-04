"use client";
import SectionHeader from "@/components/site/SectionHeader";
import DepartmentsGrid from "@/components/site/DepartmentsGrid";

type Department = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
};

export default function DepartmentsSection({ departments }: { departments: Department[] }) {
  return (
    <section id="departments" className="bg-slate-50/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          badge="Our Care Units"
          title={
            <>
              Specialized Units, <span className="text-gradient">Complete Care</span>
            </>
          }
          subtitle="Our care units as listed in the hospital brochure. Some listed services are pending verification — please confirm with the hospital before your visit."
        />
        <div className="mt-14">
          <DepartmentsGrid departments={departments} />
        </div>
      </div>
    </section>
  );
}
