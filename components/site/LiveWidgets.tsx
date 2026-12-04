"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTicker } from "@/lib/hooks";
import type { Brand } from "@/lib/content";
import { CheckIcon, EnvelopeOpenIcon, SealCheckIcon, TranslateIcon, TrendUpIcon } from "@/lib/icons";

/* A small live card per product, floating over its browser mock-up. Loops only while on screen. */

const Label = ({ children }: { children: ReactNode }) => <div className="mono text-[10px] uppercase tracking-[0.12em] opacity-70">{children}</div>;
const Swap = ({ k, children, className = "" }: { k: string | number; children: ReactNode; className?: string }) => (
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={k}
      initial={{ y: 16, opacity: 0, filter: "blur(4px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.span>
  </AnimatePresence>
);

const PPP: [string, string, string, number][] = [
  ["India", "₹799", "₹399", 50],
  ["Brazil", "R$59", "R$34", 42],
  ["Nigeria", "₦14,900", "₦6,500", 56],
  ["Poland", "zł49", "zł32", 35],
  ["Switzerland", "CHF 8.99", "CHF 9.99", -11],
];
function Parity({ b }: { b: Brand }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useTicker(ref, 2000, () => setI((v) => (v + 1) % PPP.length));
  const [c, from, to, d] = PPP[i];
  return (
    <div ref={ref}>
      <Label>
        <Swap k={c}>{c}</Swap> · parity price
      </Label>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-sm line-through opacity-60">
          <Swap k={from}>{from}</Swap>
        </span>
        <span className="font-display text-3xl font-semibold tracking-tight">
          <Swap k={to}>{to}</Swap>
        </span>
      </div>
      <motion.span key={d} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="mono mt-2 inline-block rounded-full px-2 py-0.5 text-[11px]" style={{ background: b.accent, color: b.accentInk }}>
        {d > 0 ? `−${d}%` : `+${-d}%`} vs FX
      </motion.span>
    </div>
  );
}

const MAIL = [
  ["Alex Morgan", "Question about multi-domain setup", "support@"],
  ["Riley Kim", "Re: Domain verification", "hello@"],
  ["Jamie Noor", "Reply relay came through", "billing@"],
];
function Mail({ b }: { b: Brand }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);
  useTicker(ref, 1700, () => setN((v) => (v >= MAIL.length ? 1 : v + 1)));
  return (
    <div ref={ref} className="w-[250px]">
      <Label>Inbound · routed</Label>
      <ul className="mt-2 flex flex-col gap-1.5">
        <AnimatePresence initial={false}>
          {MAIL.slice(0, n).map(([who, sub, to]) => (
            <motion.li key={who} layout initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-[12px]" style={{ background: b.line }}>
              <EnvelopeOpenIcon size={14} weight="duotone" style={{ color: b.accent }} />
              <span className="min-w-0 flex-1 truncate">
                <b className="font-semibold">{who}</b> · {sub}
              </span>
              <span className="mono shrink-0 rounded px-1 text-[10px]" style={{ background: b.accent, color: b.accentInk }}>
                {to}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

const L10N = [
  ["EN", "Find the words when they feel far."],
  ["FR", "Trouvez les mots quand ils semblent loin."],
  ["DE", "Finde die Worte, wenn sie fern sind."],
  ["JA", "言葉が遠いときに、見つけよう。"],
  ["PT", "Encontre as palavras quando parecem longe."],
];
function Localise({ b }: { b: Brand }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useTicker(ref, 1900, () => setI((v) => (v + 1) % L10N.length));
  return (
    <div ref={ref} className="w-[250px]">
      <div className="flex items-center gap-1.5">
        <TranslateIcon size={14} weight="duotone" />
        {L10N.map(([l], k) => (
          <span key={l} className="mono rounded px-1.5 py-0.5 text-[10px] transition-colors duration-300" style={k === i ? { background: b.accent, color: b.accentInk } : { opacity: 0.55 }}>
            {l}
          </span>
        ))}
      </div>
      <div className="mt-2 min-h-[2.6em] text-[14px] font-semibold leading-snug">
        <Swap k={i}>{L10N[i][1]}</Swap>
      </div>
      <div className="mono mt-2 flex items-center gap-1 text-[10px] opacity-80">
        <CheckIcon size={11} weight="bold" /> Title 26/30 · rules passed
      </div>
    </div>
  );
}

const SERIES = [12, 14, 13, 18, 21, 20, 26, 30, 29, 35, 41, 44];
const PATH = SERIES.map((v, k) => `${k ? "L" : "M"}${(k * 200) / (SERIES.length - 1)} ${60 - ((v - 10) / 36) * 56}`).join(" ");
function Mrr({ b }: { b: Brand }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [v, setV] = useState(24812);
  useTicker(ref, 4200, () => {
    setRun((r) => r + 1);
    setV((x) => x + 120 + Math.round(Math.random() * 260));
  });
  return (
    <div ref={ref} className="w-[230px]">
      <Label>Monthly recurring revenue</Label>
      <div className="mt-1 flex items-center gap-2">
        <span className="font-display text-3xl font-semibold tabular-nums tracking-tight">
          <Swap k={v}>${v.toLocaleString("en-US")}</Swap>
        </span>
        <TrendUpIcon size={18} weight="bold" style={{ color: b.accent }} />
      </div>
      <svg viewBox="0 0 200 62" className="mt-2 h-12 w-full overflow-visible" aria-hidden>
        <motion.path key={run} d={PATH} fill="none" stroke={b.accent} strokeWidth={2.5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: [0.6, 0, 0.2, 1] }} />
      </svg>
      <div className="mono mt-1 flex items-center gap-1 text-[10px]" style={{ color: b.accent }}>
        <SealCheckIcon size={12} weight="fill" /> 99.8% reconciled
      </div>
    </div>
  );
}

const NAMES = ["The Ship Log", "Margin Notes", "Side Quest Weekly", "Tiny Ledger", "Build Notes", "Low Tide", "Paper Planes"];
function Names({ b }: { b: Brand }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  useTicker(ref, 1600, () => setI((v) => (v + 1) % NAMES.length));
  const slug = NAMES[i].toLowerCase().replace(/[^a-z]/g, "");
  return (
    <div ref={ref} className="w-[230px]">
      <Label>Wordplay · indie founders</Label>
      <div className="mt-1.5 h-9 overflow-hidden font-display text-2xl font-semibold italic tracking-tight" style={{ color: b.accent }}>
        <Swap k={i}>{NAMES[i]}</Swap>
      </div>
      <div className="mono mt-1.5 flex flex-col gap-0.5 text-[11px] opacity-85">
        <span className="flex items-center gap-1">
          <CheckIcon size={11} weight="bold" /> <Swap k={`d${i}`}>{slug}.com available</Swap>
        </span>
        <span className="flex items-center gap-1">
          <CheckIcon size={11} weight="bold" /> @{slug.slice(0, 12)} free
        </span>
      </div>
    </div>
  );
}

const WIDGETS: Record<string, (p: { b: Brand }) => ReactNode> = {
  paywallparity: Parity,
  mailpiston: Mail,
  getlocalised: Localise,
  authenticmrr: Mrr,
  newsletternameideas: Names,
};

export default function LiveWidget({ slug, b }: { slug: string; b: Brand }) {
  const W = WIDGETS[slug];
  if (!W) return null;
  return (
    <div
      className="rounded-[20px] border p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl"
      style={{ background: `color-mix(in oklab, ${b.bg} 82%, transparent)`, color: b.ink, borderColor: b.line }}
    >
      <W b={b} />
    </div>
  );
}
