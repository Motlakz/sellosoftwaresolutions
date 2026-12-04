"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTicker } from "@/lib/hooks";
import { MOBILE_APPS, type MobileApp } from "@/lib/content";
import {
  GlobeSimpleIcon,
  CheckIcon,
  FireIcon,
  ForkKnifeIcon,
  HeartIcon,
  MicrophoneIcon,
} from "@/lib/icons";
import AppIcon from "../AppIcon";

/*
 * The mobile apps as a fanned deck of bounce cards (after ReactBits BounceCards).
 * Each card carries a small live widget for its app. Hover or focus a card and it
 * springs up while its neighbours bounce out of the way.
 */

type B = MobileApp["brand"];
const SPRING = { type: "spring", stiffness: 320, damping: 16, mass: 0.7 } as const;

/* ---------- mini widgets, one per app ---------- */
function useLoop(ms: number, fn: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useTicker(ref, ms, fn);
  return ref;
}

function SpeakDiary({ b }: { b: B }) {
  const [streak, setStreak] = useState(7);
  const ref = useLoop(2600, () => setStreak((s) => (s >= 12 ? 7 : s + 1)));
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-3">
      <div className="flex h-10 items-center gap-[3px]" aria-hidden>
        {Array.from({ length: 18 }).map((_, k) => (
          <span key={k} className="w-[3px] rounded-full" style={{ background: b.accent, height: `${30 + ((k * 37) % 70)}%`, animation: `bar ${0.6 + ((k * 13) % 7) / 10}s ease-in-out ${(k % 5) * 0.07}s infinite` }} />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="grid size-10 place-items-center rounded-full text-white shadow-lg" style={{ background: `linear-gradient(135deg,#ec4899,${b.accent})` }}>
          <MicrophoneIcon size={18} weight="fill" />
        </span>
        <motion.span key={streak} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-sm font-bold text-[#f97316]">
          <FireIcon size={14} weight="fill" /> {streak} days
        </motion.span>
      </div>
    </div>
  );
}

function BellyClock({ b }: { b: B }) {
  const [m, setM] = useState(14 * 60 + 22);
  const ref = useLoop(90, () => setM((v) => (v >= 16 * 60 ? 12 * 60 : v + 1)));
  const C = 2 * Math.PI * 40;
  const p = m / (16 * 60);
  return (
    <div ref={ref} className="relative mx-auto grid size-[116px] place-items-center">
      <svg viewBox="0 0 96 96" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="7" />
        <circle cx="48" cy="48" r="40" fill="none" stroke={b.accent} strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
      </svg>
      <div className="text-center">
        <div className="font-mono text-lg tabular-nums">
          {String(Math.floor(m / 60)).padStart(2, "0")}:{String(m % 60).padStart(2, "0")}
        </div>
        <div className="text-[9px] uppercase tracking-[0.14em] opacity-70">{m < 15 * 60 ? "Fat burning" : "Ketosis"}</div>
      </div>
    </div>
  );
}

const MEALS = [
  ["Oats & berries", "Safe"],
  ["Curry noodles", "Watch"],
  ["Rice & chicken", "Safe"],
];
function GutScribe({ b }: { b: B }) {
  const [n, setN] = useState(1);
  const ref = useLoop(1500, () => setN((v) => (v >= MEALS.length ? 1 : v + 1)));
  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-1.5">
      <AnimatePresence initial={false}>
        {MEALS.slice(0, n).map(([meal, tag]) => (
          <motion.div key={meal} layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5 text-[11.5px] shadow-sm">
            <ForkKnifeIcon size={12} style={{ color: b.accent }} />
            {meal}
            <span className={`ml-auto rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${tag === "Safe" ? "bg-[#e3f2e6] text-[#2f7a48]" : "bg-[#fde8dc] text-[#b4532a]"}`}>{tag}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function PillBird({ b }: { b: B }) {
  const [taken, setTaken] = useState(false);
  const ref = useLoop(1800, () => setTaken((t) => !t));
  return (
    <div ref={ref} className="flex h-full flex-col justify-center">
      <div className="rounded-2xl p-3 text-white shadow-[0_12px_24px_-12px_rgba(229,72,111,.8)]" style={{ background: `linear-gradient(135deg,#f2617f,${b.accent})` }}>
        <div className="text-[9px] font-semibold uppercase tracking-[0.14em] opacity-85">{taken ? "Taken" : "Time for your pill"}</div>
        <div className="font-serif text-2xl">9:00 AM</div>
        <motion.div layout className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-white py-1.5 text-[11px] font-semibold" style={{ color: b.accent }}>
          {taken ? (
            <>
              <CheckIcon size={12} weight="bold" /> Protected
            </>
          ) : (
            "Tap to take"
          )}
        </motion.div>
      </div>
    </div>
  );
}

function HeartLoop({ b }: { b: B }) {
  const [d, setD] = useState(4212);
  const ref = useLoop(2200, () => setD((v) => v + 1));
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center text-center">
      <HeartIcon size={34} weight="fill" className="animate-[beat_1.2s_ease-in-out_infinite]" style={{ color: b.accent }} />
      <motion.div key={d} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-1 text-[30px] font-black tabular-nums leading-none" style={{ fontFamily: "Georgia, serif" }}>
        {d.toLocaleString("en-US")}
      </motion.div>
      <div className="mt-1 text-[11px] opacity-70">days together</div>
    </div>
  );
}

function SoothBox({ b }: { b: B }) {
  return (
    <div className="relative grid h-full place-items-center">
      <span className="absolute size-[104px] animate-[breathe_6s_ease-in-out_infinite] rounded-full opacity-80" style={{ background: `radial-gradient(circle,#ffb48a,${b.accent})` }} />
      <svg viewBox="0 0 48 48" width="46" height="46" className="relative" aria-hidden>
        <circle cx="24" cy="24" r="22" fill="#fff3ea" />
        <path d="M13.5 23 q3.5 -3.5 7 0 M27.5 23 q3.5 -3.5 7 0" stroke="#1b1640" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M20 31 q4 3 8 0" stroke="#1b1640" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
      <span className="absolute bottom-0 text-[11px] font-semibold">Breathe in…</span>
    </div>
  );
}

const AFF = ["I can meet this day without rushing.", "Rest is part of the work.", "I am allowed to start small.", "My pace is still progress."];
function AuraSage({ b }: { b: B }) {
  const [i, setI] = useState(0);
  const ref = useLoop(2400, () => setI((v) => (v + 1) % AFF.length));
  return (
    <div ref={ref} className="relative h-full">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={i}
          initial={{ y: 24, opacity: 0, rotate: 3 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ x: 120, opacity: 0, rotate: 12 }}
          transition={SPRING}
          className="absolute inset-0 grid place-items-center rounded-xl border-[1.5px] bg-[#faf7f0] p-3 text-center font-serif text-[15px] leading-snug"
          style={{ borderColor: "#c9a98a" }}
        >
          {AFF[i]}
          <span className="absolute bottom-2 right-3 text-[9px] font-sans font-semibold uppercase tracking-wider" style={{ color: b.accent }}>
            This lands
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const Q = { q: "What's my go-to snack?", o: ["Crisps", "Fruit", "Chocolate"], a: 2 };
function QuizBud({ b }: { b: B }) {
  const [reveal, setReveal] = useState(false);
  const ref = useLoop(1600, () => setReveal((r) => !r));
  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-1.5">
      <div className="text-[13px] font-black italic leading-tight">{Q.q}</div>
      {Q.o.map((o, k) => (
        <div
          key={o}
          className="rounded-lg border px-2.5 py-1 text-[11px] transition-all duration-300"
          style={reveal && k === Q.a ? { background: "#22c55e", color: "#fff", borderColor: "transparent", transform: "scale(1.03)" } : { borderColor: `${b.ink}26` }}
        >
          {o}
        </div>
      ))}
    </div>
  );
}

function LoveTest({ b }: { b: B }) {
  const [v, setV] = useState(0);
  const ref = useLoop(40, () => setV((x) => (x >= 140 ? 0 : x + 1)));
  const shown = Math.min(87, v);
  return (
    <div ref={ref} className="relative grid h-full place-items-center">
      <HeartIcon size={92} weight="fill" style={{ color: b.accent, filter: `drop-shadow(0 0 16px ${b.accent})` }} />
      <span className="absolute font-serif text-xl font-semibold tabular-nums text-white">{shown}%</span>
      <span className="absolute bottom-0 text-[11px] opacity-75">Ama + Jay</span>
    </div>
  );
}

const WIDGETS: Record<string, (p: { b: B }) => ReactNode> = {
  speakdiary: SpeakDiary,
  bellyclock: BellyClock,
  gutscribe: GutScribe,
  pillbird: PillBird,
  heartloopai: HeartLoop,
  soothbox: SoothBox,
  aurasage: AuraSage,
  quizbud: QuizBud,
  lovetestai: LoveTest,
};

/* ---------- the card ---------- */
function Card({ a, className = "" }: { a: MobileApp; className?: string }) {
  const W = WIDGETS[a.slug];
  return (
    <article
      aria-label={a.name}
      className={`flex h-[300px] w-[232px] flex-col overflow-hidden rounded-[26px] p-4 shadow-[0_24px_50px_-24px_rgba(20,10,40,.55)] ring-1 ring-black/5 ${className}`}
      style={{ background: a.brand.bg, color: a.brand.ink }}
    >
      <div className="flex items-center gap-2.5">
        <AppIcon src={a.icon} name={a.name} size={34} />
        <h3 className="font-display text-[17px] font-semibold leading-tight tracking-tight">{a.name}</h3>
      </div>
      <div className="relative my-3 min-h-0 flex-1">{W && <W b={a.brand} />}</div>
      <p className="line-clamp-2 text-[12.5px] leading-snug opacity-80">{a.line}</p>
      <a
        href={a.url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full text-[13px] font-semibold transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
        style={{ background: a.brand.ink, color: a.brand.bg }}
      >
        <GlobeSimpleIcon size={14} weight="duotone" /> Visit {a.url.replace("https://", "")}
      </a>
    </article>
  );
}

/* ---------- the deck ---------- */
export default function AppDeck() {
  const [hot, setHot] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const n = MOBILE_APPS.length;
  const mid = (n - 1) / 2;
  const STEP = 124; // horizontal spacing of the fan
  return (
    <>
      {/* desktop: a fanned deck */}
      <div className="relative mx-auto hidden h-[440px] max-w-[1240px] lg:block" onMouseLeave={() => setHot(null)}>
        {MOBILE_APPS.map((a, i) => {
          const off = i - mid;
          const isHot = hot === i;
          const push = hot === null || isHot ? 0 : Math.sign(i - hot) * Math.max(0, 70 - Math.abs(i - hot) * 12);
          return (
            <motion.div
              key={a.slug}
              className="absolute left-1/2 top-[70px]"
              style={{ zIndex: isHot ? 50 : 10 + n - Math.abs(Math.round(off)) }}
              initial={reduce ? false : { opacity: 0, y: 80, rotate: 0, x: -116 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              animate={{
                x: off * STEP - 116 + push,
                y: isHot ? -46 : Math.abs(off) * Math.abs(off) * 5,
                rotate: isHot ? 0 : off * 4.5,
                scale: isHot ? 1.08 : 1,
              }}
              transition={{ ...SPRING, delay: hot === null ? 0 : 0 }}
              onMouseEnter={() => setHot(i)}
              onFocusCapture={() => setHot(i)}
            >
              <Card a={a} />
            </motion.div>
          );
        })}
      </div>

      {/* phones and tablets: a tidy grid of the same cards */}
      <div className="wrap grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
        {MOBILE_APPS.map((a) => (
          <Card key={a.slug} a={a} className="!w-full max-w-[320px]" />
        ))}
      </div>
    </>
  );
}
