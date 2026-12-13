import Link from "next/link";
import Image from "next/image";
import { Article } from "@prisma/client";
import { CategoryTag } from "./CategoryTag";
import { formatDate } from "@/lib/utils";

type Props = {
  article: Pick<Article, "id" | "title" | "teaser" | "ingress" | "imageUrl" | "category" | "publishedAt">;
  size?: "sm" | "md" | "lg";
  hasVideo?: boolean;
};

const TITLE_SIZE: Record<NonNullable<Props["size"]>, string> = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function XlArticleCard({ article, size = "md", hasVideo = false }: Props) {
  const teaser = article.teaser || article.ingress;
  const isNew = article.publishedAt ? Date.now() - new Date(article.publishedAt).getTime() < DAY_MS : false;

  return (
    <Link href={`/xl/sak/${article.id}`} className="group block h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10 bg-white/5">
        {article.imageUrl ? (
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 90vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-3xl font-black uppercase text-white/10">
            Stuanytt
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <CategoryTag category={article.category} size="sm" />
          {isNew && (
            <span className="xl-stamp px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.1em]">Ny</span>
          )}
        </div>
        {hasVideo && (
          <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        )}
      </div>
      <h3
        className={`mt-4 font-display font-bold leading-[1.08] tracking-tight text-[#f3ede0] transition-colors group-hover:text-[var(--xl-red)] ${TITLE_SIZE[size]}`}
      >
        {article.title}
      </h3>
      {teaser && <p className="mt-2 line-clamp-2 text-sm text-[#f3ede0]/50">{teaser}</p>}
      <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.15em] text-[#f3ede0]/30">
        {formatDate(article.publishedAt)}
      </p>
    </Link>
  );
}
