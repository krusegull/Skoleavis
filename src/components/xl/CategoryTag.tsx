import { Category } from "@prisma/client";
import { CATEGORY_LABELS } from "@/lib/constants";

/** Hver kategori får sin egen fargeidentitet i WOW-utgaven - rent visuelt, påvirker ikke resten av siden. */
const CATEGORY_COLORS: Record<Category, string> = {
  NEWS: "#d6ff3f",
  REPORTAGE: "#ff3f8e",
  INTERVIEW: "#3ff0ff",
  REVIEW: "#ffb84d",
  SPORT: "#4dff9e",
  CULTURE: "#c38fff",
  WEEKLY_PICK: "#ff5c5c",
  HISTORICAL_NEWS: "#ffd93f",
  COMPETITION: "#3fa9ff",
  OPINION: "#ff8a3f",
  DIFFERENT_DAYS: "#7effc3",
  CROSSWORD: "#f3a6ff",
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
