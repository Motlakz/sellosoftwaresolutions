"use client";

import { motion } from "motion/react";
import { TOOLBOX, usedIn } from "@/lib/content";
import { brandMark } from "@/lib/brand-icons";

const EASE = [0.16, 1, 0.3, 1] as const;

// Bento spans on a 6-column grid, in TOOLBOX order (rows add up to 6).
const SPAN = ["lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
const PRACTICE = new Set(["REST APIs", "AES-256-GCM"]);
const isPractice = (t: string) => PRACTICE.has(t) || t.charAt(0) === t.charAt(0).toLowerCase();

function Mark({ name, i }: { name: string; i: number }) {
  const m = brandMark(name);
  return (
    <motion.li
      variants={{ hidden: { opacity: 0, y: 14, scale: 0.7 }, show: { opacity: 1, y: 0, scale: 1 } }}
      transition={{ type: "spring", stiffness: 420, damping: 24, delay: i * 0.035 }}
      className="group/m flex w-[68px] flex-col items-center gap-1.5 text-center"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-white shadow-[0_6px_18px_-10px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition-transform duration-300 ease-spring group-hover/m:-translate-y-1 group-hover/m:rotate-[-4deg]">
        {m && "img" in m ? (
          // eslint-disable-next-line @next/next/no-img-element -- tiny local brand icon
          <img src={m.img} alt="" width={26} height={26} className="size-[26px] rounded-md object-contain" />
        ) : m ? (
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill={`#${m.hex}`}>
            <path d={m.path} />
          </svg>
        ) : (
          <span className="font-display text-sm font-bold tracking-tight text-[#1a1530]" aria-hidden>
            {name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
          </span>
        )}
      </span>
      <span className="text-[11.5px] leading-tight text-muted transition-colors group-hover/m:text-ink">{name}</span>
    </motion.li>
  );
}

/** The full stack as a bento wall of real logos, each tile naming where it's used. */
export default function StackWall() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {TOOLBOX.map((g, k) => {
        const marks = g.items.filter((t) => !isPractice(t));
        const practices = g.items.filter(isPractice);
        const uses = Array.from(new Set(g.items.flatMap(usedIn)));
        return (
          <motion.article
            key={g.group}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease: EASE, delay: (k % 3) * 0.08 }}
            className={`relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-6 ${SPAN[k] ?? "lg:col-span-2"}`}
          >
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-tint opacity-80" />
            <header className="relative flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-semibold tracking-tight">{g.group}</h3>
              <span className="mono text-xs text-muted">{g.items.length}</span>
            </header>
            <motion.ul variants={{ show: { transition: { staggerChildren: 0.04 } } }} className="relative mt-5 flex flex-wrap gap-x-2 gap-y-4">
              {marks.map((t, i) => (
                <Mark key={t} name={t} i={i} />
              ))}
            </motion.ul>
            {practices.length > 0 && (
              <ul className="relative mt-5 flex flex-wrap gap-1.5">
                {practices.map((p) => (
                  <li key={p} className="rounded-full bg-tint px-3 py-1 text-xs font-medium text-ink">
                    {p}
                  </li>
                ))}
              </ul>
            )}
            {uses.length > 0 && (
              <p className="relative mt-auto pt-6 text-xs text-muted">
                <span className="font-semibold text-accent">Used in</span> {uses.slice(0, 5).join(" · ")}
              </p>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}
