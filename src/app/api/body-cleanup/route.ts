import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser } from "@/lib/apiAuth";
import { stripHtml } from "@/lib/sanitize";

const cleanupRequestSchema = z.object({
  body: z.string().min(1).max(20000),
});

/**
 * "Rydd opp med AI": serverside-kall til Claude som vasker språk og
 * strukturerer en innlimt tekst (f.eks. fra en elevinnsending) til ryddige
 * avsnitt - endrer ALDRI innholdet/fakta, kun språk og oppsett. Samme
 * mønster og modell som "Foreslå teaser": ett kall per klikk, kun for
 * innlogget redaksjon, ingen ny kostnadskilde.
 */
export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Ikke innlogget" }, { status: 401 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Opprydding med AI er ikke satt opp på denne installasjonen." },
      { status: 503 }
    );
  }

  const parsed = cleanupRequestSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const plainText = stripHtml(parsed.data.body).slice(0, 8000);

  const prompt = [
    "Du hjelper elevredaksjonen i en skoleavis med å vaske språket i en tekst en elev har",
    "skrevet, slik at den er klar til å publiseres. Rett skrivefeil og grammatikk, og del",
    "teksten inn i naturlige avsnitt. IKKE finn på nytt innhold, IKKE fjern eller endre fakta,",
    "IKKE endre meningen i det eleven har skrevet - behold stemmen og poengene deres.",
    "Svar KUN med den ferdige teksten formatert som HTML-avsnitt (<p>...</p> for hvert avsnitt),",
    "uten noe annet markup, uten forklaring og uten anførselstegn rundt hele svaret.",
    "",
    "Tekst fra eleven:",
    plainText,
  ].join("\n");

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-4-5-20251001",
        max_tokens: 4000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API-feil:", errText);
      return NextResponse.json({ error: "Kunne ikke rydde opp teksten akkurat nå." }, { status: 502 });
    }

    const data = await response.json();
    const cleaned = data?.content?.[0]?.text?.trim() ?? "";

    return NextResponse.json({ body: cleaned });
  } catch (err) {
    console.error("Feil ved kall til Anthropic:", err);
    return NextResponse.json({ error: "Kunne ikke rydde opp teksten akkurat nå." }, { status: 502 });
  }
}
