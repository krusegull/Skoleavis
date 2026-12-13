import Link from "next/link";
import Image from "next/image";
import { Article } from "@prisma/client";
import { CategoryTag } from "./CategoryTag";
import { formatDate } from "@/lib/utils";

type Props = {
  article: Pick<Article, "id" | "title" | "teaser" | "ingress" | "imageUrl" | "category" | "publishedAt">;
};

export function XlHero({ article }: Props) {
  const teaser = article.teaser || article.ingress;
  return (
    <Link href={`/xl/sak/${article.id}`} className="group relative block h-[92vh] min-h-[560px] w-full overflow-hidden">
      {article.imageUrl ? (
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          priority
          sizes="100vw"
          className="xl-kenburns object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a2730] via-[#111013] to-[#111013]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#111013] via-[#111013]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111013]/70 via-transparent to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-14">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[var(--xl-red)]" />
          <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-[var(--xl-red)]">Dagens toppsak</p>
        </div>
        <CategoryTag category={article.category} size="md" />
        <h1 className="mt-5 font-display text-[clamp(2.2rem,6.5vw,5rem)] font-black leading-[0.95] tracking-tight text-[#f3ede0] drop-shadow-sm">
          {article.title}
        </h1>
        {teaser && (
          <p className="mt-5 max-w-2xl font-read text-lg text-[#f3ede0]/70 sm:text-xl">{teaser}</p>
        )}
        <div className="mt-6 flex items-center gap-3 font-sans text-xs uppercase tracking-[0.15em] text-[#f3ede0]/40">
          <span>{formatDate(article.publishedAt)}</span>
          <span className="font-semibold text-[var(--xl-red)] transition-transform group-hover:translate-x-1">
            Les saken →
          </span>
        </div>
      </div>
    </Link>
  );
}
