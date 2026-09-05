import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";
import { ensureSeeded } from "@/lib/ensure-seeded";
import type { IProduct } from "@/lib/models/Product";
import HomeHero from "@/components/HomeHero";
import HomeSections from "@/components/HomeSections";

export const dynamic = "force-dynamic";

async function getFeatured(): Promise<IProduct[]> {
  await connectDB();
  await ensureSeeded();
  const featured = await Product.find({ featured: true }).limit(6).lean();
  return JSON.parse(JSON.stringify(featured));
}

export default async function Home() {
  const featured = await getFeatured();

  return (
    <>
      <HomeHero />
      <HomeSections featured={featured} />
    </>
  );
}
