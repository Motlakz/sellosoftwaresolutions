"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

/** True while the element is on screen. */
export function useOnScreen<T extends Element>(ref: RefObject<T | null>, margin = "0px") {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return on;
}

/**
 * Calls `fn` every `ms` while the element is on screen and motion is allowed.
 * Fires once straight away when it becomes visible, so loops restart on view.
 */
export function useTicker<T extends Element>(ref: RefObject<T | null>, ms: number, fn: () => void) {
  const on = useOnScreen(ref);
  const reduce = useReducedMotion();
  const cb = useRef(fn);
  useEffect(() => {
    cb.current = fn;
  });
  useEffect(() => {
    if (!on || reduce) return;
    const first = window.setTimeout(() => cb.current(), 120);
    const id = window.setInterval(() => cb.current(), ms);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [on, reduce, ms]);
  return on;
}

/**
 * Auto-demo for interactive mock-ups: `step` runs every `ms` while on screen,
 * but pauses for `quiet` ms after the visitor touches the mock.
 * Spread `bind` on the mock's root so any pointer or key use counts as a touch.
 */
export function useIdleDemo<T extends Element>(ref: RefObject<T | null>, ms: number, step: () => void, quiet = 7000) {
  const last = useRef(0);
  useTicker(ref, ms, () => {
    if (Date.now() - last.current > quiet) step();
  });
  const touch = () => {
    last.current = Date.now();
  };
  return { onPointerDown: touch, onKeyDown: touch };
}
