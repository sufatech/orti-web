"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { pageIdForPath } from "@/lib/routes";

/** Gentle reveal, once: every .rv on the page gets .is-in when it scrolls into view. */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const home = pageIdForPath(pathname) === "home";
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.classList.add("is-in");
        }),
      { threshold: home ? 0.2 : 0.1 },
    );
    document.querySelectorAll(".site .rv:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
