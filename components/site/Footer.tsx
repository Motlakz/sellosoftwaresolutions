"use client";

import { COPY, ORG, PERSON, SOCIALS } from "@/lib/content";
import { CaretUpIcon } from "@/lib/icons";
import { ModeToggle } from "./Nav";
import { useMode } from "./Portfolio";
import BrandMark from "./BrandMark";

export default function Footer() {
  const { mode } = useMode();
  const c = COPY[mode];
  const socials = SOCIALS.filter((s) => s.href);
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-sm">
            <BrandMark mode={mode} size={44} className="mb-5" />
            <p className="text-pretty text-muted">
              {mode === "me" ? (
                <>
                  <span className="font-medium text-ink">{PERSON.name}</span> · {PERSON.title}
                </>
              ) : (
                <>
                  <span className="font-medium text-ink">{ORG.name}</span> · small software, made with care
                </>
              )}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-sm text-muted">View as</span>
              <ModeToggle pillId="mode-pill-footer" />
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1 text-sm text-muted">
            {c.nav.map((l) => (
              <a key={l.href} className="link-draw py-3" href={l.href}>
                {l.label}
              </a>
            ))}
            {socials.map((s) => (
              <a key={s.label} className="link-draw py-3" href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div
        aria-hidden
        className="mt-16 select-none text-center font-display text-[clamp(96px,26vw,380px)] font-bold leading-[0.78] tracking-[-0.07em] text-transparent transition-colors duration-700 [-webkit-text-stroke:1.5px_var(--line)] hover:text-tint"
      >
        {mode === "me" ? "Motlakz" : "Sello"}
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-line py-4 text-sm text-muted">
        <span>© 2026 {mode === "me" ? PERSON.name : ORG.name}</span>
        <a href="#top" className="link-draw inline-flex min-h-11 items-center gap-1.5">
          <CaretUpIcon size={14} weight="bold" /> Back to top
        </a>
      </div>
    </footer>
  );
}
