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
        <div className="absolute inset-0 bg-gradient-to-br from-[#161620] via-[#07070a] to-[#07070a]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/70 via-transparent to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-14">
        <CategoryTag category={article.category} size="md" />
        <h1 className="mt-5 font-display text-[clamp(2.4rem,7vw,5.5rem)] font-bold leading-[0.95] text-white drop-shadow-sm">
          {article.title}
        </h1>
        {teaser && (
          <p className="mt-5 max-w-2xl text-lg text-white/70 sm:text-xl">{teaser}</p>
        )}
        <div className="mt-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-white/40">
          <span>{formatDate(article.publishedAt)}</span>
          <span className="text-[var(--xl-lime)] transition-transform group-hover:translate-x-1">Les saken →</span>
        </div>
      </div>
    </Link>
  );
}
