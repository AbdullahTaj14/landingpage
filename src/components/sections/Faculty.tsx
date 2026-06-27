"use client";

import type { CSSProperties } from "react";
import { Surface } from "@/components/physics/Surface";

const faculty = [
  {
    n: "Shashank Sardesai",
    r: "Co-Founder, EverTrust Legal · Ex Wadia Ghandy, HSA, Khaitan Legal",
    b: "University of Pune (2018). Independent Litigator and Company Secretary. Diploma in International Business Laws & Cyber Laws.",
  },
  {
    n: "Akanksha Mishra",
    r: "Head, Lawctopus Law School",
    b: "SLS Pune (2018), LLM Constitutional Law (Gold Medal). Practicing at Bombay HC, Nagpur Bench. 96.5/100 avg learner rating.",
  },
  {
    n: "Pranjal Doshi",
    r: "Associate, Walker Morris LLP (UK) · Ex Trilegal, Khaitan & Co.",
    b: "HNLU (2018), Corporate Law at Cambridge (2019). M&A and private equity specialist.",
  },
  {
    n: "Arunima Jha",
    r: "Head Legal Counsel, Omnicom Media Group",
    b: "10+ years. Ex BookMyShow, K Raheja Corp. LLM Business & Corporate Law, Mumbai University.",
  },
  {
    n: "Adv. Jaibatruka Mohanta",
    r: "Advocate · Research Associate, CEERA NLSIU",
    b: "Advises Government of India on criminal law reforms. Teaches Advanced Contracts at NLSIU.",
  },
  {
    n: "H. B Keshava",
    r: "Managing Attorney, Baskaran and Associates",
    b: "UPES Dehradun. BSc Cognitive Psychology. IPR advisory & practice. Guest faculty, New Law College Pune.",
  },
  {
    n: "Gourav Mohanty",
    r: "Advocate, Bombay HC · Ex Senior Associate, SAM & Co.",
    b: "Gold medalist, Symbiosis Law (2016). Ram Jethmalani Scholar. 2nd Prize, Linklaters NSLR Contract Drafting.",
  },
  {
    n: "Anup Menon V",
    r: "Senior Legal Counsel, C. Mohanram & Associates · Top-Rated Upwork Freelancer",
    b: "Rank holder, KSLU. LLM Corporate Laws. Advises clients across India and the USA.",
  },
  {
    n: "Tanuj Kalia",
    r: "Founding CEO, Lawctopus · Author 'Law as a Career' (LexisNexis)",
    b: "NUJS Kolkata (2013), MA AUD (2019). TEDx speaker. BW Legal 40 under 40.",
  },
  {
    n: "Bhumesh Verma",
    r: "Managing Partner, Corp Comm Legal (Recorded Lectures)",
    b: "25+ years. Ex partner, Khaitan & Co. and Paras Kuhad. Author 'Practical Guide to Drafting Commercial Contracts'.",
  },
  {
    n: "Shayonee Dasgupta",
    r: "Lead Researcher & Content Developer",
    b: "NUJS Kolkata (2012). Ex Trilegal, Senior Associate at SAM. Consultant at IDIA.",
  },
  {
    n: "Debanshu Khettry",
    r: "Development of Reading Modules",
    b: "NUJS Kolkata (2013), LLM UCL (2014). Founder SILC. Angel Investor, Mumbai & Calcutta Angels.",
  },
];

export function Faculty() {
  return (
    <section
      id="faculty"
      className="seam-top seam-bottom bg-ink py-28 text-cream"
      style={{ "--seam-color": "var(--background)", "--seam-color-bottom": "var(--background)" } as CSSProperties}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Faculty</div>
          <h2 className="mt-4 text-display text-5xl">Taught by practitioners, not theorists.</h2>
        </div>
        <div className="grid gap-px bg-cream/10 md:grid-cols-2 lg:grid-cols-3">
          {faculty.map((f) => (
            <Surface key={f.n} as="article" radius={260} maxTilt={5} className="bg-ink p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-2xl text-accent">
                {f.n
                  .split(" ")
                  .map((s) => s[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <h3 className="mt-5 text-2xl text-cream">{f.n}</h3>
              <div className="mt-1 text-sm text-accent">{f.r}</div>
              <p className="mt-4 text-sm leading-relaxed text-cream/70">{f.b}</p>
            </Surface>
          ))}
        </div>
      </div>
    </section>
  );
}
