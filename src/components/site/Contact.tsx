"use client";
import { useActionState } from "react";
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC } from "@/lib/clinic";
import { sendContactMessage, type ContactResult } from "@/app/actions/contact";

export default function Contact() {
  const [state, formAction, pending] = useActionState<ContactResult | undefined, FormData>(sendContactMessage, undefined);

  const infoCards = [
    { icon: MapPin, title: "Visit Us", lines: [CLINIC.addressShort], href: CLINIC.mapLink, external: true },
    { icon: Phone, title: "Call Us", lines: [CLINIC.phoneDisplay, CLINIC.landlineDisplay], href: `tel:+91${CLINIC.phone}` },
    { icon: Clock, title: "OPD Hours", lines: [CLINIC.opdWeekday, CLINIC.opdSunday] },
    { icon: Mail, title: "Email", lines: [CLINIC.email], href: `mailto:${CLINIC.email}` },
  ];

  return (
    <section id="contact" className="bg-gradient-to-b from-white to-medical-50/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader badge="Contact Us" title={<>Get in Touch With <span className="text-gradient">Narayani</span></>} subtitle="Visit us, call us, or send a message — our team is always ready to help with your healthcare needs." />
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.1}>
                  <a href={c.href ?? "#"} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener noreferrer" : undefined} className="flex h-full flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-medical-200 hover:shadow-lg">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-medical-100 text-medical-600"><c.icon className="h-5 w-5" /></div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{c.title}</p>
                      {c.lines.map((l) => (<p key={l} className="mt-0.5 text-sm font-medium text-slate-800">{l}</p>))}
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.2}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
              <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-slate-900">Send Us a Message</h3>
              <p className="mt-1 text-sm text-slate-500">Fill in the form and our front desk will reach out to you shortly.</p>
              {state?.ok ? (
                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl bg-medical-50 py-12 text-center">
                  <CheckCircle2 className="h-14 w-14 text-medical-500" />
                  <p className="mt-4 font-[family-name:var(--font-outfit)] text-lg font-bold text-medical-700">Message Sent!</p>
                  <p className="mt-1 text-sm text-slate-500">{state.message}</p>
                </div>
              ) : (
                <form className="mt-6 space-y-4" action={formAction}>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Full Name</label>
                    <input required name="name" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-medical-400 focus:ring-2 focus:ring-medical-100" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Phone Number</label>
                    <input required type="tel" name="phone" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-medical-400 focus:ring-2 focus:ring-medical-100" placeholder="Your phone" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Email (optional)</label>
                    <input type="email" name="email" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-medical-400 focus:ring-2 focus:ring-medical-100" placeholder="Your email" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">Message</label>
                    <textarea required rows={4} name="message" className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-colors focus:border-medical-400 focus:ring-2 focus:ring-medical-100" placeholder="How can we help you?" />
                  </div>
                  {state && !state.ok && <p className="text-sm text-red-600">{state.message}</p>}
                  <button type="submit" disabled={pending} className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-medical-600 to-medical-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60">
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    {pending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}