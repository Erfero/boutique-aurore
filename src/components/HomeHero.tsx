"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useI18n } from "@/context/I18nContext";

export default function HomeHero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(201,161,90,0.28), transparent 45%), radial-gradient(circle at 85% 0%, rgba(231,201,184,0.5), transparent 40%)",
        }}
      />
      <div className="mx-auto flex max-w-6xl flex-col items-start px-6 py-24 sm:py-32">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.25em] text-accent-deep"
        >
          {t("heroKicker")}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 max-w-2xl font-display text-5xl leading-[1.08] sm:text-6xl"
        >
          {t("heroTitle")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-lg text-ink-soft"
        >
          {t("heroLead")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex gap-4"
        >
          <Link
            href="/boutique"
            className="rounded-full bg-accent-deep px-7 py-3 text-white transition-opacity hover:opacity-90"
          >
            {t("heroCtaShop")}
          </Link>
          <Link
            href="/boutique?category=Vêtements"
            className="rounded-full border border-line px-7 py-3 text-ink transition-colors hover:border-accent-deep"
          >
            {t("heroCtaNew")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}