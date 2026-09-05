"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "fr" | "en";

const DICT: Record<Lang, Record<string, string>> = {
  fr: {
    navAll: "Tout",
    navClothing: "Vêtements",
    navAccessories: "Accessoires",
    navShoes: "Chaussures",
    ariaFavorites: "Favoris",
    ariaCart: "Panier",
    ariaMenu: "Menu",

    footerTagline: "Pièces intemporelles, matières nobles. Une boutique pensée pour durer, pas pour suivre les tendances.",
    footerBoutique: "Boutique",
    footerProject: "Projet",
    footerProjectDesc:
      "Démonstration personnelle construite par Erféro Keoula — catalogue, panier, codes promo et tunnel de commande complets, sans paiement réel.",
    footerCopyright: "Aurore — Projet personnel Code4Life",

    heroKicker: "Collection permanente",
    heroTitle: "Des pièces qui durent, une élégance qui ne se démode pas.",
    heroLead:
      "Vêtements, accessoires et chaussures en matières nobles, sélectionnés pour leur qualité de fabrication et leur intemporalité — pas pour suivre une tendance qui passera dans six mois.",
    heroCtaShop: "Explorer la boutique",
    heroCtaNew: "Nouveautés",

    cartTitle: "Votre panier",
    cartClose: "Fermer",
    cartEmpty: "Votre panier est vide pour le moment.",
    cartSizeLabel: "Taille",
    cartDecrease: "Diminuer la quantité",
    cartIncrease: "Augmenter la quantité",
    cartRemove: "Retirer",
    cartSubtotal: "Sous-total",
    cartCheckout: "Passer commande",

    wishlistAdd: "Ajouter aux favoris",
    promoBadge: "Promo",

    homeSelection: "Sélection",
    homeFeatured: "Nos incontournables",
    homeSeeAll: "Voir tout le catalogue →",
    homeByCategory: "Par catégorie",
    homePromoKicker: "Code promo",
    homePromoTitle: "-10% sur votre première commande",
    homePromoTextPrefix: "Utilisez le code",
    homePromoTextSuffix: "au moment de commander.",
    homePromoCta: "Découvrir la boutique",

    shopTitle: "Boutique",
    shopLoading: "Chargement...",
    shopLoadingCatalog: "Chargement du catalogue...",
    shopNoMatch: "Aucune pièce ne correspond à ta recherche.",
    shopSearchPlaceholder: "Rechercher...",
    sortRecent: "Nouveautés",
    sortPriceAsc: "Prix croissant",
    sortPriceDesc: "Prix décroissant",
    sortRating: "Mieux notés",
    piecesAvailableOne: "pièce disponible",
    piecesAvailableMany: "pièces disponibles",

    orderConfirmedTitle: "Commande confirmée",
    orderConfirmedText: "Merci ! Votre commande",
    orderConfirmedText2: "a bien été enregistrée. Un email de confirmation aurait été envoyé sur un vrai tunnel de vente.",
    continueShopping: "Continuer mes achats",
    cartEmptyPage: "Votre panier est vide.",
    discoverShop: "Découvrir la boutique →",
    checkoutTitle: "Finaliser la commande",
    shippingInfo: "Coordonnées de livraison",
    fullName: "Nom complet",
    email: "Email",
    address: "Adresse",
    city: "Ville",
    validating: "Validation...",
    payButton: "Payer",
    payButtonSuffix: "€ (démo, sans paiement réel)",
    summary: "Récapitulatif",
    promoPlaceholder: "Code promo",
    apply: "Appliquer",
    promoApplied: "appliqué",
    discount: "Réduction",
    total: "Total",
    invalidCode: "Code invalide.",
    promoCheckError: "Erreur lors de la vérification du code.",
    orderError: "Erreur lors de la commande.",

    favoritesTitle: "Mes favoris",
    noFavorites: "Aucun favori pour le moment.",

    productNotFound: "Produit introuvable.",
    colorLabel: "Couleur",
    sizeLabel: "Taille",
    lowStock: "Plus que",
    lowStockSuffix: "en stock",
    added: "Ajouté ✓",
    outOfStock: "Épuisé",
    addToCart: "Ajouter au panier",
    materials: "Matières",
    reviews: "avis",
    customerReviews: "Avis clients",
    youMightLike: "Tu pourrais aussi aimer",
    noReviewsYet: "Aucun avis pour l'instant. Sois la première à donner ton avis.",
    writeReview: "Laisser un avis",
    reviewName: "Ton nom",
    reviewRatingLabel: "Ta note",
    reviewCommentLabel: "Ton avis",
    reviewSubmit: "Publier l'avis",
    reviewSending: "Envoi...",
    reviewThanks: "Merci pour ton avis !",
    reviewError: "Impossible d'envoyer l'avis.",

    trackOrderNav: "Suivre ma commande",
    trackOrderTitle: "Suivre ma commande",
    trackOrderLead: "Entre le numéro de commande et l'email utilisé pour la retrouver.",
    trackOrderIdLabel: "Numéro de commande",
    trackOrderEmailLabel: "Email",
    trackOrderSubmit: "Rechercher",
    trackOrderSearching: "Recherche...",
    trackOrderNotFound: "Aucune commande trouvée avec ces informations.",
    trackOrderDate: "Commandée le",
    trackOrderItems: "Articles",

    insufficientStock: "Stock insuffisant pour :",
  },
  en: {
    navAll: "All",
    navClothing: "Clothing",
    navAccessories: "Accessories",
    navShoes: "Shoes",
    ariaFavorites: "Favorites",
    ariaCart: "Cart",
    ariaMenu: "Menu",

    footerTagline: "Timeless pieces, noble materials. A boutique made to last, not to chase trends.",
    footerBoutique: "Shop",
    footerProject: "Project",
    footerProjectDesc:
      "Personal demo built by Erféro Keoula — full catalog, cart, promo codes and checkout flow, no real payment.",
    footerCopyright: "Aurore — Code4Life personal project",

    heroKicker: "Permanent collection",
    heroTitle: "Pieces that last, elegance that never goes out of style.",
    heroLead:
      "Clothing, accessories and shoes in noble materials, selected for their craftsmanship and timelessness — not to chase a trend that will fade in six months.",
    heroCtaShop: "Explore the shop",
    heroCtaNew: "New arrivals",

    cartTitle: "Your cart",
    cartClose: "Close",
    cartEmpty: "Your cart is empty for now.",
    cartSizeLabel: "Size",
    cartDecrease: "Decrease quantity",
    cartIncrease: "Increase quantity",
    cartRemove: "Remove",
    cartSubtotal: "Subtotal",
    cartCheckout: "Checkout",

    wishlistAdd: "Add to favorites",
    promoBadge: "Sale",

    homeSelection: "Selection",
    homeFeatured: "Our essentials",
    homeSeeAll: "See the full catalog →",
    homeByCategory: "By category",
    homePromoKicker: "Promo code",
    homePromoTitle: "-10% on your first order",
    homePromoTextPrefix: "Use code",
    homePromoTextSuffix: "at checkout.",
    homePromoCta: "Discover the shop",

    shopTitle: "Shop",
    shopLoading: "Loading...",
    shopLoadingCatalog: "Loading catalog...",
    shopNoMatch: "No piece matches your search.",
    shopSearchPlaceholder: "Search...",
    sortRecent: "New arrivals",
    sortPriceAsc: "Price ascending",
    sortPriceDesc: "Price descending",
    sortRating: "Top rated",
    piecesAvailableOne: "piece available",
    piecesAvailableMany: "pieces available",

    orderConfirmedTitle: "Order confirmed",
    orderConfirmedText: "Thank you! Your order",
    orderConfirmedText2: "has been recorded. A confirmation email would have been sent on a real checkout flow.",
    continueShopping: "Continue shopping",
    cartEmptyPage: "Your cart is empty.",
    discoverShop: "Discover the shop →",
    checkoutTitle: "Complete your order",
    shippingInfo: "Shipping details",
    fullName: "Full name",
    email: "Email",
    address: "Address",
    city: "City",
    validating: "Validating...",
    payButton: "Pay",
    payButtonSuffix: "€ (demo, no real payment)",
    summary: "Summary",
    promoPlaceholder: "Promo code",
    apply: "Apply",
    promoApplied: "applied",
    discount: "Discount",
    total: "Total",
    invalidCode: "Invalid code.",
    promoCheckError: "Error checking the code.",
    orderError: "Error placing the order.",

    favoritesTitle: "My favorites",
    noFavorites: "No favorites yet.",

    productNotFound: "Product not found.",
    colorLabel: "Color",
    sizeLabel: "Size",
    lowStock: "Only",
    lowStockSuffix: "left in stock",
    added: "Added ✓",
    outOfStock: "Sold out",
    addToCart: "Add to cart",
    materials: "Materials",
    reviews: "reviews",
    customerReviews: "Customer reviews",
    youMightLike: "You might also like",
    noReviewsYet: "No reviews yet. Be the first to leave one.",
    writeReview: "Write a review",
    reviewName: "Your name",
    reviewRatingLabel: "Your rating",
    reviewCommentLabel: "Your review",
    reviewSubmit: "Post review",
    reviewSending: "Sending...",
    reviewThanks: "Thanks for your review!",
    reviewError: "Couldn't send the review.",

    trackOrderNav: "Track my order",
    trackOrderTitle: "Track my order",
    trackOrderLead: "Enter the order number and the email used to place it.",
    trackOrderIdLabel: "Order number",
    trackOrderEmailLabel: "Email",
    trackOrderSubmit: "Search",
    trackOrderSearching: "Searching...",
    trackOrderNotFound: "No order found with this information.",
    trackOrderDate: "Ordered on",
    trackOrderItems: "Items",

    insufficientStock: "Insufficient stock for:",
  },
};

const CATEGORY_MAP: Record<Lang, Record<string, string>> = {
  fr: { Tout: "Tout", "Vêtements": "Vêtements", Accessoires: "Accessoires", Chaussures: "Chaussures" },
  en: { Tout: "All", "Vêtements": "Clothing", Accessoires: "Accessories", Chaussures: "Shoes" },
};

interface I18nContextValue {
  lang: Lang;
  t: (key: string) => string;
  tCategory: (category: string) => string;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "fr",
  t: (key) => DICT.fr[key] ?? key,
  tCategory: (c) => c,
  toggleLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "fr" || urlLang === "en") {
      setLang(urlLang);
      return;
    }
    const stored = window.localStorage.getItem("aurore_lang") as Lang | null;
    if (stored === "fr" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("aurore_lang", lang);
  }, [lang]);

  const toggleLang = () => setLang((l) => (l === "fr" ? "en" : "fr"));
  const t = (key: string) => DICT[lang][key] ?? key;
  const tCategory = (category: string) => CATEGORY_MAP[lang][category] ?? category;

  return (
    <I18nContext.Provider value={{ lang, t, tCategory, toggleLang }}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}