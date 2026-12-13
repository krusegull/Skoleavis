"use client";

import { useRef, useState } from "react";

/**
 * Ambient hero-video: spiller automatisk, lydløst, i loop (slik store
 * redaksjonelle nettsteder ofte bruker video i toppen av en sak) - med en
 * tydelig knapp for å skru på lyd og se den som en vanlig video med
 * kontroller. Ingen ekstra kostnad - gjenbruker samme Cloudinary-URL som
 * resten av siden.
 */
export function XlHeroVideo({ src, poster, defaultMuted }: { src: string; poster?: string; defaultMuted: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [withSound, setWithSound] = useState(false);

  function enableSound() {
    const el = ref.current;
    if (!el) return;
    el.muted = false;
    el.controls = true;
    setWithSound(true);
  }

  return (
    <div className="relative h-full w-full">
      <video
        ref={ref}
        src={src}
        poster={poster}
        autoPlay
        loop={!withSound}
        muted
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />
      {!withSound && !defaultMuted && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            enableSound();
          }}
          className="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full border border-white/30 bg-black/50 px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-colors hover:border-white"
        >
          🔊 Skru på lyd
        </button>
      )}
    </div>
  );
}
