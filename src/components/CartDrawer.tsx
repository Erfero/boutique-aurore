"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useI18n } from "@/context/I18nContext";
import ProductVisual from "./ProductVisual";

export default function CartDrawer() {
  const { items, isOpen, close, removeItem, updateQuantity, subtotal } = useCart();
  const { t } = useI18n();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-xl">{t("cartTitle")}</h2>
              <button onClick={close} aria-label={t("cartClose")} className="text-2xl leading-none text-ink-soft hover:text-ink">
                &times;
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="mt-10 text-center text-ink-soft">{t("cartEmpty")}</p>
              ) : (
                <div className="flex flex-col gap-5">
                  {items.map((item) => (
                    <div key={`${item.slug}-${item.size}-${item.color}`} className="flex gap-4">
                      <ProductVisual palette={[item.colorHex]} name="" image={item.image} compact className="h-20 w-20 shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-ink">{item.name}</p>
                        <p className="text-xs text-ink-soft">
                          {t("cartSizeLabel")} {item.size} · {item.color}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-line px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.slug, item.size, item.color, item.quantity - 1)}
                              className="h-5 w-5 text-ink-soft hover:text-ink"
                              aria-label={t("cartDecrease")}
                            >
                              −
                            </button>
                            <span className="w-4 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.slug, item.size, item.color, item.quantity + 1)}
                              className="h-5 w-5 text-ink-soft hover:text-ink"
                              aria-label={t("cartIncrease")}
                            >
                              +
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold">{item.price * item.quantity} €</span>
                            <button
                              onClick={() => removeItem(item.slug, item.size, item.color)}
                              className="text-xs text-ink-soft underline hover:text-accent-deep"
                            >
                              {t("cartRemove")}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="mb-4 flex items-center justify-between text-sm text-ink-soft">
                  <span>{t("cartSubtotal")}</span>
                  <span className="text-base font-semibold text-ink">{subtotal.toFixed(2)} €</span>
                </div>
                <Link
                  href="/commande"
                  onClick={close}
                  className="block w-full rounded-full bg-accent-deep py-3 text-center font-medium text-white transition-opacity hover:opacity-90"
                >
                  {t("cartCheckout")}
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}