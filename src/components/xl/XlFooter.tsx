export function XlFooter() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t-4 border-[var(--xl-red)] py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-display text-[clamp(2.5rem,10vw,7rem)] font-black italic leading-[0.85] tracking-tight text-white/10">
          Stuanytt
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-sketch.jpg"
          alt="Håndtegnet utkast av Stuanytt-logoen"
          className="h-20 w-auto -rotate-2 border-4 border-white bg-white shadow-lg sm:h-24"
        />
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-white/40">
        <p>Haugenstua skole · Laget av elevredaksjonen</p>
        <p>Ikke rektor-godkjent, men nær ved</p>
      </div>
    </footer>
  );
}
