"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { EXPERIENCE, PROJECTS } from "@/lib/content";
import { brandMark } from "@/lib/brand-icons";
import { BriefcaseIcon, CaretRightIcon, SealCheckIcon } from "@/lib/icons";
import SectionHead from "./SectionHead";
import StackWall from "./StackWall";

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Experience: pick a role, the panel follows ---------- */
function Experience() {
  const [i, setI] = useState(0);
  const [all, setAll] = useState(false);
  const e = EXPERIENCE[i];
  const pts = all ? e.points : e.points.slice(0, 4);
  const pick = (k: number) => {
    setI(k);
    setAll(false);
  };
  return (
    <section id="experience" aria-labelledby="exp-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="exp-title" kicker="Experience" title="Where I've worked." aside="Choose a role" />
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <LayoutGroup id="exp">
            <ol
              className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:border-l lg:border-line lg:px-0 lg:pb-0 lg:pl-4"
              onKeyDown={(ev) => {
                if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
                  ev.preventDefault();
                  pick(Math.max(0, Math.min(EXPERIENCE.length - 1, i + (ev.key === "ArrowDown" ? 1 : -1))));
                }
              }}
            >
              {EXPERIENCE.map((x, k) => {
                const on = k === i;
                return (
                  <li key={x.role + x.org} className="relative shrink-0 lg:shrink">
                    {on && (
                      <motion.span
                        layoutId="exp-dot"
                        className="absolute -left-[21px] top-1/2 hidden size-[11px] -translate-y-1/2 rounded-full bg-accent ring-4 ring-bg lg:block"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(k)}
                      className={`relative flex w-[232px] items-center gap-4 rounded-2xl border border-line px-4 py-3.5 text-left transition-colors duration-300 lg:w-full lg:border-transparent ${on ? "text-ink" : "text-muted hover:bg-surface hover:text-ink"}`}
                    >
                      {on && (
                        <motion.span layoutId="exp-bg" className="absolute inset-0 rounded-2xl border border-line bg-surface shadow-sm" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                      )}
                      <span className="relative min-w-0 flex-1">
                        <span className="mono block text-xs">{x.when}</span>
                        <span className="block font-display text-[17px] font-semibold tracking-tight">{x.role}</span>
                        <span className="block text-sm">{x.org}</span>
                      </span>
                      <CaretRightIcon size={16} weight="bold" className={`relative hidden transition-transform duration-300 lg:block ${on ? "translate-x-0.5 text-accent" : "opacity-40"}`} />
                    </button>
                  </li>
                );
              })}
            </ol>
          </LayoutGroup>

          <div className="relative min-h-[460px] overflow-hidden rounded-[28px] border border-line bg-surface p-7 sm:p-9" aria-live="polite">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-tint text-accent">
                    <BriefcaseIcon size={22} weight="duotone" />
                  </span>
                  <div>
                    <div className="mono text-xs text-muted">
                      {e.when} · {e.where}
                    </div>
                    <div className="font-medium">{e.org}</div>
                  </div>
                  {i === 0 && <span className="mono ml-auto rounded-full bg-accent px-2.5 py-1 text-[11px] text-accent-ink">Now</span>}
                </div>
                <h3 className="mt-6 font-display text-[clamp(26px,3vw,38px)] font-semibold leading-tight tracking-[-0.03em]">{e.role}</h3>
                {e.metrics && (
                  <dl className="mt-5 flex flex-wrap gap-2.5">
                    {e.metrics.map((m, k) => (
                      <motion.div
                        key={m.l}
                        initial={{ opacity: 0, scale: 0.8, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22, delay: 0.1 + k * 0.06 }}
                        className="flex items-baseline gap-2 rounded-2xl bg-tint px-4 py-2.5"
                      >
                        <dd className="font-display text-2xl font-semibold tracking-tight text-accent">{m.n}</dd>
                        <dt className="text-sm text-muted">{m.l}</dt>
                      </motion.div>
                    ))}
                  </dl>
                )}
                <ul className="mt-6 flex flex-col gap-3">
                  {pts.map((pt, k) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + Math.min(k, 6) * 0.05, duration: 0.4, ease: EASE }}
                      className="flex gap-3 text-pretty text-muted"
                    >
                      <SealCheckIcon size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
                      {pt}
                    </motion.li>
                  ))}
                </ul>
                {e.points.length > 4 && (
                  <button type="button" onClick={() => setAll((v) => !v)} className="link-draw mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent">
                    {all ? "Show less" : `Show all ${e.points.length}`}
                    <CaretRightIcon size={14} weight="bold" className={`transition-transform duration-300 ${all ? "-rotate-90" : "rotate-90"}`} />
                  </button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- A project's stack as a circuit board that draws itself ---------- */
const W = 640;
const H = 300;
function Board({ name, parts }: { name: string; parts: string[] }) {
  const left = parts.filter((_, k) => k % 2 === 0);
  const right = parts.filter((_, k) => k % 2 === 1);
  const chip = { x: 250, y: 105, w: 140, h: 90 };
  const ys = (count: number) => Array.from({ length: count }, (_, k) => (H / (count + 1)) * (k + 1));
  const pinY = (count: number, k: number) => chip.y + (chip.h * (k + 1)) / (count + 1);
  const node = (label: string, x: number, y: number, side: "l" | "r", k: number) => {
    const m = brandMark(label);
    const nw = 150;
    const nx = side === "l" ? x : x - nw;
    return (
      <motion.g key={label} initial={{ opacity: 0, x: side === "l" ? -16 : 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + k * 0.06, duration: 0.5, ease: EASE }}>
        <rect x={nx} y={y - 15} width={nw} height={30} rx={9} fill="var(--surface)" stroke="var(--line)" />
        {m && "img" in m ? (
          <image href={m.img} x={nx + 8} y={y - 8} width={16} height={16} preserveAspectRatio="xMidYMid meet" />
        ) : m ? (
          <g transform={`translate(${nx + 9} ${y - 7}) scale(0.58)`}>
            <path d={m.path} fill={`#${m.hex}`} />
          </g>
        ) : (
          <circle cx={nx + 16} cy={y} r={4} fill="var(--accent)" />
        )}
        <text x={nx + 30} y={y + 4} fontSize="11.5" fill="var(--ink)" style={{ fontFamily: "var(--font-geist), sans-serif" }}>
          {label.length > 18 ? `${label.slice(0, 17)}…` : label}
        </text>
      </motion.g>
    );
  };
  const traces: { d: string; k: number }[] = [];
  ys(left.length).forEach((y, k) => {
    const py = pinY(left.length, k);
    traces.push({ d: `M${chip.x} ${py} H${205 - k * 6} V${y} H170`, k });
  });
  ys(right.length).forEach((y, k) => {
    const py = pinY(right.length, k);
    traces.push({ d: `M${chip.x + chip.w} ${py} H${435 + k * 6} V${y} H470`, k: k + left.length });
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`${name} stack: ${parts.join(", ")}`}>
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--line)" />
        </pattern>
      </defs>
      <rect width={W} height={H} rx="22" fill="var(--tint)" />
      <rect width={W} height={H} rx="22" fill="url(#dots)" />
      {traces.map((t) => (
        <g key={t.d}>
          <motion.path d={t.d} fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.1 + t.k * 0.07, ease: [0.6, 0, 0.2, 1] }} />
          <circle r="3.2" fill="var(--accent-2)">
            <animateMotion dur={`${2.2 + (t.k % 3) * 0.5}s`} repeatCount="indefinite" begin={`${0.9 + t.k * 0.25}s`} path={t.d} />
          </circle>
        </g>
      ))}
      <motion.g initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} style={{ transformOrigin: "320px 150px" }}>
        <rect x={chip.x} y={chip.y} width={chip.w} height={chip.h} rx="14" fill="var(--ink)" />
        {Array.from({ length: 6 }).map((_, k) => (
          <g key={k}>
            <rect x={chip.x + 14 + k * 20} y={chip.y - 6} width="6" height="6" rx="1" fill="var(--muted)" />
            <rect x={chip.x + 14 + k * 20} y={chip.y + chip.h} width="6" height="6" rx="1" fill="var(--muted)" />
          </g>
        ))}
        <text x={chip.x + chip.w / 2} y={chip.y + chip.h / 2 - 2} textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--bg)" style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
          {name.length > 14 ? name.split(" ")[0] : name}
        </text>
        <text x={chip.x + chip.w / 2} y={chip.y + chip.h / 2 + 16} textAnchor="middle" fontSize="9" letterSpacing="1.5" fill="var(--bg)" opacity=".6" style={{ fontFamily: "var(--font-jetbrains), monospace" }}>
          {parts.length} PARTS
        </text>
      </motion.g>
      {left.map((l, k) => node(l, 20, ys(left.length)[k], "l", k))}
      {right.map((r, k) => node(r, 620, ys(right.length)[k], "r", k + left.length))}
    </svg>
  );
}

const SIGNAL_PARTS = ["Support tickets", "Feedback", "Feature requests", "Public roadmap"];

/** Phones: the stack as readable chips with logos instead of a scaled-down board. */
function PartsList({ parts }: { parts: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 md:hidden">
      {parts.map((part) => {
        const m = brandMark(part);
        return (
          <li key={part} className="flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm">
            {m && "img" in m ? (
              // eslint-disable-next-line @next/next/no-img-element -- tiny local brand icon
              <img src={m.img} alt="" width={16} height={16} className="size-4 rounded object-contain" />
            ) : m ? (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill={`#${m.hex}`}>
                <path d={m.path} />
              </svg>
            ) : (
              <span className="size-2 rounded-full bg-accent" aria-hidden />
            )}
            {part}
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- Build notes: open a project to see its board ---------- */
function BuildNotes() {
  const [open, setOpen] = useState(0);
  return (
    <section id="notes" aria-labelledby="notes-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="notes-title" kicker="Build notes" title="What's under the hood." aside="Open any project" />
        <ul className="mt-14 flex flex-col">
          {PROJECTS.map((pr, k) => {
            const on = open === k;
            const parts = pr.stack.length ? pr.stack : SIGNAL_PARTS;
            return (
              <li key={pr.name} className="border-t border-line last:border-b">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : k)} className="group flex w-full items-center gap-5 py-6 text-left">
                  <span className="mono w-8 text-xs text-muted">{pad(k + 1)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[clamp(22px,2.6vw,32px)] font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent">{pr.name}</span>
                    <span className="block text-sm text-muted">{pr.kind}</span>
                  </span>
                  <span className="mono hidden text-xs text-muted sm:inline">{parts.length} parts</span>
                  <motion.span
                    animate={{ rotate: on ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    className={`grid size-10 shrink-0 place-items-center rounded-full border border-line ${on ? "bg-accent text-accent-ink" : ""}`}
                  >
                    <CaretRightIcon size={16} weight="bold" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }} className="overflow-hidden">
                      <div className="grid items-center gap-8 pb-10 md:pl-[52px] lg:grid-cols-[1fr_1.25fr]">
                        <ul className="flex flex-col gap-3">
                          {pr.notes.map((note) => (
                            <li key={note} className="flex gap-3 text-pretty text-muted">
                              <SealCheckIcon size={18} weight="duotone" className="mt-0.5 shrink-0 text-accent" />
                              {note}
                            </li>
                          ))}
                        </ul>
                        <div className="hidden md:block">
                          <Board name={pr.name} parts={parts} />
                        </div>
                        <PartsList parts={parts} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="mt-24">
          <SectionHead kicker="Stack" title="The full toolbox." aside="Real platforms · where each is used" />
          <div className="mt-10">
            <StackWall />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Me mode: the résumé, parsed into scenes. Facts from Resume.pdf and the support résumé. */
export { Experience, BuildNotes };
