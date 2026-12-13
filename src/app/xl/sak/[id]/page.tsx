import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArticleStatus } from "@prisma/client";
import { CategoryTag } from "@/components/xl/CategoryTag";
import { XlArticleCard } from "@/components/xl/XlArticleCard";
import { ReadingProgress } from "@/components/xl/ReadingProgress";
import { Reveal } from "@/components/xl/Reveal";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { ensureRichTextHtml } from "@/lib/richTextCompat";
import { NewspaperVideo } from "@/components/media/NewspaperVideo";

export const revalidate = 30;

export default async function XlArtikkelPage({ params }: { params: { id: string } }) {
  const article = await prisma.article.findUnique({
    where: { id: params.id },
    include: { videos: { orderBy: { sortOrder: "asc" } } },
  });

  if (!article || article.status !== ArticleStatus.PUBLISHED) notFound();

  const related = await prisma.article.findMany({
    where: {
      status: ArticleStatus.PUBLISHED,
      id: { not: article.id },
      OR: [{ category: article.category }, { additionalCategories: { has: article.category } }],
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const bodyHtml = ensureRichTextHtml(article.body);

  return (
    <div className="relative z-10">
      <ReadingProgress />

      <div className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
        {article.imageUrl ? (
          <Image src={article.imageUrl} alt={article.title} fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#161620] via-[#07070a] to-[#07070a]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/50 to-transparent" />
      </div>

      <article className="mx-auto max-w-2xl px-5 pb-24 pt-4">
        <div className="-mt-20 flex flex-wrap items-center gap-3">
          <CategoryTag category={article.category} size="md" />
          {article.additionalCategories.length > 0 && (
            <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/40">
              Også under: {article.additionalCategories.map((c) => CATEGORY_LABELS[c]).join(", ")}
            </span>
          )}
        </div>

        <Reveal>
          <h1 className="mt-5 font-display text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.02] text-white">
            {article.title}
          </h1>
        </Reveal>

        {article.ingress && (
          <Reveal delay={60}>
            <p className="mt-6 text-xl leading-relaxed text-white/60">{article.ingress}</p>
          </Reveal>
        )}

        <p className="mt-6 border-b border-white/10 pb-6 font-mono text-xs uppercase tracking-[0.15em] text-white/30">
          {formatDate(article.publishedAt)}
        </p>

        {article.videos.map((video) => (
          <NewspaperVideo key={video.id} src={video.url} muted={video.muted} className="mt-10 h-auto w-full rounded-2xl bg-black" />
        ))}

        <div
          className="xl-prose xl-dropcap mt-10 text-lg text-white/80"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-28">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">Flere saker</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.id} delay={i * 80}>
                <XlArticleCard article={a} size="sm" />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
