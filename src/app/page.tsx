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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
