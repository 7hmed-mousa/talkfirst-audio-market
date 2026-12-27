export type Level = "A1" | "A2" | "B1";

export type Currency = "USD" | "EGP";
export const CURRENCIES: Currency[] = ["USD", "EGP"];

export type ProductId = "book-1" | "book-2" | "book-3" | "bundle";
export type ProductSlug = "a1" | "a2" | "b1" | "bundle";

export interface Product {
  id: ProductId;
  volume: string;
  /** Level shown on the pill; the bundle spans all three. */
  level: Level | "A1–B1";
  levelName: string;
  title: string;
  blurb: string;
  price: Record<Currency, number>;
  /** Address of the book's own page: /books/<slug>. */
  slug: ProductSlug;
  description: string;
  highlights: string[];
  whoFor: string[];
  inside: string[];
}

const INSIDE = [
  "A5 format, 148 × 210 mm",
  "4-page active-speaking scenes",
  "Dual-speed QR audio for every scene",
  "Scripts & answer key",
];

export const PRODUCTS: Product[] = [
  {
    id: "book-1",
    volume: "Vol. 01",
    level: "A1",
    levelName: "Beginner",
    title: "Daily Life & Self-Expression",
    blurb: "Start with the phrases you need for home, routines and talking about yourself.",
    price: { USD: 18, EGP: 200 },
    slug: "a1",
    description:
      "Your first real conversations in English. Book 1 teaches 983 essential A1 words in very short sentences, so you always have something you can say out loud.",
    highlights: [
      "983 essential A1 words",
      "Very short sentences: present simple, present continuous and “can” only",
      "Real collocations, the way words are actually used together",
      "5-second quick replies",
      "Role plays",
      "Dual-speed QR audio",
    ],
    whoFor: [
      "Beginners starting English from the first words",
      "Learners who know some words but freeze when they have to speak",
      "Anyone who wants short, useful sentences for daily life",
    ],
    inside: INSIDE,
  },
  {
    id: "book-2",
    volume: "Vol. 02",
    level: "A2",
    levelName: "Elementary",
    title: "Everyday Life & Customer Service",
    blurb: "Get comfortable in shops, cafés and everyday service conversations.",
    price: { USD: 20, EGP: 300 },
    slug: "a2",
    description:
      "The next step after Book 1. Book 2 adds 971 A2 words and the grammar you need to talk about yesterday, tomorrow and how things compare, in shops, cafés and service conversations.",
    highlights: [
      "971 A2 words",
      "Past simple",
      "Future with “going to”",
      "Comparisons",
      "Multi-accent listening",
      "A1 “Old Friends” recycled so earlier words stay fresh",
    ],
    whoFor: [
      "Learners who finished Book 1 or already know basic A1 English",
      "Anyone who shops, orders or asks for help in English",
      "Learners who want to understand different accents",
    ],
    inside: INSIDE,
  },
  {
    id: "book-3",
    volume: "Vol. 03",
    level: "B1",
    levelName: "Intermediate",
    title: "Customer Care & Problem Solving",
    blurb: "Handle requests, complaints and solutions with calm, natural English.",
    price: { USD: 22, EGP: 450 },
    slug: "b1",
    description:
      "Calm, professional customer service English. Book 3 is built on one framework you can use in any difficult conversation: Listen · Apologise · Solve · Confirm.",
    highlights: [
      "Listen: understand the customer's problem",
      "Apologise: respond politely and calmly",
      "Solve: offer a clear solution",
      "Confirm: check the customer is happy",
    ],
    whoFor: [
      "Learners at A2 who are ready for longer conversations",
      "People who work with customers or clients in English",
      "Anyone who wants to handle complaints and problems calmly",
    ],
    inside: INSIDE,
  },
  {
    id: "bundle",
    volume: "Box set",
    level: "A1–B1",
    levelName: "All 3 books",
    title: "Complete Bundle",
    blurb: "The full series from A1 to B1, with QR audio for every lesson.",
    price: { USD: 49, EGP: 800 },
    slug: "bundle",
    description:
      "All 3 standalone books together, from your first words at A1 to professional customer care at B1, with full QR audio access.",
    highlights: [
      "Book 1 (A1): Daily Life & Self-Expression",
      "Book 2 (A2): Everyday Life & Customer Service",
      "Book 3 (B1): Customer Care & Problem Solving",
      "Full QR audio access for all three books",
    ],
    whoFor: [
      "Learners who want the whole path from A1 to B1",
      "Teachers and families with learners at different levels",
      "Anyone who prefers one set instead of buying book by book",
    ],
    inside: INSIDE,
  },
];

export function getProduct(id: ProductId): Product {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}

/** Finds the product for a /books/<slug> address; undefined when no book has that slug. */
export function getProductBySlug(slug: string): Product | undefined {
  const wanted = slug.trim().toLowerCase();
  return PRODUCTS.find((item) => item.slug === wanted);
}

export function formatPrice(amount: number, currency: Currency): string {
  if (currency === "USD") return `$${amount.toFixed(2)}`;
  return `EGP ${amount.toLocaleString("en-US")}`;
}

export type CartLines = Partial<Record<ProductId, number>>;

export const MAX_QUANTITY = 20;

/** Sets a line's quantity; zero or less removes it, and it never exceeds MAX_QUANTITY. */
export function setQuantity(lines: CartLines, id: ProductId, quantity: number): CartLines {
  const next: CartLines = { ...lines };
  const clamped = Math.min(MAX_QUANTITY, Math.floor(quantity));
  if (!Number.isFinite(clamped) || clamped <= 0) {
    delete next[id];
  } else {
    next[id] = clamped;
  }
  return next;
}

export function addToCart(lines: CartLines, id: ProductId): CartLines {
  return setQuantity(lines, id, (lines[id] ?? 0) + 1);
}

export function cartCount(lines: CartLines): number {
  return PRODUCTS.reduce((sum, product) => sum + (lines[product.id] ?? 0), 0);
}

export function cartTotal(lines: CartLines, currency: Currency): number {
  return PRODUCTS.reduce(
    (sum, product) => sum + (lines[product.id] ?? 0) * product.price[currency],
    0,
  );
}
