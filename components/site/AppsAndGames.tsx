"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { COPY, GAMES, MOBILE_APPS } from "@/lib/content";
import { ArrowUpRightIcon, DeviceMobileIcon, GameControllerIcon } from "@/lib/icons";
import SectionHead from "./SectionHead";
import { useMode } from "./Portfolio";
import AppDeck from "./phones/AppDeck";
import { RapidSlushGame, SlushRushGame } from "./games/MiniGames";

const EASE = [0.16, 1, 0.3, 1] as const;
const PLAY = [SlushRushGame, RapidSlushGame];

function GameGrid() {
  return (
    <div className="wrap grid gap-6 lg:grid-cols-2">
      {GAMES.map((g, k) => {
        const Game = PLAY[k];
        return (
          <article
            key={g.name}
            aria-label={g.name}
            className="flex flex-col overflow-hidden rounded-[30px] border-[3px]"
            style={{ background: g.brand.bg, color: g.brand.ink, borderColor: g.brand.ink }}
          >
            <Game />
            <div className="flex flex-1 flex-col gap-3 border-t-[3px] p-7 sm:p-8" style={{ borderColor: g.brand.ink }}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.03em]">{g.name}</h3>
                <a
                  href={g.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 active:scale-95"
                  style={{ background: g.brand.ink, color: g.brand.bg }}
                >
                  Visit the game <ArrowUpRightIcon size={15} weight="bold" />
                </a>
              </div>
              <span className="mono flex items-center gap-1.5 self-start rounded-full px-3 py-1.5 text-xs font-medium text-white" style={{ background: g.brand.accent }}>
                <GameControllerIcon size={14} weight="fill" /> {g.status}
              </span>
              <p className="max-w-[52ch] text-pretty opacity-85">{g.line}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

const TABS = [
  { id: "apps", label: `Apps`, count: MOBILE_APPS.length, Icon: DeviceMobileIcon },
  { id: "games", label: `Games`, count: GAMES.length, Icon: GameControllerIcon },
] as const;

/** Mobile apps and games in one section, switched in place. */
export default function AppsAndGames() {
  const { mode } = useMode();
  const [tab, setTab] = useState<"apps" | "games">("apps");
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <SectionHead
          id="mobile-title"
          kicker="In your pocket"
          title={tab === "apps" ? COPY[mode].mobileTitle : COPY[mode].gamesTitle}
          aside={
            <div role="group" aria-label="Show apps or games" className="flex rounded-full border border-line bg-surface p-1">
              {TABS.map(({ id, label, count, Icon }) => {
                const on = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setTab(id)}
                    className={`relative flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${on ? "text-accent-ink" : "text-muted hover:text-ink"}`}
                  >
                    {on && <motion.span layoutId="pocket-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                    <span className="relative flex items-center gap-1.5 font-sans">
                      <Icon size={16} weight={on ? "fill" : "regular"} /> {label}
                      <span className="tabular-nums opacity-70">{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          }
        />
      </div>
      <div className="mt-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {tab === "apps" ? <AppDeck /> : <GameGrid />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
