import Link from "next/link";
import Image from "next/image";
import { Article } from "@prisma/client";
import { CategoryTag } from "./CategoryTag";
import { formatDate } from "@/lib/utils";

type Props = {
  article: Pick<Article, "id" | "title" | "teaser" | "ingress" | "imageUrl" | "category" | "publishedAt">;
  size?: "sm" | "md" | "lg";
};

const TITLE_SIZE: Record<NonNullable<Props["size"]>, string> = {
  sm: "text-lg sm:text-xl",
  md: "text-2xl sm:text-3xl",
  lg: "text-3xl sm:text-4xl",
};

export function XlArticleCard({ article, size = "md" }: Props) {
  const teaser = article.teaser || article.ingress;
  return (
    <Link href={`/xl/sak/${article.id}`} className="group block h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/5">
        {article.imageUrl ? (
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 90vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center font-display text-4xl text-white/10">
            STUANYTT
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
        <div className="absolute left-4 top-4">
          <CategoryTag category={article.category} size="sm" />
        </div>
      </div>
      <h3
        className={`mt-4 font-display font-bold leading-[1.05] text-white transition-colors group-hover:text-[var(--xl-lime)] ${TITLE_SIZE[size]}`}
      >
        {article.title}
      </h3>
      {teaser && <p className="mt-2 line-clamp-2 text-sm text-white/50">{teaser}</p>}
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-white/30">
        {formatDate(article.publishedAt)}
      </p>
    </Link>
  );
}
