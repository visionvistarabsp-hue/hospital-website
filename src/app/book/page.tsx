import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Phone, MapPin, Stethoscope } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import BookingForm from "@/components/site/BookingForm";
import { getDepartments, getDoctors } from "@/lib/site-data";
import { CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book an appointment online at Narayani Multispeciality Hospital, Bilaspur. Select your department, doctor and preferred time.",
};

export default async function BookPage() {
  const [departments, doctors] = await Promise.all([getDepartments(), getDoctors()]);

  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-gradient-to-b from-medical-50 via-white to-white pt-32 pb-20">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-medical-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-56 h-72 w-72 rounded-full bg-heart-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-medical-600"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            {/* Left info */}
            <div>
              <span className="inline-block rounded-full bg-medical-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-medical-700">
                Online Booking
              </span>
              <h1 className="mt-4 font-[family-name:var(--font-outfit)] text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Book Your <span className="text-gradient">Appointment</span> Today
              </h1>
              <p className="mt-4 max-w-lg leading-relaxed text-slate-600">
                Schedule a consultation with our specialist doctors in minutes. Fill in the form and
                our front desk will confirm your appointment.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Clock,
                    title: "OPD Hours",
                    desc: `${CLINIC.opdWeekday} · ${CLINIC.opdSunday}`,
                    color: "bg-medical-100 text-medical-600",
                  },
                  {
                    icon: Phone,
                    title: "Call to Book",
                    desc: CLINIC.phoneDisplay,
                    href: `tel:+91${CLINIC.phone}`,
                    color: "bg-heart-100 text-heart-600",
                  },
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    desc: CLINIC.addressShort,
                    href: CLINIC.mapLink,
                    external: true,
                    color: "bg-blue-100 text-blue-600",
                  },
                ].map((c) => (
                  <a
                    key={c.title}
                    href={c.href ?? "#"}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/80 p-4 backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.color}`}>
                      <c.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{c.title}</p>
                      <p className="text-sm text-slate-500">{c.desc}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-2xl bg-medical-50 p-4">
                <Stethoscope className="h-6 w-6 text-medical-600" />
                <p className="text-sm text-medical-800">
                  <span className="font-semibold">No waiting room hassle.</span> We confirm your
                  slot in advance so your visit is quick and smooth.
                </p>
              </div>
            </div>

            {/* Right form */}
            <div>
              <BookingForm departments={departments} doctors={doctors} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
