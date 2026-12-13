import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArticleStatus } from "@prisma/client";
import { XlHero } from "@/components/xl/XlHero";
import { XlArticleCard } from "@/components/xl/XlArticleCard";
import { XlPollVote } from "@/components/xl/XlPollVote";
import { Reveal } from "@/components/xl/Reveal";

export const revalidate = 30;

// Vekslemønster for den asymmetriske magasin-rutenettet - hvor brede/høye
// hver av de resterende sakene (etter hero + rail) skal være.
const GRID_SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"];

export default async function XlForsidePage() {
  const [articles, openPoll] = await Promise.all([
    prisma.article.findMany({
      where: { status: ArticleStatus.PUBLISHED },
      orderBy: { publishedAt: "desc" },
      take: 17,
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
        <p className="font-display text-2xl text-white/40">Ingen saker publisert ennå.</p>
      </div>
    );
  }

  const [hero, ...rest] = articles;
  const rail = rest.slice(0, 6);
  const grid = rest.slice(6);

  return (
    <div className="relative z-10 pb-24">
      <XlHero article={hero} />

      {rail.length > 0 && (
        <section className="mx-auto max-w-[100rem] px-5 pt-16">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">Nyeste saker</h2>
          </Reveal>
          <div className="xl-rail mt-6 flex gap-5 overflow-x-auto pb-4">
            {rail.map((article, i) => (
              <div key={article.id} className="w-[78vw] shrink-0 sm:w-[340px]">
                <Reveal delay={i * 60}>
                  <XlArticleCard article={article} size="md" />
                </Reveal>
              </div>
            ))}
          </div>
        </section>
      )}

      {openPoll && openPoll.options.length > 0 && (
        <section className="mx-auto mt-20 max-w-4xl px-5">
          <Reveal>
            <div className="xl-noise-border rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--xl-pink)]">Avstemning</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{openPoll.question}</h2>
              <div className="mt-6">
                <XlPollVote pollId={openPoll.id} options={openPoll.options} />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {grid.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-20">
          <Reveal>
            <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">Flere saker</h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
            {grid.map((article, i) => (
              <div key={article.id} className={GRID_SPANS[i % GRID_SPANS.length]}>
                <Reveal delay={(i % 4) * 80}>
                  <XlArticleCard article={article} size={GRID_SPANS[i % GRID_SPANS.length].includes("4") ? "lg" : "sm"} />
                </Reveal>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <Reveal>
          <Link
            href="/send-inn"
            className="group flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-10 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">Har du et tips?</p>
              <p className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Send inn <span className="xl-gradient-text">en nyhet</span> til redaksjonen.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-white/20 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-white transition-colors group-hover:border-[var(--xl-lime)] group-hover:text-[var(--xl-lime)]">
              Tips oss →
            </span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
