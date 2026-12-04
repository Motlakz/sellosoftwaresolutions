"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CATALOGUE, SECTORS } from "@/lib/content";
import { GlobeSimpleIcon } from "@/lib/icons";
import SectionHead from "../SectionHead";
import AppIcon from "../AppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Studio: the full product portfolio as a formal catalogue, grouped by sector. */
export default function Catalogue() {
  const [sector, setSector] = useState(SECTORS[0].id);
  const s = SECTORS.find((x) => x.id === sector)!;
  const items = CATALOGUE.filter((c) => c.sector === sector);

  return (
    <section id="products" aria-labelledby="products-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="products-title" kicker="Product portfolio" title="Products we build and operate." aside={`${CATALOGUE.length} products`} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
          {/* sectors */}
          <div role="group" aria-label="Choose a sector" className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-28 lg:flex-col lg:self-start lg:overflow-visible">
            {SECTORS.map((x) => {
              const on = x.id === sector;
              const count = CATALOGUE.filter((c) => c.sector === x.id).length;
              return (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSector(x.id)}
                  className={`relative flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-2xl px-4 text-left text-sm font-semibold transition-colors ${on ? "text-accent-ink" : "text-muted hover:text-ink"}`}
                >
                  {on && <motion.span layoutId="sector-pill" className="absolute inset-0 rounded-2xl bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative whitespace-nowrap">{x.title}</span>
                  <span className="relative font-mono text-xs tabular-nums opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          {/* list */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={sector} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
                <p className="mb-6 max-w-xl text-pretty text-muted">{s.blurb}</p>
                <ul className="overflow-hidden rounded-[28px] border border-line bg-surface">
                  {items.map((c, k) => (
                    <motion.li
                      key={c.name}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, ease: EASE, delay: k * 0.05 }}
                      className="border-b border-line last:border-b-0"
                    >
                      <a href={c.url} target="_blank" rel="noreferrer" className="group relative flex items-center gap-4 px-5 py-4 transition-colors duration-300 hover:bg-tint sm:gap-5 sm:px-6">
                        <span aria-hidden className="absolute inset-y-3 left-0 w-[3px] origin-center scale-y-0 rounded-full transition-transform duration-300 group-hover:scale-y-100" style={{ background: c.accent }} />
                        <AppIcon src={c.icon} name={c.name} bg="#0a1530" fg={c.accent} size={44} />
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-lg font-semibold tracking-tight">{c.name}</div>
                          <p className="truncate text-sm text-muted">{c.line}</p>
                        </div>
                        <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{c.platform}</span>
                          <span className="flex items-center gap-1.5 text-xs font-medium">
                            <span className="size-1.5 rounded-full" style={{ background: c.status === "Live" ? "#22c55e" : c.accent }} />
                            {c.status}
                          </span>
                        </div>
                        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-accent-ink">
                          <GlobeSimpleIcon size={17} weight="duotone" />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
