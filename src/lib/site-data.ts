import { prisma } from "@/lib/db";

/*
 * Data sourced from the hospital brochure (provisional).
 * Fields without verified information are intentionally left empty
 * and are hidden gracefully in the UI.
 * Some facilities/services are marked "(pending verification)" per
 * hospital management's confirmation requirements.
 */
const fallbackDepartments = [
  {
    id: "fb-d1",
    name: "Medical Unit",
    slug: "medical-unit",
    description:
      "Medical consultation, Emergency medical services (pending verification), Pathology & laboratory, X-ray & diagnostic services, ECG & related investigations, Dressing & injection services, Inpatient care and patient monitoring, Ventilator & ICU-related facilities (pending verification).",
    icon: "stethoscope",
    color: "#0d9488",
  },
  {
    id: "fb-d2",
    name: "Physiotherapy Unit",
    slug: "physiotherapy-unit",
    description:
      "Neck and back pain management, lower back pain and joint pain care, physiotherapy for mobility-related problems, knee and joint rehabilitation, cerebral palsy-related physiotherapy, muscle rehabilitation and movement support.",
    icon: "activity",
    color: "#2563eb",
  },
  {
    id: "fb-d3",
    name: "Surgical Unit",
    slug: "surgical-unit",
    description:
      "General surgical procedures, Laparoscopic procedures (pending verification), Orthopaedic surgery (pending verification), Thyroid-related surgery (pending verification).",
    icon: "scissors",
    color: "#dc2626",
  },
];

export const PUBLIC_DOCTOR_NAMES = ["Dr. Pawan Agrawal", "Dr. Sunita Agrawal"] as const;

const fallbackDoctors = [
  {
    id: "fb-dr1",
    name: "Dr. Pawan Agrawal",
    specialty: "Medicine · Heart & Diabetes Consultation",
    qualification: "",
    experience: 0,
    image: "/images/pwanagrwal.jpeg",
    bio: "Consults at Narayani Multispeciality Hospital, Bilaspur. Medicine consultation covering heart and diabetes care, as listed in the hospital brochure. Profile details pending verification.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    hoursFrom: "09:30",
    hoursTo: "14:00",
  },
  {
    id: "fb-dr2",
    name: "Dr. Sunita Agrawal",
    specialty: "Speciality under verification",
    qualification: "",
    experience: 0,
    image: "/images/sunita_agrwal.jpeg",
    bio: "Consults at Narayani Multispeciality Hospital, Bilaspur, as listed in the hospital brochure. Qualification and speciality details pending verification by hospital administration.",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    hoursFrom: "09:30",
    hoursTo: "14:00",
  },
];

export async function getDepartments() {
  try {
    const deps = await prisma.department.findMany({
      select: { id: true, name: true, slug: true, description: true, icon: true, color: true },
      orderBy: { name: "asc" },
    });
    if (deps.length > 0) return deps;
    return fallbackDepartments;
  } catch {
    return fallbackDepartments;
  }
}

export async function getDoctors(includeDepartment = false) {
  try {
    const docs = await prisma.doctor.findMany({
      where: { active: true, name: { in: [...PUBLIC_DOCTOR_NAMES] } },
      select: {
        id: true,
        name: true,
        specialty: true,
        qualification: true,
        experience: true,
        image: true,
        bio: true,
        days: true,
        hoursFrom: true,
        hoursTo: true,
        ...(includeDepartment ? { department: { select: { id: true, name: true } } } : {}),
      },
      orderBy: { name: "asc" },
    });
    if (docs.length > 0) return docs;
    return fallbackDoctors;
  } catch {
    return fallbackDoctors;
  }
}
