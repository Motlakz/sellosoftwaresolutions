"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

/*
 * A heading whose letters arrive scattered and assemble as it scrolls into place
 * (after the "Nothing arrives whole" scene in the MOVE study). The scroll is the playhead.
 */

// Deterministic pseudo-random per letter, so server and client agree.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Scatter shrinks on small screens so letters never fly past the edges. Full scatter on the server.
const subscribe = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const ampNow = () => (window.innerWidth < 640 ? 0.35 : window.innerWidth < 1024 ? 0.65 : 1);
const useAmp = () => useSyncExternalStore(subscribe, ampNow, () => 1);

function Letter({ ch, i, p, amp }: { ch: string; i: number; p: MotionValue<number>; amp: number }) {
  // Rounded so the server and the browser render identical transforms (Math.sin differs in the last bits).
  const dx = Math.round((rand(i, 1) - 0.5) * 220 * amp);
  const dy = Math.round((rand(i, 2) - 0.5) * 160 * amp);
  const r = Math.round((rand(i, 3) - 0.5) * 120);
  // stagger: each letter lands a little after the last
  const start = Math.min(0.5, (i % 24) * 0.018);
  const x = useTransform(p, [start, start + 0.5], [dx, 0], { clamp: true });
  const y = useTransform(p, [start, start + 0.5], [dy, 0], { clamp: true });
  const rotate = useTransform(p, [start, start + 0.5], [r, 0], { clamp: true });
  const opacity = useTransform(p, [start, start + 0.3], [0.15, 1], { clamp: true });
  return (
    <motion.span aria-hidden className="inline-block will-change-transform" style={{ x, y, rotate, opacity }}>
      {ch}
    </motion.span>
  );
}

export default function KineticTitle({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const amp = useAmp();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.98", "start 0.45"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  if (reduce) return <span className={className}>{text}</span>;
  let n = 0;
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden>
          {Array.from(word).map((ch) => (
            <Letter key={n} ch={ch} i={n++} p={p} amp={amp} />
          ))}
          {w < text.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
