import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/apiAuth";
import { canApproveArticles } from "@/lib/permissions";
import { Category, ArticleStatus } from "@prisma/client";

const bodySchema = z.object({ imageUrl: z.string().url().optional().nullable() });

/**
 * Redaktør/admin: oppretter en tom kladd basert på en innsending (/send-inn).
 * Selve teksten må de lime inn selv i redigeringsvisningen etterpå - vi
 * parser ikke det opplastede Word-/PDF-dokumentet automatisk. Et valgt
 * bilde fra innsendingen settes som hovedbilde.
 */
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user || !canApproveArticles(user.role)) {
    return NextResponse.json({ error: "Ingen tilgang" }, { status: 403 });
  }

  const submission = await prisma.submission.findUnique({ where: { id: params.id } });
  if (!submission) return NextResponse.json({ error: "Fant ikke innsendingen" }, { status: 404 });

  const parsed = bodySchema.safeParse(await req.json().catch(() => ({})));
  const imageUrl = parsed.success ? parsed.data.imageUrl ?? null : null;
  if (imageUrl && !submission.imageUrls.includes(imageUrl)) {
    return NextResponse.json({ error: "Ugyldig bilde-URL" }, { status: 400 });
  }

  const author = await prisma.user.findUniqueOrThrow({ where: { id: user.id }, select: { name: true } });

  const article = await prisma.article.create({
    data: {
      title: "",
      body: "",
      imageUrl,
      category: Category.NEWS,
      status: ArticleStatus.DRAFT,
      authorId: user.id,
      contributors: {
        create: { userId: user.id, nameSnapshot: author.name, roleSnapshot: user.role! },
      },
    },
  });

  return NextResponse.json({ article }, { status: 201 });
}
