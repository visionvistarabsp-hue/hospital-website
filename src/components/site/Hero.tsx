"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  HeartPulse,
  Stethoscope,
  PhoneCall,
  CalendarCheck,
  Cross,
  Ambulance,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { useCountUp } from "@/lib/useCountUp";
import { CLINIC } from "@/lib/clinic";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { value: n, ref } = useCountUp(value);
  return (
    <div ref={ref} className="flex flex-col">
      <span className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold text-medical-700 sm:text-3xl">
        {n}
        {suffix}
      </span>
      <span className="text-xs font-medium text-slate-500 sm:text-sm">{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-medical-50 via-white to-white pt-28 pb-16"
    >
      {/* Decorative animated blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-medical-300/30 blur-3xl animate-blob" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-heart-300/20 blur-3xl animate-blob [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl animate-blob [animation-delay:4s]" />
      </div>

      {/* Floating medical icons */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-32 z-10 hidden lg:block"
        animate={{ y: [0, -18, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl shadow-medical-600/20">
          <Stethoscope className="h-8 w-8 text-medical-600" />
        </div>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[25%] top-56 z-10 hidden lg:block"
        animate={{ y: [0, 16, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl shadow-heart-600/20">
          <Cross className="h-7 w-7 text-heart-500" />
        </div>
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[12%] bottom-40 z-10 hidden lg:block"
        animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl shadow-medical-600/20">
          <ShieldCheck className="h-7 w-7 text-medical-500" />
        </div>
      </motion.div>

      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left content */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-medical-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-medical-700 shadow-sm backdrop-blur"
          >
            <HeartPulse className="h-4 w-4 animate-heartbeat text-heart-500" />
            {CLINIC.tagline}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[family-name:var(--font-outfit)] text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Complete Care for
            <br />
            <span className="text-gradient">Your Entire Family.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            <span className="font-semibold text-medical-700">
              Narayani Multispeciality Hospital
            </span>
            , Bilaspur, Chhattisgarh, provides a range of healthcare services,
            including medical consultation, diagnostic services, physiotherapy
            and surgical care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-medical-600 to-medical-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-600/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-medical-600/40"
            >
              <CalendarCheck className="h-5 w-5 transition-transform group-hover:scale-110" />
              Book Appointment
            </Link>
            <a
              href="tel:+919644142233"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-heart-500 bg-white px-7 py-3.5 text-sm font-semibold text-heart-600 transition-all hover:-translate-y-0.5 hover:bg-heart-500 hover:text-white"
            >
              <PhoneCall className="h-5 w-5 animate-bounce-slow" />
              Call: {CLINIC.phoneDisplay}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-8 flex items-center gap-3"
          >
            <div className="flex -space-x-3">
              {["dr-rahul", "dr-anjali", "dr-vikram", "dr-priya"].map((d) => (
                <div
                  key={d}
                  className="h-11 w-11 overflow-hidden rounded-full border-2 border-white shadow-md"
                >
                  <Image
                    src={`/doctors/${d}.svg`}
                    alt="Doctor avatar"
                    width={44}
                    height={44}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="font-[family-name:var(--font-outfit)] text-sm font-bold text-slate-800">
                {CLINIC.tagline}
              </span>
              <p className="text-xs text-slate-500">
                संपूर्ण परिवार का उपचार — complete family care in Bilaspur
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200 pt-6"
          >
            <Stat value={10} suffix="+" label="Consulting Doctors" />
            <Stat value={3} suffix="" label="Care Units" />
            <Stat value={13} suffix="" label="Insurance & TPA Partners" />
          </motion.div>
        </div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:pl-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-medical-500 via-medical-300 to-heart-300 opacity-40 blur-2xl animate-blob" />
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-medical-900/20">
              <Image
                src="/narayani_hospital_front_view.png"
                alt="Narayani Multispeciality Hospital front view"
                width={720}
                height={560}
                priority
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-medical-950/60 via-transparent to-transparent" />

              {/* Hospital label */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="rounded-2xl bg-white/90 p-3 backdrop-blur">
                  <p className="font-[family-name:var(--font-outfit)] text-sm font-bold text-medical-800">
                    Narayani Multispeciality Hospital
                  </p>
                  <p className="text-xs text-slate-500">Bilaspur, Chhattisgarh</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 backdrop-blur">
                  <Ambulance className="h-7 w-7 text-heart-500" />
                </div>
              </div>
            </div>

            {/* Floating live card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-6 hidden rounded-2xl bg-white p-4 shadow-xl shadow-medical-900/10 sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-medical-100">
                  <HeartPulse className="h-6 w-6 animate-heartbeat text-medical-600" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">OPD · Mon–Sat</p>
                  <p className="font-[family-name:var(--font-outfit)] text-lg font-bold text-medical-700">
                    9:30–2 &amp; 6–8:30
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Tagline card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-24 hidden rounded-2xl bg-white p-4 shadow-xl shadow-medical-900/10 sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-heart-50">
                  <Clock className="h-6 w-6 text-heart-500" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-outfit)] text-sm font-bold text-slate-800">
                    Sunday OPD
                  </p>
                  <p className="text-xs text-slate-400">10:30 AM – 12:00 PM</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-medical-100 bg-gradient-to-r from-medical-700 via-medical-600 to-medical-700 py-3">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-8 pr-8 text-sm font-medium text-white">
              <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-medical-200" /> {CLINIC.tagline}</span>
              <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-medical-200" /> Medical Consultation</span>
              <span className="flex items-center gap-2"><Cross className="h-4 w-4 text-medical-200" /> Diagnostics &amp; ECG</span>
              <span className="flex items-center gap-2"><Stethoscope className="h-4 w-4 text-medical-200" /> Physiotherapy</span>
              <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-medical-200" /> Surgical Care</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
