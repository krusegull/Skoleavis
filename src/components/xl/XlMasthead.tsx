/**
 * Forsidens "vignett" (masthead) - den store, trykte avis-logoen med
 * utgavelinje, slik ekte aviser åpner forsiden sin. Vises KUN på
 * forsiden (ikke i den slanke, sticky navigasjonen - se XlNav.tsx).
 *
 * Bruker den faktiske Stuanytt-logoen (public/logo.svg, samme fil som
 * resten av siden - kun lest, ikke endret) i stedet for en nytegnet
 * wordmark, så denne utgaven faktisk ser ut som Stuanytt og ikke en
 * generisk avismal.
 */
export function XlMasthead() {
  const today = new Date().toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-6xl px-5 pb-6 pt-10">
      <div className="flex items-end justify-between gap-4">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--xl-red)]">
          Haugenstua skole
        </p>
        <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#f3ede0]/40">{today}</p>
      </div>
      <div className="mt-2 flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="h-16 w-16 shrink-0 sm:h-24 sm:w-24" />
        <h1 className="font-display text-[clamp(2.6rem,9vw,6rem)] font-black italic leading-[0.85] tracking-tight text-[#f3ede0]">
          Stuanytt
        </h1>
      </div>
      <div className="xl-masthead-rule mt-4" />
      <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#f3ede0]/40">
        Skrevet av elever, for elever
      </p>
    </div>
  );
}
