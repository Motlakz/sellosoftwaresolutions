"use client";

import type { ComponentType } from "react";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { FX, PROCESS, SERVICES } from "@/lib/content";
import { BrowserIcon, DeviceMobileIcon, RocketLaunchIcon, SparkleIcon } from "@/lib/icons";
import SectionHead from "./SectionHead";

type IconT = ComponentType<{ size?: number; weight?: "duotone" }>;
const ICONS: IconT[] = [BrowserIcon, DeviceMobileIcon, SparkleIcon, RocketLaunchIcon];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="services-title" kicker="Services" title="What we build for clients." />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <SpotlightCard
                key={s.title}
                spotlightColor={FX.studio.spot}
                theme="light"
                className="group flex flex-col border border-line transition-transform duration-500 ease-out-expo hover:-translate-y-0.5"
                style={{ ["--spotlight-card-surface" as string]: "var(--surface)" }}
              >
                <span className="mb-10 grid size-12 place-items-center rounded-2xl bg-tint text-accent-2 transition-transform duration-500 ease-spring group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={26} weight="duotone" />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 text-pretty text-muted">{s.body}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-8">
                  {s.tags.map((t) => (
                    <li key={t} className="mono rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>

        <h3 className="kicker mt-20">How an engagement runs</h3>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <li key={p.n} className="group relative bg-surface p-7 transition-colors duration-500 hover:bg-tint">
              <span className="font-mono text-xs tracking-[0.1em] text-accent-2">{p.n}</span>
              <div className="mt-4 font-display text-xl font-semibold tracking-[-0.02em]">{p.title}</div>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
