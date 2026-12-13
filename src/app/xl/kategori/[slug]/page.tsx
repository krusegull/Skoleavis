import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArticleStatus } from "@prisma/client";
import { SLUG_TO_CATEGORY, CATEGORY_LABELS } from "@/lib/constants";
import { XlArticleCard } from "@/components/xl/XlArticleCard";
import { CategoryTag } from "@/components/xl/CategoryTag";
import { Reveal } from "@/components/xl/Reveal";

export const revalidate = 30;

export default async function XlKategoriPage({ params }: { params: { slug: string } }) {
  const category = SLUG_TO_CATEGORY[params.slug];
  if (!category) notFound();

  const articles = await prisma.article.findMany({
    where: {
      status: ArticleStatus.PUBLISHED,
      OR: [{ category }, { additionalCategories: { has: category } }],
    },
    orderBy: { publishedAt: "desc" },
    include: { _count: { select: { videos: true } } },
  });

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-5 pb-28 pt-16">
      <Reveal>
        <CategoryTag category={category} size="md" />
        <h1 className="mt-5 font-display text-[clamp(2rem,6vw,4rem)] font-black uppercase leading-[0.9] tracking-tight text-[#f3ede0]">
          {CATEGORY_LABELS[category]}
        </h1>
      </Reveal>

      {articles.length === 0 ? (
        <p className="mt-10 text-[#f3ede0]/40">Ingen saker i denne kategorien ennå.</p>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.id} delay={(i % 6) * 60}>
              <XlArticleCard article={article} size="md" hasVideo={article._count.videos > 0} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
