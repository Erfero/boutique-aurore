"use client";

import { useState } from "react";
import { useI18n } from "@/context/I18nContext";

type OrderItem = {
  slug: string;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  promoCode?: string;
  discountPercent: number;
  subtotal: number;
  total: number;
  customer: { name: string; email: string; address: string; city: string };
  createdAt: string;
};

export default function SuiviPage() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState({ orderId: "", email: "" });
  const [order, setOrder] = useState<Order | null>(null);
  const [state, setState] = useState<"idle" | "searching">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("searching");
    setError("");
    setOrder(null);
    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: form.orderId.trim(), email: form.email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("trackOrderNotFound"));
      setOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("trackOrderNotFound"));
    } finally {
      setState("idle");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-14">
      <h1 className="font-display text-4xl">{t("trackOrderTitle")}</h1>
      <p className="mt-2 text-ink-soft">{t("trackOrderLead")}</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 rounded-2xl border border-line p-6">
        <label className="flex flex-col gap-1.5 text-sm">
          {t("trackOrderIdLabel")}
          <input
            required
            value={form.orderId}
            onChange={(e) => setForm({ ...form, orderId: e.target.value })}
            className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          {t("trackOrderEmailLabel")}
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-lg border border-line bg-surface px-4 py-2.5 outline-none focus:border-accent-deep"
          />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={state === "searching"}
          className="rounded-full bg-accent-deep py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {state === "searching" ? t("trackOrderSearching") : t("trackOrderSubmit")}
        </button>
      </form>

      {order && (
        <div className="mt-8 rounded-2xl border border-line p-6">
          <p className="text-xs uppercase tracking-[0.15em] text-accent-deep">
            {t("trackOrderDate")} {new Date(order.createdAt).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US")}
          </p>
          <h2 className="mt-2 font-display text-xl">{t("trackOrderItems")}</h2>
          <div className="mt-4 flex flex-col gap-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>
                  {item.name} · {item.size} · {item.color} · x{item.quantity}
                </span>
                <span className="font-medium">{(item.price * item.quantity).toFixed(2)} €</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>{t("cartSubtotal")}</span>
              <span>{order.subtotal.toFixed(2)} €</span>
            </div>
            {order.discountPercent > 0 && (
              <div className="flex justify-between text-accent-deep">
                <span>
                  {t("discount")} ({order.promoCode})
                </span>
                <span>-{(order.subtotal - order.total).toFixed(2)} €</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold text-ink">
              <span>{t("total")}</span>
              <span>{order.total.toFixed(2)} €</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
