import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Mastering Contract Drafting & Freelancing — 6-Month Expert Course | Lawctopus Law School",
  description:
    "A 6-month live expert course: 54 live sessions, 24+ agreements, freelancing on Upwork & Fiverr, and AI for lawyers. Money-back guarantee.",
  openGraph: {
    title: "Mastering Contract Drafting & Freelancing",
    description: "Become an expert contract draftsperson and earn through freelancing. By Lawctopus Law School.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
