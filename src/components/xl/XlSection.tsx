import Link from "next/link";
import { Article, Category } from "@prisma/client";
import { CATEGORY_LABELS, CATEGORY_SLUGS } from "@/lib/constants";
import { categoryColor } from "./CategoryTag";
import { XlArticleCard } from "./XlArticleCard";
import { Reveal } from "./Reveal";

type ArticleWithVideo = Pick<Article, "id" | "title" | "teaser" | "ingress" | "imageUrl" | "category" | "publishedAt"> & {
  _count?: { videos: number };
};

/** Én tydelig avgrenset kategori-seksjon på forsiden - "logiske kategorier" fremfor én lang, blandet strøm. */
export function XlSection({ category, articles }: { category: Category; articles: ArticleWithVideo[] }) {
  if (articles.length === 0) return null;
  const [feature, ...rest] = articles;
  const color = categoryColor(category);

  return (
    <section id={`seksjon-${CATEGORY_SLUGS[category]}`} className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-20">
      <Reveal>
        <div className="flex items-center justify-between gap-4 border-b pb-3" style={{ borderColor: `${color}40` }}>
          <h2 className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.25em] text-[#f3ede0]/50">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
            {CATEGORY_LABELS[category]}
          </h2>
          <Link
            href={`/xl/kategori/${CATEGORY_SLUGS[category]}`}
            className="font-sans text-xs uppercase tracking-[0.15em] text-[#f3ede0]/40 transition-colors hover:text-[#f3ede0]"
          >
            Se alle →
          </Link>
        </div>
      </Reveal>

      <div className={`mt-8 grid grid-cols-1 gap-x-8 gap-y-12 ${rest.length > 0 ? "lg:grid-cols-3" : ""}`}>
        <div className={rest.length > 0 ? "lg:col-span-2" : ""}>
          <Reveal>
            <XlArticleCard article={feature} size="lg" hasVideo={(feature._count?.videos ?? 0) > 0} />
          </Reveal>
        </div>
        {rest.length > 0 && (
          <div className="flex flex-col gap-8">
            {rest.slice(0, 2).map((a, i) => (
              <Reveal key={a.id} delay={(i + 1) * 70}>
                <XlArticleCard article={a} size="sm" hasVideo={(a._count?.videos ?? 0) > 0} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
