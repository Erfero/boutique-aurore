"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useTheme } from "@/context/ThemeContext";
import { useI18n } from "@/context/I18nContext";

export default function Header() {
  const { count, open } = useCart();
  const { slugs } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { t, lang, toggleLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/boutique", label: t("navAll") },
    { href: "/boutique?category=Vêtements", label: t("navClothing") },
    { href: "/boutique?category=Accessoires", label: t("navAccessories") },
    { href: "/boutique?category=Chaussures", label: t("navShoes") },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl tracking-wide text-ink">
          Aurore
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/suivi"
            className="hidden text-xs text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-ink sm:inline"
          >
            {t("trackOrderNav")}
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-xs text-ink-soft hover:text-ink"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="lang"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-[11px] font-medium text-ink-soft hover:text-ink"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <Link href="/favoris" aria-label={t("ariaFavorites")} className="relative text-ink-soft hover:text-ink">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 20.5S3.5 15.4 3.5 9.4A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 8.5 3.2c0 6-8.5 11.1-8.5 11.1Z" />
            </svg>
            {slugs.length > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent-deep text-[10px] text-white">
                {slugs.length}
              </span>
            )}
          </Link>
          <button onClick={open} aria-label={t("ariaCart")} className="relative text-ink-soft hover:text-ink">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent-deep text-[10px] text-white">
                {count}
              </span>
            )}
          </button>
          <button
            className="md:hidden text-ink-soft"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t("ariaMenu")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-6 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-sm text-ink-soft hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}