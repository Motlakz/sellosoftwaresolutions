"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { COPY, ORG, PERSON, type Mode } from "@/lib/content";
import { BriefcaseIcon, MoonStarsIcon, SunIcon, UserIcon } from "@/lib/icons";
import { useMode } from "./Portfolio";

const LABELS: Record<Mode, string> = { me: "Me", studio: "Studio" };

export function ModeToggle({ pillId = "mode-pill" }: { pillId?: string }) {
  const { mode, switchMode } = useMode();
  return (
    <div
      role="radiogroup"
      aria-label="View the portfolio as"
      className="relative flex rounded-full border border-line bg-bg/60 p-1"
    >
      {(["me", "studio"] as Mode[]).map((m) => {
        const active = mode === m;
        return (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const keyboard = e.clientX === 0 && e.clientY === 0;
              switchMode(m, keyboard ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: e.clientX, y: e.clientY });
            }}
            className={`relative h-11 rounded-full px-4 text-sm font-semibold transition-colors ${
              active ? "text-accent-ink" : "text-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              {m === "me" ? <UserIcon size={15} weight={active ? "fill" : "regular"} /> : <BriefcaseIcon size={15} weight={active ? "fill" : "regular"} />}
              {LABELS[m]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ThemeToggle() {
  const { theme, switchTheme } = useMode();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        switchTheme(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-bg/60 text-ink transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="grid place-items-center"
        >
          {dark ? <MoonStarsIcon size={20} weight="duotone" /> : <SunIcon size={20} weight="duotone" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default function Nav() {
  const { mode } = useMode();
  const copy = COPY[mode];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <div
        className={`mx-auto flex w-full max-w-[1180px] items-center justify-between gap-3 rounded-full border py-1.5 pl-4 pr-1.5 backdrop-blur-xl transition-all duration-500 sm:pl-5 ${
          scrolled ? "border-line bg-surface/80 shadow-[0_20px_50px_-30px_rgba(20,20,60,.35)]" : "border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex min-h-11 items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <span
            aria-hidden
            className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-accent text-[11px] font-bold text-accent-ink transition-transform duration-500 ease-spring group-hover:rotate-[20deg]"
          >
            {mode === "me" ? PERSON.initials : "S"}
          </span>
          <span className="hidden sm:inline">{mode === "me" ? PERSON.first : ORG.short}</span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {copy.nav.map((l) => (
            <a key={l.href} href={l.href} className="link-draw py-2">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ModeToggle />
          <a href={copy.cta.href} className="btn btn-primary hidden !min-h-11 !px-5 !text-sm sm:inline-flex">
            {copy.cta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
