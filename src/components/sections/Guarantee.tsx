"use client";

import { Surface } from "@/components/physics/Surface";
import { AmbientField } from "@/components/physics/AmbientField";

export function Guarantee() {
  return (
    <section id="guarantee" className="mx-auto max-w-7xl px-6 py-28">
      <Surface
        radius={420}
        maxTilt={2}
        className="grid gap-12 rounded-3xl bg-ink p-12 text-cream lg:grid-cols-[1fr_1.3fr] lg:p-16"
      >
        <AmbientField />
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-accent">Money-back guarantee</div>
          <h2 className="mt-4 text-display text-5xl">If it doesn&apos;t add value — we refund 100%.</h2>
          <p className="mt-6 text-cream/70">
            We truly believe our courses will enhance your legal skills, confidence, and career prospects. If you
            complete the course sincerely and still feel it didn&apos;t add value, we&apos;ll refund 100% of your
            fee. No questions asked.
          </p>
        </div>
        <div className="space-y-6">
          <div>
            <div className="text-xs uppercase tracking-wider text-accent">Completion Requirements</div>
            <ol className="mt-4 space-y-3 text-sm text-cream/80">
              <li>
                <strong className="text-cream">1.</strong> Attend at least 66% of the live classes (with your video
                ON).
              </li>
              <li>
                <strong className="text-cream">2.</strong> Submit all assignments and receive a passing grade in
                each. One additional attempt per assignment if needed.
              </li>
              <li>
                <strong className="text-cream">3.</strong> Email{" "}
                <span className="text-accent">support@lawctopus.com</span>{" "}
                within 10 days after your batch&apos;s closing session — subject line &apos;Request for
                Refund&apos;.
              </li>
            </ol>
          </div>
          <div className="hairline pt-6">
            <div className="text-xs uppercase tracking-wider text-accent">How to claim</div>
            <ol className="mt-4 space-y-2 text-sm text-cream/80">
              <li>· Send email within 10 days after the course ends</li>
              <li>· We review your request and reply within 5 days</li>
              <li>· Eligible refunds processed within 10 working days</li>
            </ol>
          </div>
          <div className="hairline pt-6 text-sm text-cream/70">
            Questions? Write to <span className="text-accent">courses@lawctopus.com</span> — we reply within 24
            hours.
          </div>
        </div>
      </Surface>
    </section>
  );
}
