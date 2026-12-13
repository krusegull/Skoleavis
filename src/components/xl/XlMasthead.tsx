/**
 * Forsidens "vignett" (masthead) - den store, trykte avis-logoen med
 * utgavelinje, slik ekte aviser åpner forsiden sin. Vises KUN på
 * forsiden (ikke i den slanke, sticky navigasjonen - se XlNav.tsx).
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
      <h1 className="mt-2 font-display text-[clamp(3rem,10vw,6.5rem)] font-black uppercase leading-[0.85] tracking-tight text-[#f3ede0]">
        Stuanytt
      </h1>
      <div className="xl-masthead-rule mt-4" />
      <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#f3ede0]/40">
        Skrevet av elever, for elever - Norges råeste skoleavis
      </p>
    </div>
  );
}
