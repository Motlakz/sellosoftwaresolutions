"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { COPY, WEB_APPS } from "@/lib/content";
import { CaretLeftIcon, CaretRightIcon, CheckIcon, GlobeSimpleIcon } from "@/lib/icons";
import SectionHead from "./SectionHead";
import AppIcon from "./AppIcon";
import LiveWidget from "./LiveWidgets";
import { useMode } from "./Portfolio";

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/* Page-flip carousel of the web products, each painted in its own brand colours. */
export default function WorkCarousel() {
  const { mode } = useMode();
  const c = COPY[mode];
  const [[i, dir], setState] = useState<[number, 1 | -1]>([0, 1]);
  const root = useRef<HTMLElement>(null);
  const n = WEB_APPS.length;
  const app = WEB_APPS[i];
  const b = app.brand;

  const go = useCallback(
    (to: number, d?: 1 | -1) =>
      setState(([cur]) => {
        const next = (to + n) % n;
        return [next, d ?? (next > cur ? 1 : -1)];
      }),
    [n],
  );

  // Arrow keys flip pages while the section is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = root.current?.getBoundingClientRect();
      if (!r || r.bottom < 120 || r.top > window.innerHeight - 120) return;
      const t = e.target as HTMLElement;
      if (t.closest("input,textarea")) return;
      if (e.key === "ArrowRight") go(i + 1, 1);
      if (e.key === "ArrowLeft") go(i - 1, -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -400) go(i + 1, 1);
    else if (info.offset.x > 70 || info.velocity.x > 400) go(i - 1, -1);
  };

  const vars = {
    "--b-bg": b.bg,
    "--b-ink": b.ink,
    "--b-muted": b.muted,
    "--b-accent": b.accent,
    "--b-accent-ink": b.accentInk,
    "--b-line": b.line,
  } as CSSProperties;

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="work-title" kicker={c.workKicker} title={c.workTitle} />

        {/* counter + controls */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4" aria-live="polite">
            <span className="mono text-sm tabular-nums text-ink">
              {pad(i + 1)} <span className="text-muted">/ {pad(n)}</span>
            </span>
            <span className="h-px w-10 bg-line" aria-hidden />
            <span className="font-display text-lg font-semibold tracking-tight">{app.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="mono hidden text-xs text-muted md:inline">Arrow keys or swipe to flip</span>
            <button type="button" onClick={() => go(i - 1, -1)} aria-label="Previous product" className="btn btn-ghost !size-12 !p-0">
              <CaretLeftIcon size={20} weight="bold" />
            </button>
            <button type="button" onClick={() => go(i + 1, 1)} aria-label="Next product" className="btn btn-primary !size-12 !p-0">
              <CaretRightIcon size={20} weight="bold" />
            </button>
          </div>
        </div>

        {/* stage */}
        <motion.div
          style={vars}
          animate={{ backgroundColor: b.bg, color: b.ink }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative mt-6 overflow-hidden rounded-[32px] shadow-[0_40px_90px_-50px_rgba(10,10,30,.55)] [perspective:1800px] sm:rounded-[40px]"
          aria-roledescription="carousel"
        >
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.article
              key={app.slug}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={onDragEnd}
              variants={{
                enter: (d: number) => ({ opacity: 0, rotateY: d * -14, x: `${d * 8}%`, transformOrigin: d > 0 ? "0% 50%" : "100% 50%" }),
                center: { opacity: 1, rotateY: 0, x: "0%" },
                exit: (d: number) => ({ opacity: 0, rotateY: d * 14, x: `${d * -6}%`, transformOrigin: d > 0 ? "100% 50%" : "0% 50%" }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.75, ease: EASE }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${app.name}`}
              className="grid cursor-grab gap-10 p-6 active:cursor-grabbing sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-12 lg:py-14 lg:pl-14 lg:pr-0"
            >
              {/* copy */}
              <div className="flex flex-col">
                <div className="flex items-center gap-3.5">
                  <AppIcon src={app.icon} name={app.name} bg={b.ink} fg={b.accent} size={48} />
                  <div className="min-w-0">
                    <div className="font-display text-xl font-semibold tracking-tight">{app.name}</div>
                    <div className="mono text-xs" style={{ color: b.muted }}>
                      {app.category} · {app.host}
                    </div>
                  </div>
                  {app.status && (
                    <span className="mono ml-auto rounded-full px-3 py-1.5 text-[11px] font-medium" style={{ background: b.accent, color: b.accentInk }}>
                      {app.status}
                    </span>
                  )}
                </div>

                <h3 className="mt-8 text-balance font-display text-[clamp(32px,3.6vw,52px)] font-semibold leading-[1.02] tracking-[-0.035em]">
                  {app.tagline}
                </h3>
                <p className="mt-5 max-w-[52ch] text-pretty text-[17px] leading-relaxed" style={{ color: b.muted }}>
                  {app.about}
                </p>

                <dl className="mt-7 grid gap-x-8 gap-y-3 border-t pt-6 text-sm sm:grid-cols-[auto_1fr]" style={{ borderColor: b.line }}>
                  {mode === "me" ? (
                    <>
                      <dt className="mono text-xs uppercase tracking-[0.08em]" style={{ color: b.muted }}>Role</dt>
                      <dd>Designed, built and run end to end</dd>
                      <dt className="mono text-xs uppercase tracking-[0.08em]" style={{ color: b.muted }}>Stack</dt>
                      <dd>{app.stack}</dd>
                    </>
                  ) : (
                    <>
                      <dt className="mono text-xs uppercase tracking-[0.08em]" style={{ color: b.muted }}>Built for</dt>
                      <dd>{app.audience}</dd>
                    </>
                  )}
                </dl>

                <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
                  {(mode === "me" ? app.built : app.features).map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full" style={{ background: b.accent, color: b.accentInk }}>
                        <CheckIcon size={12} weight="bold" />
                      </span>
                      <span className="text-pretty">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-9 self-start"
                  style={{ background: b.accent, color: b.accentInk }}
                  onPointerDownCapture={(e) => e.stopPropagation()}
                >
                  <GlobeSimpleIcon size={18} weight="duotone" /> Visit {app.host}
                </a>
              </div>

              {/* widened browser mockup, bleeding off the right edge on desktop */}
              <motion.div
                initial={{ x: dir * 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
                className="relative self-center lg:-mr-[14%]"
              >
                <div
                  className="overflow-hidden rounded-[18px] border shadow-[0_50px_100px_-40px_rgba(0,0,0,.6)] lg:rounded-r-none"
                  style={{ borderColor: b.line, background: "#0d0f14" }}
                >
                  <div className="flex items-center gap-3 border-b border-white/10 bg-[#16181f] px-4 py-3">
                    <div className="flex gap-1.5" aria-hidden>
                      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="size-2.5 rounded-full bg-[#febc2e]" />
                      <span className="size-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="mono mx-auto flex min-w-0 max-w-[60%] flex-1 items-center justify-center truncate rounded-md bg-white/[.07] px-3 py-1 text-[11px] text-white/70">
                      {app.host}
                    </div>
                    <span className="w-10" aria-hidden />
                  </div>
                  <div className="relative aspect-[1440/900]">
                    <Image
                      src={`/work/web/${app.slug}.jpg`}
                      alt={`${app.name} home page`}
                      fill
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="pointer-events-none select-none object-cover object-top"
                      draggable={false}
                      priority={i === 0}
                    />
                  </div>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.35 }}
                  className="relative z-10 -mt-10 ml-4 w-max max-w-[calc(100%-2rem)] lg:absolute lg:-left-10 lg:bottom-8 lg:mt-0"
                >
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                    <LiveWidget slug={app.slug} b={b} />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.article>
          </AnimatePresence>
        </motion.div>

        {/* index strip */}
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0" role="group" aria-label="Choose a product">
          {WEB_APPS.map((a, k) => {
            const on = k === i;
            return (
              <button
                key={a.slug}
                type="button"
                aria-pressed={on}
                onClick={() => go(k)}
                className={`group relative flex min-h-14 shrink-0 items-center gap-2.5 overflow-hidden rounded-2xl border px-3 py-2.5 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                  on ? "border-transparent bg-ink text-bg" : "border-line bg-surface text-ink hover:border-accent/40"
                }`}
              >
                <AppIcon src={a.icon} name={a.name} bg={a.brand.bg} fg={a.brand.accent} size={28} />
                <span className="min-w-0 whitespace-nowrap text-[13px] font-medium sm:truncate">{a.name}</span>
                {on && (
                  <motion.span
                    key={`bar-${i}`}
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left"
                    style={{ background: a.brand.accent }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
