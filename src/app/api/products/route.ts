import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";
import { ensureSeeded } from "@/lib/ensure-seeded";

export async function GET() {
  await connectDB();
  await ensureSeeded();

  const products = await Product.find({}).sort({ createdAt: 1 }).lean();
  return NextResponse.json({ products });
}
