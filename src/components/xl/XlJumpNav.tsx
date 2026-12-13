import { Category } from "@prisma/client";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/constants";

/** Hurtig-anker-navigasjon til kategori-seksjonene lenger ned på forsiden - stilisert som en avis' "innhold denne utgaven"-indeks. */
export function XlJumpNav({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;
  return (
    <div className="xl-jumpnav sticky top-[57px] z-30 -mx-5 flex items-center gap-0 overflow-x-auto border-y border-white/15 bg-[#0d0d0e]/95 px-5 backdrop-blur-xl sm:mx-0 sm:px-0">
      {categories.map((c, i) => (
        <a
          key={c}
          href={`#seksjon-${CATEGORY_SLUGS[c]}`}
          className={`shrink-0 whitespace-nowrap px-4 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3ede0]/55 transition-colors hover:text-[var(--xl-red)] ${
            i > 0 ? "border-l border-white/15" : ""
          }`}
        >
          {CATEGORY_LABELS[c]}
        </a>
      ))}
    </div>
  );
}
