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
        scrolled ? "border-b border-white/15 bg-[#0d0d0e]/90 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/xl" className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="h-8 w-8" />
          <span className="font-display text-lg font-black italic tracking-tight text-[#f3ede0]">Stuanytt</span>
        </Link>
        <nav className="hidden items-center gap-6 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#f3ede0]/60 md:flex">
          {NAV_CATEGORIES.map((c) => (
            <Link
              key={c}
              href={`/xl/kategori/${CATEGORY_SLUGS[c]}`}
              className="border-b-2 border-transparent pb-0.5 transition-colors hover:text-[#f3ede0]"
              style={{ borderBottomColor: "transparent" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderBottomColor = categoryColor(c))}
              onMouseLeave={(e) => (e.currentTarget.style.borderBottomColor = "transparent")}
            >
              {CATEGORY_LABELS[c]}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          className="shrink-0 border border-[#f3ede0]/25 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-[#f3ede0]/60 transition-colors hover:border-[#f3ede0]/60 hover:text-[#f3ede0]"
        >
          ← Vanlig visning
        </Link>
      </div>
    </header>
  );
}
