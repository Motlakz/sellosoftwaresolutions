"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useIdleDemo } from "@/lib/hooks";

/* Two tiny playable versions of the games. Hold to pour, release on the line. */

/** Grows `fill` (0–1) by `rate` per second while `holding` is true. */
function usePour(holding: boolean, rate: number, setFill: (f: (v: number) => number) => void) {
  useEffect(() => {
    if (!holding) return;
    let raf = 0;
    let t = performance.now();
    const tick = (now: number) => {
      const dt = (now - t) / 1000;
      t = now;
      setFill((v) => Math.min(1.08, v + dt * rate));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [holding, rate, setFill]);
}

function HoldButton({
  onStart,
  onEnd,
  children,
  className,
  style,
  label,
}: {
  onStart: () => void;
  onEnd: () => void;
  children: ReactNode;
  className: string;
  style?: React.CSSProperties;
  label: string;
}) {
  const down = useRef(false);
  const start = () => {
    if (down.current) return;
    down.current = true;
    onStart();
  };
  const end = () => {
    if (!down.current) return;
    down.current = false;
    onEnd();
  };
  return (
    <button
      type="button"
      aria-label={label}
      className={`touch-none select-none ${className}`}
      style={style}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        start();
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") end();
      }}
    >
      {children}
    </button>
  );
}

function Toast({ msg, color }: { msg: string | null; color: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.div
          key={msg}
          initial={{ y: 10, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-sm font-bold text-white shadow-lg"
          style={{ background: color }}
          role="status"
        >
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Slush Rush: retro soda fountain ---------- */
const FLAVOURS = [
  { name: "Cherry", c: "#e23b54" },
  { name: "Blue razz", c: "#3a86ff" },
  { name: "Lemon-lime", c: "#8ac926" },
  { name: "Grape", c: "#8338ec" },
];
const SR = { bg: "#fff4e0", ink: "#1e2742", red: "#e23b54", cream: "#f7ede2", yellow: "#ffbe0b" };

export function SlushRushGame() {
  const ref = useRef<HTMLDivElement>(null);
  const [flavour, setFlavour] = useState(0);
  const [want, setWant] = useState(1);
  const [fill, setFill] = useState(0);
  const [hold, setHold] = useState(false);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  usePour(hold, 0.55, setFill);

  const flash = (m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(null), 1100);
  };
  const serve = useCallback(() => {
    if (fill < 0.05) return;
    if (fill > 1) flash("Overflow! Mind the counter");
    else if (flavour !== want) flash(`They wanted ${FLAVOURS[want].name}`);
    else if (fill >= 0.72 && fill <= 0.95) {
      setScore((s) => s + 100);
      flash("Perfect pour! +100");
    } else if (fill >= 0.5) {
      setScore((s) => s + 40);
      flash("Close enough +40");
    } else flash("A bit thin…");
    setFill(0);
    setWant((w) => (w + 1 + Math.floor(Math.random() * 3)) % FLAVOURS.length);
  }, [fill, flavour, want]);

  // Idle demo: pick the right flavour, pour, serve.
  const demo = useRef(0);
  const bind = useIdleDemo(ref, 900, () => {
    const s = demo.current++ % 4;
    if (s === 0) setFlavour(want);
    if (s === 1) setHold(true);
    if (s === 2) setHold(false);
    if (s === 3) serve();
  });

  const col = FLAVOURS[flavour].c;
  const level = Math.min(1, fill);
  return (
    <div ref={ref} {...bind} className="relative select-none" style={{ background: SR.bg, color: SR.ink }}>
      <Toast msg={msg} color={SR.ink} />
      <svg viewBox="0 0 400 250" className="block w-full" aria-hidden>
        {/* sunburst */}
        <g opacity=".35">
          {Array.from({ length: 14 }).map((_, k) => (
            <path key={k} d="M200 140 L-60 -40 L40 -80 Z" fill={SR.yellow} transform={`rotate(${k * 26} 200 140)`} />
          ))}
        </g>
        {/* checker counter */}
        {Array.from({ length: 20 }).map((_, k) => (
          <rect key={k} x={k * 20} y="226" width="20" height="24" fill={k % 2 ? SR.cream : SR.red} />
        ))}
        {/* machine */}
        <rect x="128" y="14" width="144" height="62" rx="16" fill={SR.cream} stroke={SR.ink} strokeWidth="3" />
        <rect x="144" y="27" width="112" height="22" rx="11" fill={SR.ink} />
        <text x="200" y="42.5" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={SR.yellow} letterSpacing="2">
          SLUSH RUSH
        </text>
        <rect x="191" y="76" width="18" height="14" rx="3" fill={SR.ink} />
        <motion.g animate={{ rotate: hold ? 30 : 0 }} style={{ originX: "258px", originY: "56px" }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
          <rect x="254" y="52" width="46" height="8" rx="4" fill={SR.ink} />
          <circle cx="302" cy="56" r="9" fill={SR.red} stroke={SR.ink} strokeWidth="2.5" />
        </motion.g>
        {/* stream */}
        <motion.rect x="196" y="90" width="8" height="136" fill={col} animate={{ scaleY: hold ? 1 : 0 }} style={{ originY: "90px" }} transition={{ duration: 0.15 }} />
        {/* cup */}
        <clipPath id="sr-cup">
          <path d="M162 116 L238 116 L227 226 L173 226 Z" />
        </clipPath>
        <g clipPath="url(#sr-cup)">
          <rect x="150" y="116" width="100" height="110" fill="#ffffff" opacity=".7" />
          <rect x="150" y={226 - 110 * level} width="100" height={110 * level + 2} fill={col} />
          {/* target band */}
          <rect x="150" y={226 - 110 * 0.95} width="100" height={110 * 0.23} fill={SR.ink} opacity=".08" />
        </g>
        <line x1="158" x2="242" y1={226 - 110 * 0.72} y2={226 - 110 * 0.72} stroke={SR.ink} strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M162 116 L238 116 L227 226 L173 226 Z" fill="none" stroke={SR.ink} strokeWidth="3" strokeLinejoin="round" />
        {fill > 1 && <ellipse cx="200" cy="228" rx="46" ry="5" fill={col} opacity=".8" />}
        {/* order ticket */}
        <g transform="translate(18 18)">
          <rect width="92" height="64" rx="10" fill="#fff" stroke={SR.ink} strokeWidth="2.5" />
          <text x="12" y="20" fontSize="10" fontFamily="monospace" fill={SR.ink}>
            ORDER
          </text>
          <circle cx="22" cy="40" r="10" fill={FLAVOURS[want].c} />
          <text x="38" y="44" fontSize="11" fontWeight="700" fill={SR.ink}>
            {FLAVOURS[want].name}
          </text>
        </g>
        <text x="382" y="30" textAnchor="end" fontSize="20" fontWeight="800" fill={SR.red} fontFamily="sans-serif">
          {score}
        </text>
      </svg>
      <div className="flex flex-wrap items-center gap-2 border-t-[3px] p-3" style={{ borderColor: SR.ink }}>
        {FLAVOURS.map((f, k) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={flavour === k}
            onClick={() => setFlavour(k)}
            className="flex min-h-10 items-center gap-1.5 rounded-full border-2 px-3 text-xs font-bold transition-transform active:scale-95"
            style={{ borderColor: SR.ink, background: flavour === k ? f.c : "#fff", color: flavour === k ? "#fff" : SR.ink }}
          >
            <span className="size-2.5 rounded-full" style={{ background: f.c, outline: "1.5px solid #fff" }} />
            {f.name}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <HoldButton
            label="Hold to pour"
            onStart={() => setHold(true)}
            onEnd={() => setHold(false)}
            className="min-h-11 rounded-full border-2 px-4 text-sm font-bold transition-transform active:scale-95"
            style={{ borderColor: SR.ink, background: SR.yellow, color: SR.ink }}
          >
            {hold ? "Pouring…" : "Hold to pour"}
          </HoldButton>
          <button
            type="button"
            onClick={serve}
            className="min-h-11 rounded-full px-4 text-sm font-bold text-white transition-transform active:scale-95"
            style={{ background: SR.red }}
          >
            Serve
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Rapid Slush: hold, release on the line, beat the belt ---------- */
const RS = { bg: "#fff6e5", ink: "#4a0e33", pink: "#ff4d8d", blue: "#3a86ff", lime: "#a7f432" };
const TARGETS = [0.62, 0.8, 0.5, 0.72, 0.9, 0.56];

export function RapidSlushGame() {
  const ref = useRef<HTMLDivElement>(null);
  const [cup, setCup] = useState(0);
  const [fill, setFill] = useState(0);
  const [hold, setHold] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  usePour(hold && !leaving, 0.7, setFill);
  const fillRef = useRef(0);
  useEffect(() => {
    fillRef.current = fill;
  });
  const target = TARGETS[cup % TARGETS.length];

  const finish = useCallback(
    (f: number) => {
      const d = Math.abs(f - target);
      let m: string;
      if (f > 1) {
        m = "Spill!";
        setCombo(0);
      } else if (d < 0.04) {
        m = `Perfect! +${100 + combo * 20}`;
        setScore((s) => s + 100 + combo * 20);
        setCombo((c) => c + 1);
      } else if (d < 0.1) {
        m = "Good +50";
        setScore((s) => s + 50);
        setCombo((c) => c + 1);
      } else {
        m = "Missed the line";
        setCombo(0);
      }
      setMsg(m);
      setLeaving(true);
      window.setTimeout(() => {
        setMsg(null);
        setFill(0);
        setLeaving(false);
        setCup((c) => c + 1);
      }, 900);
    },
    [combo, target],
  );

  const release = () => {
    setHold(false);
    if (fill > 0.03 && !leaving) finish(fill);
  };

  // The belt waits about four seconds per cup.
  useEffect(() => {
    if (leaving) return;
    const t = window.setTimeout(() => {
      setHold(false);
      finish(fillRef.current);
    }, 4200);
    return () => window.clearTimeout(t);
    // restart the window for each new cup only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cup, leaving]);

  // Idle demo: hold until the line, then let go.
  const bind = useIdleDemo(ref, 120, () => {
    if (leaving) return;
    if (!hold && fill < 0.02) setHold(true);
    else if (hold && fill >= target - 0.01) {
      setHold(false);
      finish(fill);
    }
  });

  const level = Math.min(1, fill);
  const colA = cup % 2 ? RS.blue : RS.pink;
  return (
    <div ref={ref} {...bind} className="relative select-none" style={{ background: RS.bg, color: RS.ink }}>
      <Toast msg={msg} color={RS.ink} />
      <svg viewBox="0 0 400 250" className="block w-full" aria-hidden>
        {/* bubbles */}
        {[40, 90, 320, 360].map((x, k) => (
          <circle key={x} cx={x} cy={50 + k * 30} r={8 + k * 3} fill={[RS.blue, RS.lime, RS.pink, "#ffbe0b"][k]} opacity=".55" />
        ))}
        {/* machine nozzle */}
        <rect x="160" y="0" width="80" height="44" rx="10" fill={RS.ink} />
        <rect x="190" y="44" width="20" height="16" rx="4" fill={RS.ink} />
        <motion.rect x="195" y="60" width="10" height="148" fill={colA} animate={{ scaleY: hold && !leaving ? 1 : 0 }} style={{ originY: "60px" }} transition={{ duration: 0.12 }} />
        {/* cup on belt */}
        <motion.g
          key={cup}
          initial={{ x: -230 }}
          animate={{ x: leaving ? 240 : 0 }}
          transition={{ duration: leaving ? 0.7 : 0.55, ease: leaving ? "easeIn" : [0.16, 1, 0.3, 1] }}
        >
          <clipPath id={`rs-cup-${cup}`}>
            <path d="M168 110 L232 110 L224 206 L176 206 Z" />
          </clipPath>
          <g clipPath={`url(#rs-cup-${cup})`}>
            <rect x="160" y="110" width="80" height="96" fill="#fff" />
            <rect x="160" y={206 - 96 * level} width="80" height={96 * level + 2} fill={colA} />
            <rect x="160" y={206 - 96 * Math.min(level, 0.45)} width="80" height={96 * Math.min(level, 0.45) + 2} fill={cup % 2 ? RS.lime : "#ffbe0b"} opacity=".85" />
          </g>
          <line x1="160" x2="240" y1={206 - 96 * target} y2={206 - 96 * target} stroke={RS.lime} strokeWidth="3" strokeDasharray="6 4" />
          <path d="M168 110 L232 110 L224 206 L176 206 Z" fill="none" stroke={RS.ink} strokeWidth="3" strokeLinejoin="round" />
          {/* face */}
          <circle cx="190" cy="180" r="2.5" fill={RS.ink} />
          <circle cx="210" cy="180" r="2.5" fill={RS.ink} />
          <path d={fill > 1 ? "M193 192 q7 -5 14 0" : "M193 189 q7 6 14 0"} stroke={RS.ink} strokeWidth="2" fill="none" strokeLinecap="round" />
        </motion.g>
        {/* belt */}
        <rect x="0" y="208" width="400" height="18" fill={RS.ink} />
        <motion.line
          x1="0"
          x2="400"
          y1="217"
          y2="217"
          stroke={RS.pink}
          strokeWidth="3"
          strokeDasharray="14 10"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: leaving ? [0, -48] : 0 }}
          transition={{ duration: 0.4, repeat: leaving ? Infinity : 0, ease: "linear" }}
        />
        {[40, 120, 200, 280, 360].map((x) => (
          <circle key={x} cx={x} cy="236" r="9" fill={RS.bg} stroke={RS.ink} strokeWidth="3" />
        ))}
        <text x="20" y="30" fontSize="11" fontFamily="monospace" fill={RS.ink}>
          LEVEL {1 + Math.floor(cup / 6)} / 130
        </text>
        <text x="380" y="30" textAnchor="end" fontSize="22" fontWeight="800" fill={RS.pink} fontFamily="sans-serif">
          {score}
        </text>
        {combo > 1 && (
          <text x="380" y="50" textAnchor="end" fontSize="11" fontWeight="700" fill={RS.ink} fontFamily="sans-serif">
            combo ×{combo}
          </text>
        )}
      </svg>
      <div className="flex items-center gap-3 border-t-[3px] p-3" style={{ borderColor: RS.ink }}>
        <span className="text-xs font-semibold opacity-80">Let go on the green line</span>
        <HoldButton
          label="Hold to fill, release on the line"
          onStart={() => !leaving && setHold(true)}
          onEnd={release}
          className="ml-auto min-h-11 rounded-full px-5 text-sm font-bold text-white transition-transform active:scale-95"
          style={{ background: RS.pink }}
        >
          {hold ? "Filling…" : "Hold to fill"}
        </HoldButton>
      </div>
    </div>
  );
}
