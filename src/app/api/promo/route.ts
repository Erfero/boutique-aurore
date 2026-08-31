import { NextResponse } from "next/server";
import { promoCodes } from "@/lib/seed-data";

export async function POST(req: Request) {
  const { code } = await req.json();
  const normalized = (code || "").trim().toUpperCase();
  const discountPercent = promoCodes[normalized];

  if (!discountPercent) {
    return NextResponse.json({ valid: false, error: "Code promo invalide." }, { status: 404 });
  }

  return NextResponse.json({ valid: true, code: normalized, discountPercent });
}