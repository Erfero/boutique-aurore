import Product from "./models/Product";
import { seedProducts } from "./seed-data";

let seeded = false;

// Upsert-per-document rather than a single insertMany: two concurrent
// requests both seeing an empty collection would otherwise both attempt to
// insert the same slugs and one would fail on the unique index.
export async function ensureSeeded() {
  if (seeded) return;
  const count = await Product.countDocuments();
  if (count === 0) {
    await Promise.all(
      seedProducts.map((p) =>
        Product.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true }).catch((err) => {
          // Two concurrent cold requests can both see count === 0 and race to
          // upsert the same slug; the loser hits a duplicate-key error even
          // though the document now exists exactly as intended — safe to ignore.
          if (err?.code !== 11000) throw err;
        })
      )
    );
  }
  seeded = true;
}
