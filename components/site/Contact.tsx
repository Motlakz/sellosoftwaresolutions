"use client";

import Magnet from "@/components/reactbits/Magnet";
import { COPY } from "@/lib/content";
import { ArrowRightIcon, EnvelopeSimpleIcon } from "@/lib/icons";
import { useMode } from "./Portfolio";

/** One compact closing band with a single email button (the address itself is never shown). */
export default function Contact() {
  const { mode } = useMode();
  const c = COPY[mode];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[36px] bg-accent-strong px-7 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-48 -right-40 size-[560px] animate-[drift_30s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent-strong),var(--accent))] opacity-70 blur-3xl"
          />
          <div className="relative max-w-3xl">
            <p className="mono mb-5 text-[13px] text-white/80">{c.contactKicker}</p>
            <h2 id="contact-title" className="font-display text-[clamp(40px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em] text-balance">
              {c.contactTitle}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg text-white/85">{c.contactBody}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnet padding={60} magnetStrength={4} maxOffset={14}>
                <a href={`mailto:${c.email}`} className="btn bg-white !text-base text-accent-strong hover:bg-white/90">
                  <EnvelopeSimpleIcon size={20} weight="duotone" /> {c.emailLabel}
                  <ArrowRightIcon size={18} weight="bold" className="arrow" />
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
