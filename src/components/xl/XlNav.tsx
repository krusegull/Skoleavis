"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Category } from "@prisma/client";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/constants";
import { categoryColor } from "./CategoryTag";

const NAV_CATEGORIES: Category[] = [Category.NEWS, Category.SPORT, Category.CULTURE, Category.COMPETITION];

export function XlNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Innholdet scroller inne i #xl-scroll (layoutets fullskjerms-overlay),
    // ikke på window - må lytte på riktig element.
    const el = document.getElementById("xl-scroll");
    if (!el) return;
    function onScroll() {
      setScrolled((el as HTMLElement).scrollTop > 40);
    }
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-[#07070a]/80 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/xl" className="font-display text-xl font-bold tracking-tight text-white">
          STUA<span className="xl-gradient-text">NYTT.</span>
        </Link>
        <nav className="hidden items-center gap-6 font-mono text-xs uppercase tracking-[0.15em] text-white/70 md:flex">
          {NAV_CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/xl/kategori/${CATEGORY_SLUGS[c]}`}
              className="transition-colors hover:text-white"
              style={{ textDecorationColor: categoryColor(c) }}
            >
              {CATEGORY_LABELS[c]}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          className="shrink-0 rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white/60 transition-colors hover:border-white/50 hover:text-white"
        >
          ← Vanlig visning
        </Link>
      </div>
    </header>
  );
}
