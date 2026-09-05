function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}?w=1000&q=80&fit=crop&auto=format`;
}

export const seedProducts = [
  {
    slug: "trench-lumiere",
    image: unsplash("1744112908363-e3014e0553c0"),
    name: "Trench Lumière",
    category: "Vêtements",
    tagline: "La pièce qui traverse les saisons",
    description:
      "Un trench coupe droite en gabardine de coton, doublure satinée et ceinture ajustable. Pensé pour se porter aussi bien sur un tailleur que sur un jean brut, il devient la pièce qu'on ne quitte plus dès les premiers frimas.",
    price: 189,
    compareAtPrice: 229,
    palette: ["#c9a15a", "#241f1a", "#e7c9b8"],
    materials: ["100% coton gabardine", "Doublure viscose", "Boutons corne"],
    featured: true,
    variants: [
      { size: "S", color: "Camel", colorHex: "#c9a15a", stock: 6 },
      { size: "M", color: "Camel", colorHex: "#c9a15a", stock: 9 },
      { size: "L", color: "Camel", colorHex: "#c9a15a", stock: 4 },
      { size: "S", color: "Noir", colorHex: "#241f1a", stock: 5 },
      { size: "M", color: "Noir", colorHex: "#241f1a", stock: 7 },
      { size: "L", color: "Noir", colorHex: "#241f1a", stock: 3 },
    ],
    reviews: [
      { author: "Camille R.", rating: 5, comment: "Coupe parfaite, tombe impeccablement. Le tissu est bien plus beau qu'en photo.", date: "2026-04-02" },
      { author: "Inès B.", rating: 4, comment: "Très joli mais je conseille de prendre une taille en dessous.", date: "2026-03-18" },
      { author: "Sarah L.", rating: 5, comment: "Mon deuxième trench de la marque, toujours aussi qualitatif.", date: "2026-02-27" },
    ],
  },
  {
    slug: "pull-col-roule-mohair",
    image: unsplash("1608539095410-2a415fde9d75"),
    name: "Pull Col Roulé Mohair",
    category: "Vêtements",
    tagline: "Douceur d'hiver, silhouette ajustée",
    description:
      "Tricoté dans un mélange mohair et laine mérinos, ce col roulé enveloppant garde sa forme lavage après lavage. Une maille légère mais chaude, parfaite en pièce maîtresse d'un look minimaliste.",
    price: 95,
    palette: ["#e7c9b8", "#a9714a", "#f3e9dd"],
    materials: ["40% mohair", "40% laine mérinos", "20% polyamide"],
    featured: true,
    variants: [
      { size: "S", color: "Rose poudré", colorHex: "#e7c9b8", stock: 8 },
      { size: "M", color: "Rose poudré", colorHex: "#e7c9b8", stock: 10 },
      { size: "L", color: "Rose poudré", colorHex: "#e7c9b8", stock: 6 },
      { size: "M", color: "Terracotta", colorHex: "#a9714a", stock: 7 },
      { size: "L", color: "Terracotta", colorHex: "#a9714a", stock: 5 },
    ],
    reviews: [
      { author: "Léa M.", rating: 5, comment: "Ultra doux, ne gratte pas du tout malgré le mohair. Coup de cœur.", date: "2026-01-14" },
      { author: "Nora K.", rating: 4, comment: "Très beau tombé, un peu délicat à l'entretien mais ça vaut le coup.", date: "2026-01-05" },
    ],
  },
  {
    slug: "robe-portefeuille-soie",
    image: unsplash("1616348490852-d80c545b4f79"),
    name: "Robe Portefeuille Soie",
    category: "Vêtements",
    tagline: "Fluide, ajustable, intemporelle",
    description:
      "Une robe portefeuille en soie mélangée qui se noue à la taille pour s'adapter à toutes les silhouettes. Le tombé fluide et l'imprimé exclusif en font une pièce qui passe du bureau au dîner sans effort.",
    price: 145,
    palette: ["#7a4b32", "#c9a15a", "#241f1a"],
    materials: ["70% soie", "30% viscose"],
    featured: false,
    variants: [
      { size: "S", color: "Chocolat", colorHex: "#7a4b32", stock: 4 },
      { size: "M", color: "Chocolat", colorHex: "#7a4b32", stock: 6 },
      { size: "L", color: "Chocolat", colorHex: "#7a4b32", stock: 2 },
    ],
    reviews: [
      { author: "Amandine T.", rating: 5, comment: "Le tissu est somptueux, j'ai eu énormément de compliments.", date: "2026-03-30" },
      { author: "Julie F.", rating: 5, comment: "Se noue facilement, va vraiment à toutes les morphologies.", date: "2026-02-11" },
    ],
  },
  {
    slug: "sac-bandouliere-cuir",
    image: unsplash("1537440437066-c585a62baf1f"),
    name: "Sac Bandoulière Cuir Grainé",
    category: "Accessoires",
    tagline: "Le compagnon du quotidien",
    description:
      "Sac bandoulière en cuir de vachette grainé, fermeture zippée et poche intérieure sécurisée. Un format compact pensé pour l'essentiel, avec une bandoulière réglable pour un port croisé ou à l'épaule.",
    price: 165,
    palette: ["#241f1a", "#a9714a"],
    materials: ["Cuir de vachette grainé", "Doublure coton recyclé"],
    featured: true,
    variants: [
      { size: "Unique", color: "Noir", colorHex: "#241f1a", stock: 11 },
      { size: "Unique", color: "Camel", colorHex: "#a9714a", stock: 8 },
    ],
    reviews: [
      { author: "Chloé D.", rating: 5, comment: "Format parfait, ni trop grand ni trop petit. Cuir magnifique.", date: "2026-04-10" },
      { author: "Manon P.", rating: 4, comment: "Très joli, la bandoulière pourrait être un peu plus longue.", date: "2026-03-22" },
      { author: "Elise V.", rating: 5, comment: "Je l'utilise tous les jours depuis 3 mois, il vieillit très bien.", date: "2026-01-30" },
    ],
  },
  {
    slug: "ceinture-boucle-laiton",
    image: unsplash("1684510334550-0c4fa8aaffd1"),
    name: "Ceinture Boucle Laiton",
    category: "Accessoires",
    tagline: "Le détail qui structure une tenue",
    description:
      "Ceinture fine en cuir végétal avec boucle en laiton brossé fait main. Ajustable sur cinq crans, elle habille un jean comme une robe fluide.",
    price: 55,
    palette: ["#7a4b32", "#c9a15a"],
    materials: ["Cuir végétal", "Boucle laiton"],
    featured: false,
    variants: [
      { size: "S/M", color: "Chocolat", colorHex: "#7a4b32", stock: 9 },
      { size: "L/XL", color: "Chocolat", colorHex: "#7a4b32", stock: 6 },
    ],
    reviews: [
      { author: "Fanny G.", rating: 5, comment: "La boucle est magnifique, on dirait une pièce de bijouterie.", date: "2026-02-19" },
    ],
  },
  {
    slug: "foulard-soie-imprime",
    image: unsplash("1674515625118-a7d9eb5c167a"),
    name: "Foulard Soie Imprimé Exclusif",
    category: "Accessoires",
    tagline: "Une touche de couleur signature",
    description:
      "Carré en twill de soie, imprimé exclusif dessiné en studio et roulotté main. Se porte au cou, en headband ou noué à une anse de sac.",
    price: 65,
    palette: ["#e7c9b8", "#a9714a", "#241f1a"],
    materials: ["100% twill de soie", "Bord roulotté main"],
    featured: false,
    variants: [
      { size: "70x70cm", color: "Rose/Terracotta", colorHex: "#e7c9b8", stock: 14 },
    ],
    reviews: [
      { author: "Oceane H.", rating: 5, comment: "Les couleurs sont encore plus belles en vrai. Emballage cadeau très soigné.", date: "2026-03-05" },
      { author: "Pauline C.", rating: 4, comment: "Beau tissu, taille un peu plus petite que je pensais.", date: "2026-02-14" },
    ],
  },
  {
    slug: "mocassins-cuir-souple",
    image: unsplash("1616406432452-07bc5938759d"),
    name: "Mocassins Cuir Souple",
    category: "Chaussures",
    tagline: "Le confort qui ne sacrifie rien au style",
    description:
      "Mocassins en cuir pleine fleur, semelle en cuir cousue et intérieur matelassé. Une silhouette classique retravaillée pour un confort proche de la chaussette dès la première mise.",
    price: 175,
    palette: ["#7a4b32", "#241f1a"],
    materials: ["Cuir pleine fleur", "Semelle cuir cousue"],
    featured: true,
    variants: [
      { size: "37", color: "Chocolat", colorHex: "#7a4b32", stock: 3 },
      { size: "38", color: "Chocolat", colorHex: "#7a4b32", stock: 5 },
      { size: "39", color: "Chocolat", colorHex: "#7a4b32", stock: 6 },
      { size: "40", color: "Chocolat", colorHex: "#7a4b32", stock: 4 },
      { size: "38", color: "Noir", colorHex: "#241f1a", stock: 4 },
      { size: "39", color: "Noir", colorHex: "#241f1a", stock: 5 },
    ],
    reviews: [
      { author: "Marion S.", rating: 5, comment: "Aucune période de rodage nécessaire, confortables dès le premier jour.", date: "2026-04-01" },
      { author: "Anaïs R.", rating: 5, comment: "Superbe qualité de cuir, chausse pile ma pointure habituelle.", date: "2026-03-11" },
    ],
  },
  {
    slug: "sandales-talon-tresse",
    image: unsplash("1601332170248-9f8f9bfea1cd"),
    name: "Sandales Talon Tressé",
    category: "Chaussures",
    tagline: "Légèreté et hauteur maîtrisée",
    description:
      "Sandales à talon tressé 6cm, brides ajustables et semelle intérieure cuir. Un équilibre pensé pour tenir toute une journée sans sacrifier l'allure.",
    price: 129,
    palette: ["#c9a15a", "#e7c9b8"],
    materials: ["Cuir tressé", "Semelle intérieure cuir"],
    featured: false,
    variants: [
      { size: "36", color: "Camel", colorHex: "#c9a15a", stock: 3 },
      { size: "37", color: "Camel", colorHex: "#c9a15a", stock: 5 },
      { size: "38", color: "Camel", colorHex: "#c9a15a", stock: 4 },
      { size: "39", color: "Camel", colorHex: "#c9a15a", stock: 2 },
    ],
    reviews: [
      { author: "Justine L.", rating: 4, comment: "Très belles, tenue parfaite au pied grâce aux brides ajustables.", date: "2026-04-05" },
    ],
  },
  {
    slug: "bottines-chelsea-suede",
    image: unsplash("1602250523342-d2212b96a297"),
    name: "Bottines Chelsea Suède",
    category: "Chaussures",
    tagline: "L'essentiel de la mi-saison",
    description:
      "Bottines Chelsea en suède avec élastiques latéraux et tirant arrière. Une pièce facile à vivre qui s'accorde à toutes les tenues, du jean au tailleur.",
    price: 155,
    compareAtPrice: 185,
    palette: ["#241f1a", "#a9714a"],
    materials: ["Suède pleine fleur", "Semelle gomme"],
    featured: true,
    variants: [
      { size: "37", color: "Noir", colorHex: "#241f1a", stock: 4 },
      { size: "38", color: "Noir", colorHex: "#241f1a", stock: 6 },
      { size: "39", color: "Noir", colorHex: "#241f1a", stock: 5 },
      { size: "38", color: "Camel", colorHex: "#a9714a", stock: 3 },
      { size: "39", color: "Camel", colorHex: "#a9714a", stock: 4 },
    ],
    reviews: [
      { author: "Coralie N.", rating: 5, comment: "Exactement ce que je cherchais, le suède est très qualitatif.", date: "2026-03-27" },
      { author: "Victoria M.", rating: 4, comment: "Jolies, juste un peu longues à enfiler la première fois.", date: "2026-02-08" },
      { author: "Sophie B.", rating: 5, comment: "Parfaites pour toutes les occasions, je recommande vivement.", date: "2026-01-19" },
    ],
  },
];

export const promoCodes: Record<string, number> = {
  BIENVENUE10: 10,
  AURORE15: 15,
  FIDELE20: 20,
};