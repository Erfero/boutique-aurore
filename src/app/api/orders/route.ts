import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import type { IProduct } from "@/lib/models/Product";
import { promoCodes } from "@/lib/seed-data";

type IncomingItem = {
  slug: string;
  size: string;
  color: string;
  quantity: number;
};

export async function POST(req: Request) {
  const body = await req.json();
  const { items, promoCode, customer } = body as {
    items: IncomingItem[];
    promoCode?: string;
    customer: { name: string; email: string; address: string; city: string };
  };

  if (!items?.length) {
    return NextResponse.json({ error: "Le panier est vide." }, { status: 400 });
  }
  if (!customer?.name || !customer?.email || !customer?.address || !customer?.city) {
    return NextResponse.json({ error: "Coordonnées incomplètes." }, { status: 400 });
  }

  await connectDB();

  // Never trust the browser: names and prices are read from the database, and
  // every line is validated before writing anything, so a partial order is
  // never persisted when one item is invalid or runs out.
  const orderItems = [];
  const insufficient: string[] = [];
  for (const item of items) {
    if (!Number.isInteger(item?.quantity) || item.quantity < 1) {
      return NextResponse.json({ error: "Quantité invalide." }, { status: 400 });
    }
    const slug = String(item.slug);
    const product = await Product.findOne({ slug }).lean<IProduct>();
    const variant = product?.variants.find(
      (v) => v.size === item.size && v.color === item.color
    );
    if (!product || !variant) {
      return NextResponse.json({ error: "Article introuvable." }, { status: 400 });
    }
    if (variant.stock < item.quantity) {
      insufficient.push(product.name);
    }
    orderItems.push({
      slug: product.slug,
      name: product.name,
      size: variant.size,
      color: variant.color,
      price: product.price,
      quantity: item.quantity,
    });
  }
  if (insufficient.length > 0) {
    return NextResponse.json(
      { error: `Stock insuffisant pour : ${insufficient.join(", ")}` },
      { status: 409 }
    );
  }

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const normalizedCode = (promoCode || "").trim().toUpperCase();
  const discountPercent = promoCodes[normalizedCode] || 0;
  const total = Math.round(subtotal * (1 - discountPercent / 100) * 100) / 100;

  for (const item of orderItems) {
    await Product.updateOne(
      {
        slug: item.slug,
        variants: { $elemMatch: { size: item.size, color: item.color } },
      },
      { $inc: { "variants.$.stock": -item.quantity } }
    );
  }

  const order = await Order.create({
    items: orderItems,
    promoCode: discountPercent ? normalizedCode : undefined,
    discountPercent,
    subtotal,
    total,
    customer,
  });

  return NextResponse.json({ order }, { status: 201 });
}
