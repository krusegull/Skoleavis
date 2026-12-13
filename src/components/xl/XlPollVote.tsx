"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Option = { id: string; label: string };

export function XlPollVote({ pollId, options }: { pollId: string; options: Option[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);

  async function vote(optionId: string) {
    setBusyId(optionId);
    setError(null);
    const res = await fetch(`/api/polls/${pollId}/vote`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ optionId }),
    });
    setBusyId(null);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Kunne ikke registrere stemmen din.");
      return;
    }
    setVoted(true);
    router.refresh();
  }

  if (voted) {
    return <p className="font-mono text-sm uppercase tracking-[0.1em] text-[var(--xl-lime)]">Takk for stemmen din!</p>;
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => vote(option.id)}
            disabled={busyId !== null}
            className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[var(--xl-lime)] hover:text-[var(--xl-lime)] disabled:opacity-50"
          >
            {busyId === option.id ? "Stemmer…" : option.label}
          </button>
        ))}
      </div>
      {error && <p className="mt-3 text-sm text-[var(--xl-pink)]">{error}</p>}
    </div>
  );
}
