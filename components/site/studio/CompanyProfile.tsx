"use client";

import { motion } from "motion/react";
import CountUp from "@/components/reactbits/CountUp";
import { COMPANY, GAMES, MOBILE_APPS, WEB_APPS } from "@/lib/content";
import { SealCheckIcon } from "@/lib/icons";
import SectionHead from "../SectionHead";

const EASE = [0.16, 1, 0.3, 1] as const;

const FIGURES = [
  { n: WEB_APPS.length + MOBILE_APPS.length, l: "products live" },
  { n: WEB_APPS.length, l: "web products" },
  { n: MOBILE_APPS.length, l: "mobile apps" },
  { n: GAMES.length, l: "games" },
];

/** Studio: the formal company profile, a fact sheet beside the company statement. */
export default function CompanyProfile() {
  return (
    <section id="company" aria-labelledby="company-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="company-title" kicker="Company profile" title="A software company that runs what it ships." />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <p className="text-pretty text-xl leading-relaxed text-ink sm:text-2xl">{COMPANY.statement}</p>
            <ul className="flex flex-col">
              {COMPANY.principles.map((p, k) => (
                <motion.li
                  key={p.t}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, ease: EASE, delay: k * 0.08 }}
                  className="flex gap-4 border-t border-line py-5"
                >
                  <SealCheckIcon size={22} weight="duotone" className="mt-0.5 shrink-0 text-accent-2" />
                  <div>
                    <div className="font-display text-lg font-semibold tracking-tight">{p.t}</div>
                    <p className="mt-1 text-muted">{p.b}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <dl className="overflow-hidden rounded-[28px] border border-line bg-surface">
              {COMPANY.facts.map((f, k) => (
                <motion.div
                  key={f.k}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.5, ease: EASE, delay: k * 0.05 }}
                  className="grid gap-1 border-b border-line px-6 py-4 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-xs uppercase tracking-[0.1em] text-muted">{f.k}</dt>
                  <dd className="font-medium">{f.v}</dd>
                </motion.div>
              ))}
            </dl>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line">
              {FIGURES.map((f) => (
                <div key={f.l} className="flex flex-col bg-surface p-5">
                  <dt className="order-2 mt-1 text-sm text-muted">{f.l}</dt>
                  <dd className="font-display text-4xl font-semibold tracking-[-0.04em] text-accent-2">
                    <CountUp to={f.n} duration={1.4} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
