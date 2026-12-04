"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import ClickSpark from "@/components/reactbits/ClickSpark";
import { COPY, FX, type Mode } from "@/lib/content";
import { applyTheme, useTheme, type Theme } from "@/lib/theme";
import Nav from "./Nav";
import Hero from "./Hero";
import Lineup from "./Lineup";
import WorkCarousel from "./WorkCarousel";
import AppsAndGames from "./AppsAndGames";
import { BuildNotes, Experience } from "./About";
import Scene, { SceneRail } from "./Scene";
import Services from "./Services";
import CompanyProfile from "./studio/CompanyProfile";
import Catalogue from "./studio/Catalogue";
import Contact from "./Contact";
import Footer from "./Footer";

type Origin = { x: number; y: number };
type Ctx = {
  mode: Mode;
  theme: Theme;
  switchMode: (next: Mode, origin?: Origin) => void;
  switchTheme: (next: Theme, origin?: Origin) => void;
};
const ModeContext = createContext<Ctx>({ mode: "me", theme: "light", switchMode: () => {}, switchTheme: () => {} });

/** Runs a state change inside a circular reveal that grows from the clicked control. */
function reveal(apply: () => void, origin?: Origin) {
  const root = document.documentElement;
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 40;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${r}px`);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) apply();
  else document.startViewTransition(apply);
}
export const useMode = () => useContext(ModeContext);

const THEME_COLOR: Record<Theme, Record<Mode, string>> = {
  light: { me: "#faf8ff", studio: "#f5f7fb" },
  dark: { me: "#0c0714", studio: "#050912" },
};

export default function Portfolio({ initialMode }: { initialMode: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const theme = useTheme();

  // Keep <html>, the tab title and the browser chrome in step with the mode.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.mode = mode;
    document.title = COPY[mode].metaTitle;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme][mode]);
  }, [mode, theme]);

  const switchMode = useCallback(
    (next: Mode, origin?: Origin) => {
      if (next === mode) return;
      reveal(() => flushSync(() => setMode(next)), origin);
      // Each mode has its own shareable URL: "/" (personal) and "/studio".
      window.history.replaceState(window.history.state, "", next === "studio" ? "/studio" : "/");
    },
    [mode],
  );

  const switchTheme = useCallback(
    (next: Theme, origin?: Origin) => {
      if (next === theme) return;
      reveal(() => applyTheme(next), origin);
    },
    [theme],
  );

  return (
    <ModeContext.Provider value={{ mode, theme, switchMode, switchTheme }}>
      <MotionConfig reducedMotion="user">
        <ClickSpark sparkColor={FX[mode].spark} sparkCount={9} sparkRadius={22} sparkSize={9} duration={500} shape="line">
          <div data-mode={mode} className="relative min-h-dvh bg-bg text-ink">
            <a
              href="#main"
              className="sr-only z-[60] rounded-full bg-accent px-5 py-3 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>
            <Nav />
            <SceneRail key={mode} />
            <main id="main">
              <Hero />
              {mode === "me" && <Lineup />}
              {mode === "me" ? (
                <>
                  <Scene n={1} label="Selected work">
                    <WorkCarousel />
                  </Scene>
                  <Scene n={2} label="Experience" tone="raised">
                    <Experience />
                  </Scene>
                  <Scene n={3} label="Under the hood">
                    <BuildNotes />
                  </Scene>
                  <Scene n={4} label="Apps & games" tone="raised">
                    <AppsAndGames />
                  </Scene>
                  <Scene n={5} label="Contact">
                    <Contact />
                  </Scene>
                </>
              ) : (
                <>
                  <Scene n={1} label="Company">
                    <CompanyProfile />
                  </Scene>
                  <Scene n={2} label="Portfolio" tone="raised">
                    <Catalogue />
                  </Scene>
                  <Scene n={3} label="Services">
                    <Services />
                  </Scene>
                  <Scene n={4} label="Enquiries" tone="raised">
                    <Contact />
                  </Scene>
                </>
              )}
            </main>
            <Footer />
          </div>
        </ClickSpark>
      </MotionConfig>
    </ModeContext.Provider>
  );
}
