export function XlFooter() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t-4 border-[var(--xl-red)] py-16">
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-display text-[clamp(2.5rem,10vw,7rem)] font-black uppercase leading-[0.85] tracking-tight text-white/10">
          Stuanytt
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
          <p>Haugenstua skole · Laget av elevredaksjonen</p>
          <p>Ikke rektor-godkjent, men nær ved</p>
        </div>
      </div>
    </footer>
  );
}
