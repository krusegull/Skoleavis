import { Category } from "@prisma/client";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/constants";
import { categoryColor } from "./CategoryTag";

/** Hurtig-anker-navigasjon til kategori-seksjonene lenger ned på forsiden. */
export function XlJumpNav({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;
  return (
    <div className="xl-jumpnav sticky top-[60px] z-30 -mx-5 flex gap-2 overflow-x-auto border-b border-white/10 bg-[#111013]/90 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:border sm:px-3">
      {categories.map((c) => (
        <a
          key={c}
          href={`#seksjon-${CATEGORY_SLUGS[c]}`}
          className="shrink-0 rounded-full border px-3 py-1 font-sans text-[11px] uppercase tracking-[0.1em] text-[#f3ede0]/60 transition-colors hover:text-[#f3ede0]"
          style={{ borderColor: `${categoryColor(c)}40` }}
        >
          {CATEGORY_LABELS[c]}
        </a>
      ))}
    </div>
  );
}
