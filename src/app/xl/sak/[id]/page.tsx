import { notFound } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArticleStatus } from "@prisma/client";
import { CategoryTag } from "@/components/xl/CategoryTag";
import { XlArticleCard } from "@/components/xl/XlArticleCard";
import { XlHeroVideo } from "@/components/xl/XlHeroVideo";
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
    include: { _count: { select: { videos: true } } },
  });

  const bodyHtml = ensureRichTextHtml(article.body);
  const [leadVideo, ...extraVideos] = article.videos;

  return (
    <div className="relative z-10">
      <ReadingProgress />

      <div className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
        {leadVideo ? (
          <XlHeroVideo src={leadVideo.url} poster={article.imageUrl ?? undefined} defaultMuted={leadVideo.muted} />
        ) : article.imageUrl ? (
          <Image src={article.imageUrl} alt={article.title} fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#2a2730] via-[#111013] to-[#111013]" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111013] via-[#111013]/40 to-transparent" />
      </div>

      {/* Lesefladen - lys "papir"-bakgrunn for selve artikkelteksten, se styles.css for begrunnelse. */}
      <article className="xl-paper relative shadow-[0_-20px_60px_rgba(0,0,0,0.35)]">
        <div className="mx-auto max-w-2xl px-5 pb-24 pt-10">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryTag category={article.category} size="md" />
            {article.additionalCategories.length > 0 && (
              <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-[#1d1a16]/40">
                Også under: {article.additionalCategories.map((c) => CATEGORY_LABELS[c]).join(", ")}
              </span>
            )}
          </div>

          <Reveal>
            <h1 className="mt-5 font-display text-[clamp(2rem,5.5vw,3.3rem)] font-black leading-[1.02] tracking-tight text-[#1d1a16]">
              {article.title}
            </h1>
          </Reveal>

          {article.ingress && (
            <Reveal delay={60}>
              <p className="font-read mt-6 text-xl leading-relaxed text-[#1d1a16]/70">{article.ingress}</p>
            </Reveal>
          )}

          <p className="mt-6 border-b border-[#1d1a16]/10 pb-6 font-sans text-xs uppercase tracking-[0.15em] text-[#1d1a16]/40">
            {formatDate(article.publishedAt)}
          </p>

          {extraVideos.map((video) => (
            <NewspaperVideo
              key={video.id}
              src={video.url}
              muted={video.muted}
              className="mt-10 h-auto w-full border border-[#1d1a16]/15 bg-black"
            />
          ))}

          <div
            className="xl-prose xl-dropcap mt-10 text-lg text-[#1d1a16]/85"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />
        </div>
      </article>

      {related.length > 0 && (
        <section className="relative z-10 mx-auto max-w-6xl px-5 pb-28 pt-20">
          <Reveal>
            <h2 className="font-sans text-xs uppercase tracking-[0.25em] text-[#f3ede0]/40">Flere saker</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.id} delay={i * 80}>
                <XlArticleCard article={a} size="sm" hasVideo={a._count.videos > 0} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
