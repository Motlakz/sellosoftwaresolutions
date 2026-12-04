"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import ShinyText from "@/components/reactbits/ShinyText";
import Magnet from "@/components/reactbits/Magnet";
import { COPY, GAMES, PERSON, PRODUCT_COUNT } from "@/lib/content";
import { EnvelopeSimpleIcon, HandTapIcon, MapPinIcon, RocketLaunchIcon, SquaresFourIcon } from "@/lib/icons";
import { useMode } from "./Portfolio";

// WebGL backgrounds only run in the browser.
const BlobHero = dynamic(() => import("./BlobHero"), { ssr: false });
// RotatingText shuffles with Math.random() while rendering, so it runs client-side; the first phrase stands in.
const ROTATE = ["keep opening.", "pay for.", "tell friends about."];
const RotatingText = dynamic(() => import("@/components/reactbits/RotatingText"), {
  ssr: false,
  loading: () => <span className="text-accent">{ROTATE[0]}</span>,
});

const EASE = [0.16, 1, 0.3, 1] as const;

// ShinyText blends colours in JS, so it needs real values, not CSS variables.
const SHINE = {
  me: { light: { base: "#4f4566", shine: "#6527e8" }, dark: { base: "#c9bfe0", shine: "#ffffff" } },
  studio: { light: { base: "#45526b", shine: "#2b5cd9" }, dark: { base: "#b4c1d8", shine: "#ffffff" } },
} as const;

/** The glass pill from the design spec: frosted, hairline border, a light sweeping across the text. */
function GlassEyebrow({ text, icon }: { text: string; icon?: ReactNode }) {
  const { mode, theme } = useMode();
  const col = SHINE[mode][theme];
  return (
    <span className="mono inline-flex items-center gap-2 rounded-full border border-line bg-surface/55 px-3.5 py-1.5 text-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_8px_24px_-14px_var(--glow)] backdrop-blur-md">
      {icon}
      <ShinyText key={theme} text={text} color={col.base} shineColor={col.shine} speed={2.6} />
    </span>
  );
}

function Line({ i, children, className = "" }: { i: number; children: ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 3 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.09 }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Rise({ i, children, className = "" }: { i: number; children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1, ease: EASE, delay: 0.5 + i * 0.12 }}
    >
      {children}
    </motion.div>
  );
}

function Actions() {
  const { mode } = useMode();
  const c = COPY[mode];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Magnet padding={60} magnetStrength={4} maxOffset={14}>
        <a href={c.primary.href} className="btn btn-primary">
          <SquaresFourIcon size={18} weight="duotone" /> {c.primary.label}
        </a>
      </Magnet>
      <Magnet padding={60} magnetStrength={4} maxOffset={14}>
        <a href={c.secondary.href} className="btn btn-ghost">
          {mode === "me" ? <EnvelopeSimpleIcon size={18} weight="duotone" /> : <RocketLaunchIcon size={18} weight="duotone" />} {c.secondary.label}
        </a>
      </Magnet>
    </div>
  );
}

function PersonalHero() {
  const c = COPY.me;
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-28 sm:pb-16 lg:items-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_40%,var(--tint),transparent_70%)]" />

      <div className="wrap pointer-events-none relative z-10">
        <div className="relative max-w-[760px]">
          <Rise i={-3} className="mb-6">
            <GlassEyebrow text={c.eyebrow} icon={<MapPinIcon size={16} weight="duotone" className="text-accent" />} />
          </Rise>
          <h1 className="font-display text-[clamp(46px,7.4vw,112px)] font-semibold leading-[0.95] tracking-[-0.05em]">
            <Line i={0}>Hi, I&apos;m {PERSON.first}.</Line>
            <Line i={1} className="font-serif text-[0.9em] font-normal italic tracking-[-0.02em] text-muted">
              I build apps people
            </Line>
            <span className="block pb-[0.1em]">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.4 }}
              >
                <RotatingText
                  texts={ROTATE}
                  mainClassName="text-accent overflow-hidden"
                  staggerFrom="last"
                  staggerDuration={0.02}
                  rotationInterval={2600}
                  effect="slide"
                  transition={{ type: "spring", damping: 28, stiffness: 380 }}
                />
              </motion.span>
            </span>
          </h1>
          <Rise i={0} className="mt-8 max-w-xl">
            <p className="text-pretty text-lg leading-relaxed text-muted sm:text-xl">
              <span className="font-medium text-ink">Full-stack engineer for web, mobile and AI.</span> I design, build and
              ship complete products, from the database schema to the app store, and I keep them running.
            </p>
          </Rise>
          <Rise i={1} className="pointer-events-auto mt-9">
            <Actions />
          </Rise>
        </div>

      </div>

      {/* The blob from the design spec: drag the cursor to stir it, click to morph it into a wave */}
      <BlobHero className="absolute inset-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="mono pointer-events-none absolute bottom-8 right-[max(16px,calc((100vw-1240px)/2+32px))] hidden items-center gap-1.5 text-xs text-muted lg:flex"
      >
        <HandTapIcon size={15} weight="duotone" className="text-accent" /> Move your cursor, click to ripple it
      </motion.span>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </section>
  );
}

function StudioHero() {
  const c = COPY.studio;
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32">
      {/* The dot wave from the design spec: it leans toward the cursor; a click sends a ripple */}
      <BlobHero variant="wave" className="absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_95%,var(--bg)_15%,transparent_62%)]" />

      <div className="wrap pointer-events-none relative z-10">
        <Rise i={-3} className="mb-6">
          <GlassEyebrow text={c.eyebrow} />
        </Rise>
        <h1 className="max-w-[12ch] font-display text-[clamp(52px,9vw,140px)] font-semibold leading-[0.9] tracking-[-0.055em]">
          <Line i={0}>Small software,</Line>
          <Line i={1}>made with care</Line>
          <Line i={2} className="font-serif font-normal italic tracking-[-0.02em] text-accent-2">
            &amp; a little joy.
          </Line>
        </h1>
        <div className="mt-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Rise i={0} className="max-w-xl">
            <p className="text-pretty text-lg leading-relaxed text-muted sm:text-xl">
              <span className="font-medium text-ink">
                {PRODUCT_COUNT} products live, {GAMES.length} games on the way.
              </span>{" "}
              Pricing, localisation and email for software teams, and everyday apps for health, habits and relationships.
            </p>
          </Rise>
          <Rise i={1} className="pointer-events-auto">
            <Actions />
          </Rise>
        </div>
      </div>
    </section>
  );
}

export default function Hero() {
  const { mode } = useMode();
  return mode === "me" ? <PersonalHero key="me" /> : <StudioHero key="studio" />;
}
