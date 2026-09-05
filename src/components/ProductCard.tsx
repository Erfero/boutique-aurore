"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProductVisual from "./ProductVisual";
import StarRating from "./StarRating";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";
import type { IProduct } from "@/lib/models/Product";

export default function ProductCard({ product, index = 0 }: { product: IProduct; index?: number }) {
  const { has, toggle } = useWishlist();
  const { t } = useI18n();
  const wished = has(product.slug);
  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group"
    >
      <Link href={`/produit/${product.slug}`} className="block">
        <div className="relative">
          <ProductVisual
            palette={product.palette}
            name={product.name}
            category={product.category}
            image={product.image}
            className="h-72 w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggle(product.slug);
            }}
            aria-label={t("wishlistAdd")}
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 backdrop-blur transition-transform hover:scale-110"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? "var(--accent-deep)" : "none"} stroke="var(--accent-deep)" strokeWidth="1.8">
              <path d="M12 20.5S3.5 15.4 3.5 9.4A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 8.5 3.2c0 6-8.5 11.1-8.5 11.1Z" />
            </svg>
          </button>
          {product.compareAtPrice && (
            <span className="absolute top-12 left-4 z-10 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-semibold text-accent-deep">
              {t("promoBadge")}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg text-ink">{product.name}</h3>
            <p className="text-sm text-ink-soft">{product.tagline}</p>
            {product.reviews.length > 0 && (
              <div className="mt-1.5 flex items-center gap-1.5">
                <StarRating rating={avgRating} />
                <span className="text-xs text-ink-soft">({product.reviews.length})</span>
              </div>
            )}
          </div>
          <div className="text-right shrink-0">
            <p className="font-semibold text-ink">{product.price} €</p>
            {product.compareAtPrice && (
              <p className="text-xs text-ink-soft line-through">{product.compareAtPrice} €</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}