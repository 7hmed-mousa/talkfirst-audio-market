import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Play, Plus } from "lucide-react";

import { levelStyle } from "@/components/brand/levels";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { CartDrawer } from "./CartDrawer";
import { ProductArt } from "./ProductArt";
import { CONTAINER, Eyebrow, Footer, Navbar } from "./Storefront";
import { useStore } from "./store";

const DEMO_TRACK = "a1-04a";

function CheckList({ items, tone }: { items: string[]; tone: string }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed"
        >
          <Check className={cn("mt-0.5 size-4 shrink-0", tone)} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** The page for one book or the bundle. */
export function BookDetail({ product }: { product: Product }) {
  const { currency, add } = useStore();
  const isBundle = product.level === "A1–B1";
  const style = isBundle ? levelStyle("") : levelStyle(product.level);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className={cn(CONTAINER, "pt-8 pb-20 sm:pt-10")}>
        <Link
          to="/"
          hash="books"
          className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-teal transition-colors hover:text-teal-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Books
        </Link>

        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <div
            className={cn(
              "flex items-center justify-center rounded-3xl border border-border px-6 py-10 sm:py-14 lg:sticky lg:top-24",
              style.soft,
            )}
          >
            <ProductArt
              product={product}
              priority
              className={isBundle ? "max-w-md" : "w-[62%] max-w-80"}
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1.5 text-xs leading-none font-bold tracking-wider text-white uppercase",
                  style.solid,
                )}
              >
                {product.level}
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {product.levelName} · {product.volume}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
              {product.title}
            </h1>
            <p
              className="mt-5 font-display text-3xl font-semibold tabular-nums"
              data-testid="detail-price"
            >
              {formatPrice(product.price[currency], currency)}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => add(product.id)}
                className="h-12 px-6 text-sm font-semibold"
              >
                Add to cart
                <Plus className="size-4" aria-hidden="true" />
              </Button>
              {product.slug === "a1" ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-teal/30 px-6 text-sm font-semibold text-teal hover:bg-teal-soft hover:text-teal"
                >
                  <Link to="/" search={{ t: DEMO_TRACK }}>
                    <Play className="size-3.5 fill-current" aria-hidden="true" />
                    Try a free audio track
                  </Link>
                </Button>
              ) : null}
            </div>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
              {product.description}
            </p>
            <CheckList items={product.highlights} tone={style.text} />

            <div className="mt-10 grid gap-10 border-t border-border pt-10 sm:grid-cols-2">
              <section>
                <Eyebrow>Who it&apos;s for</Eyebrow>
                <CheckList items={product.whoFor} tone={style.text} />
              </section>
              <section>
                <Eyebrow>What&apos;s inside</Eyebrow>
                <CheckList items={product.inside} tone={style.text} />
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
