"use client";

import { useEffect, useRef, useState } from "react";

/** The Pro card: its ring closes and the sheen passes once; the edge travels only while the card is on screen. */
export function ProCard({ children }: { children: React.ReactNode }) {
  const card = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [twinkle, setTwinkle] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const once = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        once.disconnect();
        setSeen(true);
        timer = setTimeout(() => setTwinkle(true), 1600);
      },
      { threshold: 0.35 },
    );
    const onScreen = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    once.observe(card.current!);
    onScreen.observe(card.current!);
    return () => {
      once.disconnect();
      onScreen.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`plan plan--pro${seen ? " is-in" : ""}${twinkle ? " is-twinkle" : ""}${live ? " is-live" : ""}`} id="pro-card" ref={card}>
      {children}
    </div>
  );
}
