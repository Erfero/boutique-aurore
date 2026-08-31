"use client";

import { useI18n } from "@/context/I18nContext";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-line bg-surface-alt/60">
      <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl">Aurore</p>
          <p className="mt-2 text-sm text-ink-soft leading-relaxed">{t("footerTagline")}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">{t("footerBoutique")}</p>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li>{t("navClothing")}</li>
            <li>{t("navAccessories")}</li>
            <li>{t("navShoes")}</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">{t("footerProject")}</p>
          <p className="mt-3 text-sm text-ink-soft leading-relaxed">{t("footerProjectDesc")}</p>
        </div>
      </div>
      <div className="border-t border-line px-6 py-4 text-center text-xs text-ink-soft">
        © {new Date().getFullYear()} {t("footerCopyright")}
      </div>
    </footer>
  );
}