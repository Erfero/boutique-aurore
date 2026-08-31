"use client";

import Link from "next/link";
import ProductCard from "./ProductCard";
import RevealSection from "./RevealSection";
import { useI18n } from "@/context/I18nContext";
import type { IProduct } from "@/lib/models/Product";

const categories = [
  { name: "Vêtements", palette: ["#c9a15a", "#241f1a"] },
  { name: "Accessoires", palette: ["#a9714a", "#e7c9b8"] },
  { name: "Chaussures", palette: ["#7a4b32", "#c9a15a"] },
];

export default function HomeSections({ featured }: { featured: IProduct[] }) {
  const { t, tCategory } = useI18n();

  return (
    <>
      <RevealSection className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">{t("homeSelection")}</p>
            <h2 className="font-display text-3xl">{t("homeFeatured")}</h2>
          </div>
          <Link href="/boutique" className="text-sm underline text-ink-soft hover:text-ink">
            {t("homeSeeAll")}
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </RevealSection>

      <RevealSection className="bg-surface-alt/60 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 font-display text-3xl">{t("homeByCategory")}</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {categories.map((c) => (
              <Link
                key={c.name}
                href={`/boutique?category=${encodeURIComponent(c.name)}`}
                className="group relative h-56 overflow-hidden rounded-2xl block"
                style={{ backgroundImage: `linear-gradient(135deg, ${c.palette.join(", ")})` }}
              >
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25" />
                <span className="absolute bottom-5 left-5 font-display text-2xl text-white">{tCategory(c.name)}</span>
              </Link>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">{t("homePromoKicker")}</p>
        <h2 className="mt-2 font-display text-3xl">{t("homePromoTitle")}</h2>
        <p className="mt-3 text-ink-soft">
          {t("homePromoTextPrefix")}{" "}
          <span className="rounded-full bg-surface-alt px-3 py-1 font-medium text-accent-deep">BIENVENUE10</span>{" "}
          {t("homePromoTextSuffix")}
        </p>
        <Link
          href="/boutique"
          className="mt-6 inline-block rounded-full bg-accent-deep px-7 py-3 text-white transition-opacity hover:opacity-90"
        >
          {t("homePromoCta")}
        </Link>
      </RevealSection>
    </>
  );
}