"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { useI18n } from "@/context/I18nContext";
import type { IProduct } from "@/lib/models/Product";

const CATEGORIES = ["Tout", "Vêtements", "Accessoires", "Chaussures"];

export default function BoutiquePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-6 py-14 text-ink-soft">...</div>}>
      <BoutiqueContent />
    </Suspense>
  );
}

function BoutiqueContent() {
  const { t, tCategory } = useI18n();
  const SORTS = [
    { value: "recent", label: t("sortRecent") },
    { value: "price-asc", label: t("sortPriceAsc") },
    { value: "price-desc", label: t("sortPriceDesc") },
    { value: "rating", label: t("sortRating") },
  ];
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = searchParams.get("category") || "Tout";

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  const setCategory = (cat: string) => {
    if (cat === "Tout") router.push("/boutique");
    else router.push(`/boutique?category=${encodeURIComponent(cat)}`);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "Tout") list = list.filter((p) => p.category === activeCategory);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q));
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") {
      const avg = (p: IProduct) =>
        p.reviews.length ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length : 0;
      list.sort((a, b) => avg(b) - avg(a));
    }
    return list;
  }, [products, activeCategory, query, sort]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl">{t("shopTitle")}</h1>
      <p className="mt-2 text-ink-soft">
        {filtered.length} {filtered.length > 1 ? t("piecesAvailableMany") : t("piecesAvailableOne")}
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                activeCategory === cat
                  ? "border-accent-deep bg-accent-deep text-white"
                  : "border-line text-ink-soft hover:border-accent-deep hover:text-ink"
              }`}
            >
              {tCategory(cat)}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("shopSearchPlaceholder")}
            className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-1.5 text-sm outline-none focus:border-accent-deep"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm outline-none focus:border-accent-deep"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p className="mt-16 text-center text-ink-soft">{t("shopLoadingCatalog")}</p>
      ) : filtered.length === 0 ? (
        <p className="mt-16 text-center text-ink-soft">{t("shopNoMatch")}</p>
      ) : (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
