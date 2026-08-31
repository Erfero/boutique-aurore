"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";
import ProductCard from "@/components/ProductCard";
import type { IProduct } from "@/lib/models/Product";

export default function FavorisPage() {
  const { slugs } = useWishlist();
  const { t } = useI18n();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  const favorites = products.filter((p) => slugs.includes(p.slug));

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-4xl">{t("favoritesTitle")}</h1>

      {loading ? (
        <p className="mt-10 text-ink-soft">{t("shopLoading")}</p>
      ) : favorites.length === 0 ? (
        <div className="mt-10">
          <p className="text-ink-soft">{t("noFavorites")}</p>
          <Link href="/boutique" className="mt-4 inline-block underline text-accent-deep">
            {t("discoverShop")}
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
