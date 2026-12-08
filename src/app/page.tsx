import { getDepartments, getDoctors } from "@/lib/site-data";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import DepartmentsSection from "@/components/site/DepartmentsSection";
import DoctorsSection from "@/components/site/DoctorsSection";
import Services from "@/components/site/Services";
import InsurancePartners from "@/components/site/InsurancePartners";
import FacilitiesGallery from "@/components/site/FacilitiesGallery";
import MedSarthi from "@/components/site/MedSarthi";
import EmergencyBanner from "@/components/site/EmergencyBanner";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export const dynamic = "force-static";

export default async function Home() {
  const [departments, doctors] = await Promise.all([getDepartments(), getDoctors()]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <DepartmentsSection departments={departments} />
        <DoctorsSection doctors={doctors} />
        <FacilitiesGallery />
        <MedSarthi />
        <InsurancePartners />
        <EmergencyBanner />
        <section
          id="health-related-videos"
          className="scroll-mt-28 bg-gradient-to-b from-white to-medical-50/60 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
            <span className="inline-flex rounded-full bg-medical-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-medical-700">
              Coming Soon
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Health Related Videos
            </h2>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
