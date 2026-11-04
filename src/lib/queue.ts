export type TokenStatus = "waiting" | "called" | "in_consultation" | "completed" | "cancelled";

export const TOKEN_STATUSES: TokenStatus[] = [
  "waiting",
  "called",
  "in_consultation",
  "completed",
  "cancelled",
];

export type SlipInput = {
  hospitalName: string;
  patientName: string;
  doctorName: string;
  tokenNumber: number;
  position?: number;
  done?: boolean;
};

const FORWARD: Record<TokenStatus, TokenStatus | null> = {
  waiting: "called",
  called: "in_consultation",
  in_consultation: "completed",
  completed: null,
  cancelled: null,
};

export function canTransition(from: TokenStatus, to: TokenStatus): boolean {
  if (to === "cancelled") {
    return from === "waiting" || from === "called" || from === "in_consultation";
  }
  return FORWARD[from] === to;
}

export function buildSlipMessage(input: SlipInput): string {
  const lines = [input.hospitalName];
  if (input.done) {
    lines.push("Consultation complete", "");
    lines.push("Patient: " + input.patientName);
    lines.push("Doctor: " + input.doctorName);
  } else {
    lines.push(`OPD Token ${input.tokenNumber}`, "");
    lines.push("Patient: " + input.patientName);
    lines.push("Doctor: " + input.doctorName);
    if (input.position != null) {
      lines.push("Position in queue: " + input.position);
    }
    lines.push("Please wait for your turn.");
  }
  lines.push("Thank you for visiting.");
  return lines.join("\n");
}

export function nextTokenNumber(existingNumbers: number[]): number {
  if (existingNumbers.length === 0) return 1;
  return Math.max(...existingNumbers) + 1;
}

export function whatsAppLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}