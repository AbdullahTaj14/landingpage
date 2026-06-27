"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/physics/scrollTrigger";
import { prefersReducedMotion } from "@/lib/physics/reducedMotion";
import { Surface } from "@/components/physics/Surface";

type Month = {
  m: string;
  t: string;
  rec: string[];
  live: string[];
};

const months: Month[] = [
  {
    m: "Month 1",
    t: "Drafting Essential Clauses",
    rec: [
      "What is a contract; contract vs agreement; importance of written contracts",
      "Essential features; components; consideration; damages for default",
      "Pre-contractual instruments",
      "Primary focus of a draftsperson; risks of standard templates",
      "Effective date; Definition, Identification & Recitals clauses",
      "Territory of operation; Reps & warranties; Non-compete; Termination",
      "Force Majeure; Confidentiality; Governing law & Jurisdiction",
      "IP, Dispute Resolution, Assignment, Conditions Precedent",
    ],
    live: [
      "Skeleton of a contract & pre-contractual instruments",
      "Substance and style of a contract",
      "Drafting introductory clauses (parties, recitals, definitions)",
      "Drafting operative clauses (indemnity, confidentiality, IP, termination)",
      "Drafting boilerplate clauses (force majeure, severability, waiver)",
      "Networking Skills 1",
    ],
  },
  {
    m: "Month 2",
    t: "Execution Formalities & Negotiation Basics",
    rec: [
      "Allocation of costs; role of witnesses",
      "Drafting Employment Agreement, Software Licensing Agreement, NDA",
      "Introduction to negotiation; core concepts; key features",
      "Types & techniques; negotiation mindset; role of negotiator",
      "Steps: pre & post-negotiation; results",
      "Special videos on 'Anatomy of Contracts'",
    ],
    live: [
      "Execution Formalities — Stamp duty, Registration, Witnesses, Signatures",
      "Contract Lab",
      "Negotiation Table Exercise",
      "Oral Assignment Feedback Session",
    ],
  },
  {
    m: "Month 3",
    t: "International Agreements & Advanced Negotiation",
    rec: [
      "International commercial contracts (Part I & II)",
      "Governing law, jurisdiction & dispute resolution clauses",
      "How to draft international agreements",
      "Loan, Employment & NDA drafting",
      "Essentials & mindset of effective negotiation",
      "Mock negotiation of a Service Level Agreement",
    ],
    live: [
      "International contracts and e-contracts",
      "Drafting Employment, NDA & Software Licensing Agreements",
      "2 sessions on Negotiation Skills by Tanuj Kalia",
      "Networking Skills 2 · Freelancing Session 1",
    ],
  },
  {
    m: "Month 4",
    t: "IP, Technology & Website Terms",
    rec: [
      "Trademark Licensing & Assignment Agreements",
      "Patent Licensing & Copyright Licensing Agreements",
      "Joint Venture Intellectual Property Agreement",
      "T&Cs and Terms of Use of e-commerce and subscription websites",
      "Return & Refund Policy; Privacy Policy",
    ],
    live: [
      "International contracts and e-contracts",
      "Drafting Copyright, Patent, Trademark Licensing & Assignment",
      "Drafting a SAAS Agreement",
      "Drafting Website T&Cs, Terms of Use, Return/Refund & Privacy Policy",
      "Networking Skills 3 · Freelancing Session 2",
    ],
  },
  {
    m: "Month 5",
    t: "Real Estate Agreements",
    rec: [
      "Introduction to Sale Deed",
      "How to draft a Sale Deed",
      "Introduction to Leave and License Agreement",
      "How to draft a Leave and License Agreement",
    ],
    live: [
      "Drafting a Sale Deed",
      "Drafting a Power of Attorney",
      "Drafting a Franchisee Agreement",
      "Drafting a Leave & License Agreement",
      "Networking Skills 4 · Freelancing Session 3",
    ],
  },
  {
    m: "Month 6",
    t: "Business & Commercial Agreements",
    rec: [
      "Sports Sponsorship Agreement",
      "Shareholders Agreement",
      "Share Purchase & Share Subscription Agreement",
      "Partnership Agreement",
    ],
    live: [
      "Drafting Shareholders Agreement",
      "Drafting Share Purchase & Share Subscription Agreement",
      "Drafting Partnership Agreement",
      "Drafting Joint Venture Agreement",
    ],
  },
];

function SyllabusItem({ month }: { month: Month }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    const panel = panelRef.current;
    if (!wrap || !panel) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (prefersReducedMotion()) {
      wrap.style.height = open ? "auto" : "0px";
      wrap.style.opacity = open ? "1" : "0";
      return;
    }

    if (open) {
      gsap.fromTo(
        wrap,
        { height: 0, opacity: 0 },
        {
          height: panel.scrollHeight,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            wrap.style.height = "auto";
          },
        }
      );
    } else {
      gsap.set(wrap, { height: wrap.scrollHeight });
      gsap.to(wrap, { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" });
    }
  }, [open]);

  return (
    <Surface radius={260} maxTilt={3} className="rounded-xl border border-border bg-card p-8">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer list-none items-start justify-between gap-6 text-left"
      >
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-accent">{month.m}</div>
          <h3 className="mt-1 text-2xl">{month.t}</h3>
        </div>
        <span
          style={{ transform: `rotate(${open ? 45 : 0}deg)` }}
          className="mt-2 font-display text-3xl text-accent transition-transform duration-200"
        >
          +
        </span>
      </button>
      <div ref={wrapRef} className="overflow-hidden" style={{ height: 0, opacity: 0 }}>
        <div ref={panelRef} className="mt-8 grid gap-10 border-t border-border pt-8 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Recorded Lectures</div>
            <ul className="mt-4 space-y-2 text-sm">
              {month.rec.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent">·</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Live Sessions</div>
            <ul className="mt-4 space-y-2 text-sm">
              {month.live.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent">·</span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Surface>
  );
}

export function Syllabus() {
  return (
    <section className="bg-secondary/40 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Detailed syllabus</div>
          <h2 className="mt-4 text-display text-5xl">Month-by-month breakdown.</h2>
        </div>
        <div className="space-y-4">
          {months.map((mo) => (
            <SyllabusItem key={mo.m} month={mo} />
          ))}
        </div>
      </div>
    </section>
  );
}
