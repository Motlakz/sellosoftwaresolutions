"use client";

import type { ReactNode } from "react";
import KineticTitle from "./KineticTitle";

export default function SectionHead({
  kicker,
  title,
  aside,
  id,
}: {
  kicker: string;
  title: string;
  aside?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-3xl">
        <p className="kicker mb-4">{kicker}</p>
        <h2 id={id} className="h2">
          <KineticTitle key={title} text={title} />
        </h2>
      </div>
      {aside && <div className="mono text-[13px] text-muted">{aside}</div>}
    </div>
  );
}
