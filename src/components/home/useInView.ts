"use client";

import { useEffect, useRef, type RefObject } from "react";

/** Calls `onSeen` once, the first time the element is on screen (by `threshold`). */
export function useOnceInView(ref: RefObject<Element | null>, onSeen: () => void, threshold = 0.45): void {
  const cb = useRef(onSeen);
  useEffect(() => {
    cb.current = onSeen;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const id = setTimeout(() => cb.current(), 0);
      return () => clearTimeout(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          cb.current();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}
