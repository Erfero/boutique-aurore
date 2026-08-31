import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";
import { promoCodes } from "@/lib/seed-data";

type IncomingItem = {
  slug: string;
  name: string;
  size: string;
  color: string;
  price: number;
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

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const normalizedCode = (promoCode || "").trim().toUpperCase();
  const discountPercent = promoCodes[normalizedCode] || 0;
  const total = Math.round(subtotal * (1 - discountPercent / 100) * 100) / 100;

  await connectDB();
  const order = await Order.create({
    items,
    promoCode: discountPercent ? normalizedCode : undefined,
    discountPercent,
    subtotal,
    total,
    customer,
  });

  return NextResponse.json({ order }, { status: 201 });
}