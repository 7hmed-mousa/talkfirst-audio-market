import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import { levelStyle } from "@/components/brand/levels";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice, MAX_QUANTITY, PRODUCTS } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { ProductArt } from "./ProductArt";
import { useStore } from "./store";

export function CartDrawer() {
  const { cartOpen, setCartOpen, lines, count, total, currency, setLineQuantity } = useStore();
  const [checkoutNote, setCheckoutNote] = useState(false);
  const items = PRODUCTS.filter((product) => (lines[product.id] ?? 0) > 0);

  useEffect(() => {
    if (!cartOpen) setCheckoutNote(false);
  }, [cartOpen]);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-border bg-background p-0 sm:max-w-md"
      >
        <SheetHeader className="space-y-1 border-b border-border px-6 py-5 text-left">
          <p className="eyebrow text-teal">Your cart</p>
          <SheetTitle className="font-display text-2xl font-semibold tracking-tight">
            {count === 0 ? "Nothing here yet" : `${count} ${count === 1 ? "item" : "items"}`}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review the books in your cart and change quantities.
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-sand text-teal">
              <ShoppingBag className="size-6" aria-hidden="true" />
            </span>
            <p className="max-w-60 text-sm text-muted-foreground">
              Your cart is empty. Pick the book that matches your level to get started.
            </p>
            <Button asChild variant="outline" onClick={() => setCartOpen(false)}>
              <Link to="/" hash="books">
                Browse the books
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {items.map((product) => {
                const quantity = lines[product.id] ?? 0;
                const tint =
                  product.level === "A1–B1" ? "bg-teal-soft" : levelStyle(product.level).soft;
                return (
                  <li key={product.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-5">
                    <div
                      className={cn(
                        "flex h-24 w-20 shrink-0 items-center justify-center rounded-lg",
                        tint,
                      )}
                    >
                      <ProductArt
                        product={product}
                        className={product.level === "A1–B1" ? "w-[4.5rem]" : "w-12"}
                      />
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <p className="text-[0.6875rem] font-semibold tracking-wider text-muted-foreground uppercase">
                        {product.level} · {product.levelName}
                      </p>
                      <h3 className="mt-0.5 font-display text-base leading-snug font-semibold">
                        {product.title}
                      </h3>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                        <div className="flex items-center rounded-full border border-border bg-card">
                          <button
                            type="button"
                            onClick={() => setLineQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${product.title}`}
                            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                          >
                            {quantity === 1 ? (
                              <Trash2 className="size-3.5" aria-hidden="true" />
                            ) : (
                              <Minus className="size-3.5" aria-hidden="true" />
                            )}
                          </button>
                          <span
                            className="w-7 text-center text-sm font-semibold tabular-nums"
                            aria-label={`Quantity of ${product.title}`}
                          >
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setLineQuantity(product.id, quantity + 1)}
                            disabled={quantity >= MAX_QUANTITY}
                            aria-label={`Increase quantity of ${product.title}`}
                            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold tabular-nums">
                          {formatPrice(product.price[currency] * quantity, currency)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-4 border-t border-border bg-sand px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span
                  className="font-display text-2xl font-semibold tabular-nums"
                  data-testid="cart-subtotal"
                >
                  {formatPrice(total, currency)}
                </span>
              </div>
              <Button size="lg" className="w-full" onClick={() => setCheckoutNote(true)}>
                Checkout
              </Button>
              <p className="text-center text-xs text-muted-foreground" role="status">
                {checkoutNote
                  ? "Online checkout is opening soon. Your cart is saved on this device."
                  : "Every book includes free QR audio for each lesson."}
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
