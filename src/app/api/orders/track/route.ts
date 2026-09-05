import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";

export async function POST(req: Request) {
  const { orderId, email } = (await req.json()) as { orderId?: string; email?: string };
  if (!orderId || !email) {
    return NextResponse.json({ error: "Numéro de commande et email requis." }, { status: 400 });
  }

  try {
    await connectDB();
    const order = await Order.findById(orderId.trim()).lean();
    if (!order || order.customer.email.toLowerCase() !== email.trim().toLowerCase()) {
      return NextResponse.json({ error: "Aucune commande trouvée avec ces informations." }, { status: 404 });
    }
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json({ error: "Aucune commande trouvée avec ces informations." }, { status: 404 });
  }
}
