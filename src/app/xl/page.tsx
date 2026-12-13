import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArticleStatus, Category } from "@prisma/client";
import { CATEGORY_ORDER } from "@/lib/constants";
import { XlMasthead } from "@/components/xl/XlMasthead";
import { XlHero } from "@/components/xl/XlHero";
import { XlSection } from "@/components/xl/XlSection";
import { XlJumpNav } from "@/components/xl/XlJumpNav";
import { XlPollVote } from "@/components/xl/XlPollVote";
import { Reveal } from "@/components/xl/Reveal";

export const revalidate = 30;

export default async function XlForsidePage() {
  const [articles, openPoll] = await Promise.all([
    prisma.article.findMany({
      where: { status: ArticleStatus.PUBLISHED },
      orderBy: { publishedAt: "desc" },
      take: 60,
      include: { _count: { select: { videos: true } } },
    }),
    prisma.poll.findFirst({
      where: { isOpen: true },
      orderBy: { createdAt: "desc" },
      include: { options: { orderBy: { sortOrder: "asc" } } },
    }),
  ]);

  if (articles.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <p className="font-display text-2xl italic text-[#f3ede0]/40">Ingen saker publisert ennå.</p>
      </div>
    );
  }

  const [hero, ...rest] = articles;

  // Grupperer sakene i logiske, tydelig merkede kategori-seksjoner (i stedet
  // for én lang, blandet strøm) - en seksjon vises kun dersom kategorien
  // faktisk har publiserte saker, slik at forsiden alltid stemmer med det
  // redaksjonen faktisk har lagt inn, uten at noen må kode noe nytt.
  const byCategory = new Map<Category, typeof rest>();
  for (const article of rest) {
    const list = byCategory.get(article.category) ?? [];
    list.push(article);
    byCategory.set(article.category, list);
  }
  const sectionCategories = CATEGORY_ORDER.filter((c) => (byCategory.get(c)?.length ?? 0) > 0);

  return (
    <div className="relative z-10 pb-24">
      <XlMasthead />
      <XlHero article={hero} />

      <div className="mx-auto max-w-6xl px-5 pt-6">
        <XlJumpNav categories={sectionCategories} />
      </div>

      {sectionCategories.slice(0, 2).map((category) => (
        <XlSection key={category} category={category} articles={byCategory.get(category) ?? []} />
      ))}

      {openPoll && openPoll.options.length > 0 && (
        <section className="mx-auto mt-20 max-w-4xl px-5">
          <Reveal>
            <div className="border-t-4 border-[var(--xl-red)] bg-white/[0.03] p-8 sm:p-12">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[var(--xl-red)]">Avstemning</p>
              <h2 className="mt-3 font-display text-2xl font-black text-[#f3ede0] sm:text-3xl">
                {openPoll.question}
              </h2>
              <div className="mt-6">
                <XlPollVote pollId={openPoll.id} options={openPoll.options} />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {sectionCategories.slice(2).map((category) => (
        <XlSection key={category} category={category} articles={byCategory.get(category) ?? []} />
      ))}

      {byCategory.get(Category.CROSSWORD) && (
        <section className="mx-auto mt-20 max-w-6xl px-5">
          <Reveal>
            <Link
              href="/kryssord"
              className="group flex flex-col items-start justify-between gap-6 border border-white/15 bg-white/[0.03] p-10 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#f3ede0]/40">Test kunnskapen din</p>
                <p className="mt-3 font-display text-2xl font-black text-[#f3ede0] sm:text-3xl">
                  Løs <span className="xl-gradient-text">ukens kryssord</span>
                </p>
              </div>
              <span className="shrink-0 border border-white/25 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#f3ede0] transition-colors group-hover:border-[var(--xl-red)] group-hover:text-[var(--xl-red)]">
                Start →
              </span>
            </Link>
          </Reveal>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-6xl px-5">
        <Reveal>
          <Link
            href="/send-inn"
            className="group flex flex-col items-start justify-between gap-6 border border-white/15 bg-white/[0.03] p-10 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-[#f3ede0]/40">Har du et tips?</p>
              <p className="mt-3 font-display text-2xl font-black text-[#f3ede0] sm:text-3xl">
                Send inn <span className="xl-gradient-text">en nyhet</span> til redaksjonen.
              </p>
            </div>
            <span className="shrink-0 border border-white/25 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#f3ede0] transition-colors group-hover:border-[var(--xl-red)] group-hover:text-[var(--xl-red)]">
              Tips oss →
            </span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
