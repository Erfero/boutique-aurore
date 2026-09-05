"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import ProductVisual from "@/components/ProductVisual";
import StarRating from "@/components/StarRating";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useI18n } from "@/context/I18nContext";
import type { IProduct } from "@/lib/models/Product";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [related, setRelated] = useState<IProduct[]>([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [reviewForm, setReviewForm] = useState({ author: "", rating: 0, comment: "" });
  const [reviewState, setReviewState] = useState<"idle" | "sending" | "done">("idle");
  const [reviewError, setReviewError] = useState("");
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { t } = useI18n();

  useEffect(() => {
    setAdded(false);
    fetch(`/api/products/${params.slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("404");
        return r.json();
      })
      .then((data) => {
        setProduct(data.product);
        setSelectedSize(data.product.variants[0]?.size || "");
        setSelectedColor(data.product.variants[0]?.color || "");
        return fetch("/api/products").then((r) => r.json());
      })
      .then((data) => {
        if (data?.products) {
          setRelated(
            data.products.filter((p: IProduct) => p.slug !== params.slug).slice(0, 3)
          );
        }
      })
      .catch(() => setNotFound(true));
  }, [params.slug]);

  if (notFound) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="font-display text-2xl">{t("productNotFound")}</p>
      </div>
    );
  }

  if (!product) {
    return <div className="mx-auto max-w-6xl px-6 py-24 text-center text-ink-soft">{t("shopLoading")}</div>;
  }

  const colors = [...new Map(product.variants.map((v) => [v.color, v])).values()];
  const sizesForColor = product.variants.filter((v) => v.color === selectedColor);
  const currentVariant = product.variants.find((v) => v.size === selectedSize && v.color === selectedColor);
  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
      : 0;

  const handleAdd = () => {
    if (!currentVariant) return;
    addItem({
      slug: product.slug,
      name: product.name,
      size: selectedSize,
      color: selectedColor,
      colorHex: currentVariant.colorHex,
      price: product.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim() || !reviewForm.rating) return;
    setReviewState("sending");
    setReviewError("");
    try {
      const res = await fetch(`/api/products/${product.slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("reviewError"));
      setProduct(data.product);
      setReviewForm({ author: "", rating: 0, comment: "" });
      setReviewState("done");
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : t("reviewError"));
      setReviewState("idle");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <ProductVisual palette={product.palette} name={product.name} category={product.category} image={product.image} className="h-[480px] w-full" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl">{product.name}</h1>
          <p className="mt-1 text-ink-soft">{product.tagline}</p>

          {product.reviews.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={avgRating} />
              <span className="text-sm text-ink-soft">
                {avgRating.toFixed(1)} · {product.reviews.length} {t("reviews")}
              </span>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <span className="text-2xl font-semibold">{product.price} €</span>
            {product.compareAtPrice && (
              <span className="text-ink-soft line-through">{product.compareAtPrice} €</span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-8">
            <p className="mb-2 text-sm font-medium">{t("colorLabel")} — {selectedColor}</p>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.color}
                  onClick={() => {
                    setSelectedColor(c.color);
                    const firstSize = product.variants.find((v) => v.color === c.color);
                    if (firstSize) setSelectedSize(firstSize.size);
                  }}
                  className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${
                    selectedColor === c.color ? "border-accent-deep" : "border-transparent"
                  }`}
                  style={{ backgroundColor: c.colorHex }}
                  aria-label={c.color}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-medium">{t("sizeLabel")}</p>
            <div className="flex flex-wrap gap-2">
              {sizesForColor.map((v) => (
                <button
                  key={v.size}
                  disabled={v.stock === 0}
                  onClick={() => setSelectedSize(v.size)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    selectedSize === v.size
                      ? "border-accent-deep bg-accent-deep text-white"
                      : "border-line text-ink-soft hover:border-accent-deep hover:text-ink"
                  }`}
                >
                  {v.size}
                </button>
              ))}
            </div>
            {currentVariant && currentVariant.stock <= 4 && currentVariant.stock > 0 && (
              <p className="mt-2 text-xs text-accent-deep">
                {t("lowStock")} {currentVariant.stock} {t("lowStockSuffix")}
              </p>
            )}
          </div>

          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAdd}
              disabled={!currentVariant || currentVariant.stock === 0}
              className="flex-1 rounded-full bg-accent-deep py-3.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              {added ? t("added") : currentVariant?.stock === 0 ? t("outOfStock") : t("addToCart")}
            </button>
            <button
              onClick={() => toggle(product.slug)}
              aria-label={t("wishlistAdd")}
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-line hover:border-accent-deep"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill={has(product.slug) ? "var(--accent-deep)" : "none"} stroke="var(--accent-deep)" strokeWidth="1.8">
                <path d="M12 20.5S3.5 15.4 3.5 9.4A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 8.5 3.2c0 6-8.5 11.1-8.5 11.1Z" />
              </svg>
            </button>
          </div>

          {product.materials.length > 0 && (
            <div className="mt-8 border-t border-line pt-6">
              <p className="mb-2 text-sm font-medium">{t("materials")}</p>
              <ul className="text-sm text-ink-soft">
                {product.materials.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>

      <div className="mt-16 border-t border-line pt-10">
        <h2 className="font-display text-2xl">
          {t("customerReviews")}
          {product.reviews.length > 0 ? ` (${product.reviews.length})` : ""}
        </h2>

        {product.reviews.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {product.reviews.map((r, i) => (
              <div key={i} className="rounded-2xl border border-line p-5">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{r.author}</p>
                  <StarRating rating={r.rating} />
                </div>
                <p className="mt-2 text-sm text-ink-soft">{r.comment}</p>
                <p className="mt-2 text-xs text-ink-soft/70">{r.date}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-ink-soft">{t("noReviewsYet")}</p>
        )}

        <form onSubmit={handleReviewSubmit} className="mt-8 max-w-md rounded-2xl border border-line p-6">
          <h3 className="font-display text-lg">{t("writeReview")}</h3>
          <label className="mt-4 flex flex-col gap-1.5 text-sm">
            {t("reviewName")}
            <input
              required
              value={reviewForm.author}
              maxLength={60}
              onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
              className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
            />
          </label>
          <div className="mt-4 flex flex-col gap-1.5 text-sm">
            {t("reviewRatingLabel")}
            <StarRating
              rating={reviewForm.rating}
              size={22}
              interactive
              onChange={(value) => setReviewForm({ ...reviewForm, rating: value })}
            />
          </div>
          <label className="mt-4 flex flex-col gap-1.5 text-sm">
            {t("reviewCommentLabel")}
            <textarea
              required
              rows={3}
              value={reviewForm.comment}
              maxLength={600}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
            />
          </label>
          {reviewError && <p className="mt-2 text-sm text-red-600">{reviewError}</p>}
          <button
            type="submit"
            disabled={reviewState === "sending" || !reviewForm.rating}
            className="mt-4 rounded-full bg-accent-deep px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {reviewState === "sending" ? t("reviewSending") : t("reviewSubmit")}
          </button>
          {reviewState === "done" && <p className="mt-3 text-sm text-accent-deep">{t("reviewThanks")}</p>}
        </form>
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-2xl">{t("youMightLike")}</h2>
          <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
