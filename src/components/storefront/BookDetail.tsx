import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Play } from "lucide-react";

import { levelStyle } from "@/components/brand/levels";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { CartDrawer } from "./CartDrawer";
import { ProductArt } from "./ProductArt";
import { CONTAINER, Eyebrow, Footer, LevelLabel, Navbar } from "./Storefront";
import { useStore } from "./store";

const DEMO_TRACK = "a1-04a";

function CheckList({ items, tone }: { items: string[]; tone: string }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-[1.65] text-body"
        >
          <Check
            className={cn("mt-1 size-4 shrink-0", tone)}
            strokeWidth={1.75}
            aria-hidden="true"
          />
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
      <main className={cn(CONTAINER, "pt-8 pb-24 sm:pt-10 lg:pb-28")}>
        <Link
          to="/"
          hash="books"
          className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-stone transition-colors duration-300 ease-out hover:text-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <ArrowLeft
            className="size-4 transition-transform duration-300 ease-out group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Books
        </Link>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="flex items-center justify-center rounded-2xl bg-plinth px-6 py-12 sm:py-16 lg:sticky lg:top-24">
            <ProductArt
              product={product}
              priority
              className={isBundle ? "max-w-md" : "w-[62%] max-w-80"}
            />
          </div>

          <div>
            <LevelLabel
              level={product.level}
              name={`${product.levelName} · ${product.volume}`}
              className="text-xs"
            />
            <h1 className="mt-5 font-display text-4xl leading-[1.08] font-semibold tracking-[-0.02em] text-balance sm:text-5xl">
              {product.title}
            </h1>
            <p
              className="mt-5 font-display text-2xl font-medium tabular-nums"
              data-testid="detail-price"
            >
              {formatPrice(product.price[currency], currency)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button
                size="lg"
                onClick={() => add(product.id)}
                className="h-12 rounded-full px-7 text-sm font-semibold"
              >
                Add to cart
              </Button>
              {product.slug === "a1" ? (
                <Link
                  to="/"
                  search={{ t: DEMO_TRACK }}
                  className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-ink underline decoration-ink/25 decoration-1 underline-offset-[6px] transition-colors duration-300 ease-out hover:text-teal hover:decoration-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-hidden"
                >
                  <Play className="size-3 fill-current" aria-hidden="true" />
                  Try a free audio track
                </Link>
              ) : null}
            </div>

            <p className="mt-10 max-w-xl text-base leading-[1.65] text-body sm:text-lg">
              {product.description}
            </p>
            <CheckList items={product.highlights} tone={style.text} />

            <div className="mt-12 grid gap-10 border-t border-border pt-12 sm:grid-cols-2">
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
