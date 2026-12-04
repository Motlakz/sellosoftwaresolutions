"use client";

import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import { ALL_APP_NAMES } from "@/lib/content";
import { SparkleIcon } from "@/lib/icons";

const half = Math.ceil(ALL_APP_NAMES.length / 2);
const row = (names: string[]) => (
  <span className="inline-flex items-center">
    {names.map((n) => (
      <span key={n} className="inline-flex items-center">
        {n}
        <SparkleIcon weight="duotone" className="mx-[0.35em] size-[0.55em] text-accent" aria-hidden />
      </span>
    ))}
  </span>
);
const ROW_A = row(ALL_APP_NAMES.slice(0, half));
const ROW_B = row(ALL_APP_NAMES.slice(half));

/** Marquee of every product name, speeding up with the scroll. */
export default function Lineup() {
  return (
    <section aria-label="All products" className="relative py-16 sm:py-20">
      <div className="border-y border-line bg-surface py-7 font-display">
        <ScrollVelocity
          texts={[ROW_A, ROW_B]}
          velocity={40}
          numCopies={4}
          fadeEdges
          pauseOnHover
          fontSize="clamp(36px, 5.4vw, 80px)"
          fontWeight={600}
          color="var(--ink)"
          scrollerClassName="tracking-[-0.04em] leading-[1.15]"
        />
      </div>
    </section>
  );
}
