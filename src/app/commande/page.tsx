"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import ProductVisual from "@/components/ProductVisual";

export default function CommandePage() {
  const { items, subtotal, clear } = useCart();
  const { t } = useI18n();
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<{ code: string; discountPercent: number } | null>(null);
  const [promoError, setPromoError] = useState("");
  const [checkingPromo, setCheckingPromo] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "" });
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const discount = promo ? (subtotal * promo.discountPercent) / 100 : 0;
  const total = Math.round((subtotal - discount) * 100) / 100;

  const applyPromo = async () => {
    if (!promoInput.trim()) return;
    setCheckingPromo(true);
    setPromoError("");
    try {
      const res = await fetch("/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: promoInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setPromoError(data.error || t("invalidCode"));
        setPromo(null);
      } else {
        setPromo({ code: data.code, discountPercent: data.discountPercent });
      }
    } catch {
      setPromoError(t("promoCheckError"));
    } finally {
      setCheckingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          promoCode: promo?.code,
          customer: form,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("orderError"));
      setOrderId(data.order._id);
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("orderError"));
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent-deep text-2xl text-white">
          ✓
        </div>
        <h1 className="font-display text-3xl">{t("orderConfirmedTitle")}</h1>
        <p className="mt-3 text-ink-soft">
          {t("orderConfirmedText")} {t("orderConfirmedText2")}
        </p>
        <p className="mt-4 select-all rounded-lg border border-line bg-surface-alt px-4 py-2.5 font-mono text-sm text-ink">
          {orderId}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/boutique"
            className="inline-block rounded-full bg-accent-deep px-7 py-3 text-white transition-opacity hover:opacity-90"
          >
            {t("continueShopping")}
          </Link>
          <Link href="/suivi" className="inline-block underline text-accent-deep">
            {t("trackOrderNav")}
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <p className="font-display text-2xl">{t("cartEmptyPage")}</p>
        <Link href="/boutique" className="mt-4 inline-block underline text-accent-deep">
          {t("discoverShop")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <h1 className="font-display text-4xl">{t("checkoutTitle")}</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <h2 className="font-display text-xl">{t("shippingInfo")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm">
              {t("fullName")}
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              {t("email")}
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5 text-sm">
            {t("address")}
            <input
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            {t("city")}
            <input
              required
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 rounded-full bg-accent-deep py-3.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? t("validating") : `${t("payButton")} ${total.toFixed(2)} ${t("payButtonSuffix")}`}
          </button>
        </form>

        <div className="h-fit rounded-2xl border border-line p-6">
          <h2 className="font-display text-xl">{t("summary")}</h2>
          <div className="mt-5 flex flex-col gap-4">
            {items.map((item) => (
              <div key={`${item.slug}-${item.size}-${item.color}`} className="flex gap-3">
                <ProductVisual palette={[item.colorHex]} name="" image={item.image} compact className="h-14 w-14 shrink-0" />
                <div className="flex-1 text-sm">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-ink-soft">
                    {item.size} · {item.color} · x{item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium">{(item.price * item.quantity).toFixed(2)} €</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex gap-2">
            <input
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={t("promoPlaceholder")}
              className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent-deep"
            />
            <button
              type="button"
              onClick={applyPromo}
              disabled={checkingPromo}
              className="rounded-lg border border-line px-4 text-sm hover:border-accent-deep"
            >
              {t("apply")}
            </button>
          </div>
          {promoError && <p className="mt-1.5 text-xs text-red-600">{promoError}</p>}
          {promo && (
            <p className="mt-1.5 text-xs text-accent-deep">
              {promo.code} {t("promoApplied")} (-{promo.discountPercent}%)
            </p>
          )}

          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>{t("cartSubtotal")}</span>
              <span>{subtotal.toFixed(2)} €</span>
            </div>
            {promo && (
              <div className="flex justify-between text-accent-deep">
                <span>{t("discount")} ({promo.discountPercent}%)</span>
                <span>-{discount.toFixed(2)} €</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-ink">
              <span>{t("total")}</span>
              <span>{total.toFixed(2)} €</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
