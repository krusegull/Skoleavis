import { Category } from "@prisma/client";
import { CATEGORY_LABELS } from "@/lib/constants";

/**
 * Hver kategori får sin egen, dempede fargeidentitet i WOW-utgaven - rent
 * visuelt, påvirker ikke resten av siden. Dempede/"redaksjonelle" farger
 * fremfor neonfarger, for et roligere og mer profesjonelt preg enn den
 * aller første versjonen av /xl hadde.
 */
const CATEGORY_COLORS: Record<Category, string> = {
  NEWS: "#c0392b",
  REPORTAGE: "#9a6a3a",
  INTERVIEW: "#2f6f6a",
  REVIEW: "#6b5b95",
  SPORT: "#2e7d5b",
  CULTURE: "#a8763e",
  WEEKLY_PICK: "#b5892b",
  HISTORICAL_NEWS: "#6b6258",
  COMPETITION: "#1f6f8b",
  OPINION: "#9c4221",
  DIFFERENT_DAYS: "#4a7a6b",
  CROSSWORD: "#7a4a6b",
};

export function categoryColor(category: Category): string {
  return CATEGORY_COLORS[category] ?? "#d6ff3f";
}

export function CategoryTag({ category, size = "md" }: { category: Category; size?: "sm" | "md" }) {
  const color = categoryColor(category);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono uppercase tracking-[0.15em] ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs"
      }`}
      style={{ borderColor: `${color}55`, color, backgroundColor: `${color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {CATEGORY_LABELS[category]}
    </span>
  );
}
