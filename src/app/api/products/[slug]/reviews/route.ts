import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const body = await req.json();
  const { author, rating, comment } = body as { author?: string; rating?: number; comment?: string };

  if (!author?.trim() || !comment?.trim()) {
    return NextResponse.json({ error: "Nom et commentaire requis." }, { status: 400 });
  }
  const numericRating = Number(rating);
  if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
    return NextResponse.json({ error: "Note invalide." }, { status: 400 });
  }

  await connectDB();

  const review = {
    author: author.trim().slice(0, 60),
    rating: numericRating,
    comment: comment.trim().slice(0, 600),
    date: new Date().toISOString().slice(0, 10),
  };

  const product = await Product.findOneAndUpdate(
    { slug },
    { $push: { reviews: { $each: [review], $position: 0 } } },
    { new: true }
  ).lean();

  if (!product) {
    return NextResponse.json({ error: "Produit introuvable" }, { status: 404 });
  }

  return NextResponse.json({ product }, { status: 201 });
}
