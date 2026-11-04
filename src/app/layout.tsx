import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Narayani Multispeciality Hospital | Best Hospital in Bilaspur",
    template: "%s | Narayani Multispeciality Hospital",
  },
  description:
    "Narayani Multispeciality Hospital, Bilaspur, Chhattisgarh, provides a range of healthcare services, including medical consultation, diagnostic services, physiotherapy and surgical care.",
  keywords: [
    "Narayani Multispeciality Hospital",
    "Narayani Hospital Bilaspur",
    "hospital Bilaspur",
    "multispeciality hospital Chhattisgarh",
    "doctor Bilaspur",
    "physiotherapy Bilaspur",
  ],
  authors: [{ name: "Narayani Multispeciality Hospital" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
