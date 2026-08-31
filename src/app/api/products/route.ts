import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";
import { seedProducts } from "@/lib/seed-data";

export async function GET() {
  await connectDB();

  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(seedProducts);
  }

  const products = await Product.find({}).sort({ createdAt: 1 }).lean();
  return NextResponse.json({ products });
}