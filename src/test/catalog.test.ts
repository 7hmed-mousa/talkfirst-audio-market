import { describe, expect, it } from "vitest";

import {
  addToCart,
  cartCount,
  cartTotal,
  formatPrice,
  getProductBySlug,
  setQuantity,
} from "@/lib/catalog";

describe("cart", () => {
  it("totals the cart in the chosen currency", () => {
    const lines = addToCart(addToCart(addToCart({}, "book-1"), "book-1"), "bundle");

    expect(cartCount(lines)).toBe(3);
    expect(cartTotal(lines, "USD")).toBe(18 * 2 + 49);
    expect(cartTotal(lines, "EGP")).toBe(200 * 2 + 800);
  });

  it("removes a line when its quantity reaches zero", () => {
    const lines = setQuantity(addToCart({}, "book-2"), "book-2", 0);

    expect(lines).toEqual({});
  });

  it("formats prices per currency", () => {
    expect(formatPrice(18, "USD")).toBe("$18.00");
    expect(formatPrice(2450, "EGP")).toBe("EGP 2,450");
  });
});

describe("book pages", () => {
  it("finds each book by its page address", () => {
    expect(getProductBySlug("a1")?.id).toBe("book-1");
    expect(getProductBySlug("a2")?.id).toBe("book-2");
    expect(getProductBySlug("b1")?.id).toBe("book-3");
    expect(getProductBySlug("bundle")?.id).toBe("bundle");
    expect(getProductBySlug("c2")).toBeUndefined();
  });
});
