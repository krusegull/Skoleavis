/**
 * Forsidens "vignett" (masthead) - den store, trykte avis-logoen med
 * utgavelinje, slik ekte aviser åpner forsiden sin. Vises KUN på
 * forsiden (ikke i den slanke, sticky navigasjonen - se XlNav.tsx).
 *
 * Bruker den faktiske Stuanytt-logoen (public/logo.svg, samme fil som
 * resten av siden - kun lest, ikke endret) i stedet for en nytegnet
 * wordmark, og et ekte bilde av Haugenstua skole som bakgrunn - i stedet
 * for en oppfunnet, generisk stemning. Se HÅNDBOK.md for begrunnelse
 * (unngå "AI-generert mal"-inntrykket, forankre i det faktiske stedet).
 *
 * Bruker vanlige <img>-tagger, ikke next/image, for begge bildene - samme
 * grunn som logo.svg/logo-sketch.jpg andre steder i appen: next/image sin
 * interne bilde-optimaliserings-forespørsel til lokale /public-filer
 * sender ikke med innloggings-cookien, så den blokkeres av den
 * side-omfattende innloggingslåsen selv for innloggede brukere. Vanlig
 * <img> hentes av nettleseren selv (som har cookien), og unngår dermed
 * problemet helt.
 */
export function XlMasthead() {
  const today = new Date().toLocaleDateString("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/xl/haugenstua-skole.jpg" alt="Haugenstua skole" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#0d0d0e]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e]/55 to-[#0d0d0e]/30" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-6 pt-10">
        <div className="flex items-end justify-between gap-4">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--xl-red)]">
            Haugenstua skole
          </p>
          <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#f3ede0]/60">{today}</p>
        </div>
        <div className="mt-2 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="h-16 w-16 shrink-0 sm:h-24 sm:w-24" />
          <h1 className="font-display text-[clamp(2.6rem,9vw,6rem)] font-black italic leading-[0.85] tracking-tight text-[#f3ede0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
            Stuanytt
          </h1>
        </div>
        <div className="xl-masthead-rule mt-4" />
        <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#f3ede0]/60">
          Skrevet av elever, for elever
        </p>
      </div>
    </div>
  );
}
