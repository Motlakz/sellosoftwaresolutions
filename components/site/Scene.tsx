"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/*
 * A section presented as a scene: it opens from a rounded, inset sheet to full bleed as it
 * scrolls in, and settles back as it leaves.
 */
export default function Scene({
  n,
  label,
  tone = "base",
  children,
}: {
  n: number;
  label: string;
  tone?: "base" | "raised";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const { scrollYProgress: leave } = useScroll({ target: ref, offset: ["end 0.85", "end start"] });
  const e = useSpring(enter, { stiffness: 140, damping: 30, mass: 0.5 });

  const inset = useTransform(e, [0, 1], [7, 0]);
  const side = useTransform(e, [0, 1], [4, 0]);
  const radius = useTransform(e, [0, 1], [56, 0]);
  const clip = useMotionTemplate`inset(${inset}% ${side}% 0% ${side}% round ${radius}px)`;
  const scaleOut = useTransform(leave, [0, 1], [1, 0.94]);
  const dim = useTransform(leave, [0, 1], [1, 0.35]);

  return (
    <div ref={ref} data-scene={n} data-scene-label={label} className="relative">
      <motion.div
        style={reduce ? undefined : { clipPath: clip, scale: scaleOut, opacity: dim }}
        className={`relative origin-top overflow-clip ${tone === "raised" ? "bg-surface-2" : "bg-bg"}`}
      >

        <div className="relative">{children}</div>
      </motion.div>
    </div>
  );
}

/** Fixed side rail: which scene you're in and how far down the page you are. Click to jump. */
export function SceneRail() {
  const [scenes, setScenes] = useState<{ n: number; label: string; el: HTMLElement }[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const read = () =>
      setScenes(
        Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((el) => ({
          n: Number(el.dataset.scene),
          label: el.dataset.sceneLabel ?? "",
          el,
        })),
      );
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: false });
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let cur = 0;
      document.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
        if (el.getBoundingClientRect().top < mid) cur = Number(el.dataset.scene);
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!scenes.length) return null;
  return (
    <nav aria-label="Scenes" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="relative flex flex-col items-end gap-2.5 pr-3">
        <div className="absolute right-0 top-0 h-full w-px bg-line" aria-hidden>
          <motion.div className="h-full w-px origin-top bg-accent" style={{ scaleY: fill }} />
        </div>
        {scenes.map((s) => {
          const on = s.n === active;
          return (
            <button
              key={s.n}
              type="button"
              onClick={() => s.el.scrollIntoView({ behavior: "smooth", block: "start" })}
              aria-label={s.label}
              className="group relative flex min-h-6 items-center"
              aria-current={on ? "step" : undefined}
            >
              <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink opacity-0 shadow-sm ring-1 ring-line transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                {s.label}
              </span>
              <span className={`h-[2px] rounded-full transition-all duration-500 ${on ? "w-6 bg-accent" : "w-3 bg-muted/50 group-hover:w-5"}`} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
