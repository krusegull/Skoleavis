"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    // Innholdet scroller inne i #xl-scroll (layoutets fullskjerms-overlay),
    // ikke på window/documentElement - må lytte på riktig element.
    const el = document.getElementById("xl-scroll");
    if (!el) return;
    function onScroll() {
      if (!el) return;
      const scrollable = el.scrollHeight - el.clientHeight;
      setPct(scrollable > 0 ? (el.scrollTop / scrollable) * 100 : 0);
    }
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return <div className="xl-progress" style={{ width: `${pct}%` }} />;
}
