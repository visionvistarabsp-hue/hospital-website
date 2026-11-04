import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin
  const adminEmail = process.env.ADMIN_EMAIL || "admin@narayani.com";
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash, name: "Hospital Admin", role: "admin" },
  });
  console.log("Admin ready:", admin.email);

  /*
   * Departments & doctors below are sourced from the hospital brochure
   * (provisional). Unverified facilities/services are marked
   * "(pending verification)". Doctor degrees, photos, experience and
   * consultation fees are intentionally blank/pending verification.
   */
  const departments = [
    {
      name: "Medical Unit",
      slug: "medical-unit",
      icon: "stethoscope",
      color: "#0d9488",
      description:
        "Medical consultation, Emergency medical services (pending verification), Pathology & laboratory, X-ray & diagnostic services, ECG & related investigations, Dressing & injection services, Inpatient care and patient monitoring, Ventilator & ICU-related facilities (pending verification).",
    },
    {
      name: "Physiotherapy Unit",
      slug: "physiotherapy-unit",
      icon: "activity",
      color: "#2563eb",
      description:
        "Neck and back pain management, lower back pain and joint pain care, physiotherapy for mobility-related problems, knee and joint rehabilitation, cerebral palsy-related physiotherapy, muscle rehabilitation and movement support.",
    },
    {
      name: "Surgical Unit",
      slug: "surgical-unit",
      icon: "scissors",
      color: "#dc2626",
      description:
        "General surgical procedures, Laparoscopic procedures (pending verification), Orthopaedic surgery (pending verification), Thyroid-related surgery (pending verification).",
    },
  ];

  for (const d of departments) {
    await prisma.department.upsert({
      where: { slug: d.slug },
      update: {},
      create: d,
    });
  }
  console.log("Departments seeded:", departments.length);

  // Doctors
  const allDepartments = await prisma.department.findMany();

  const doc = (slug: string) => {
    const found = allDepartments.find((d) => d.slug === slug);
    if (!found) throw new Error(`Department not found: ${slug}`);
    return found;
  };

  const opdDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const pendingVerification =
    "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Qualification and speciality details pending verification by hospital administration.";

  const doctors = [
    {
      name: "Dr. Pawan Agrawal",
      specialty: "Medicine · Heart & Diabetes Consultation",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
       image: "/images/pwanagrwal.jpeg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur. Medicine consultation covering heart and diabetes care, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Sunita Agrawal",
      specialty: "Speciality under verification",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
       image: "/images/sunita_agrwal.jpeg",
      bio: pendingVerification,
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Vikram Devpal",
      specialty: "Surgery",
      departmentId: doc("surgical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-vikram.svg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Rajendra Joshi",
      specialty: "ENT",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-priya.svg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Anurag Kumar",
      specialty: "Speciality under verification",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
       image: "/doctors/dr-rahul.svg",
      bio: pendingVerification,
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Amitav Mishra",
      specialty: "Surgery",
      departmentId: doc("surgical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-vikram.svg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Vijay Kumar",
      specialty: "ENT",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-anjali.svg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Soma Ghoshal",
      specialty: "Obstetrics & Gynaecology",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-priya.svg",
      bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Profile details pending verification.",
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Soumya Agrawal",
      specialty: "Speciality under verification",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
       image: "/doctors/dr-rahul.svg",
      bio: pendingVerification,
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
    {
      name: "Dr. Rinkal Agrawal",
      specialty: "Speciality under verification",
      departmentId: doc("medical-unit").id,
      qualification: "",
      experience: 0,
      image: "/doctors/dr-anjali.svg",
      bio: pendingVerification,
      days: opdDays,
      hoursFrom: "09:30",
      hoursTo: "14:00",
      phone: "9644142233",
    },
  ];

  for (const dr of doctors) {
    await prisma.doctor.upsert({
      where: { id: dr.name },
      update: { image: dr.image },
      create: { ...dr, id: dr.name },
    });
  }
  console.log("Doctors seeded:", doctors.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
