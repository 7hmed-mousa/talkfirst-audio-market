export type Level = "A1" | "A2" | "B1";

export type Currency = "USD" | "EGP";
export const CURRENCIES: Currency[] = ["USD", "EGP"];

export type ProductId = "book-1" | "book-2" | "book-3" | "bundle";

export interface Product {
  id: ProductId;
  volume: string;
  /** Level shown on the pill; the bundle spans all three. */
  level: Level | "A1–B1";
  levelName: string;
  title: string;
  blurb: string;
  price: Record<Currency, number>;
}

export const PRODUCTS: Product[] = [
  {
    id: "book-1",
    volume: "Vol. 01",
    level: "A1",
    levelName: "Beginner",
    title: "Daily Life & Self-Expression",
    blurb: "Start with the phrases you need for home, routines and talking about yourself.",
    price: { USD: 18, EGP: 200 },
  },
  {
    id: "book-2",
    volume: "Vol. 02",
    level: "A2",
    levelName: "Elementary",
    title: "Everyday Life & Customer Service",
    blurb: "Get comfortable in shops, cafés and everyday service conversations.",
    price: { USD: 20, EGP: 300 },
  },
  {
    id: "book-3",
    volume: "Vol. 03",
    level: "B1",
    levelName: "Intermediate",
    title: "Customer Care & Problem Solving",
    blurb: "Handle requests, complaints and solutions with calm, natural English.",
    price: { USD: 22, EGP: 450 },
  },
  {
    id: "bundle",
    volume: "Box set",
    level: "A1–B1",
    levelName: "All 3 books",
    title: "Complete Bundle",
    blurb: "The full series from A1 to B1, with QR audio for every lesson.",
    price: { USD: 49, EGP: 800 },
  },
];

export function getProduct(id: ProductId): Product {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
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
