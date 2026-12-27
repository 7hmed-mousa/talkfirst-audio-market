import { BookCover, CoverFan } from "@/components/brand/BookCover";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/** Cover art for a product: one cover for a book, the fanned set for the bundle. */
export function ProductArt({ product, className }: { product: Product; className?: string }) {
  if (product.level === "A1–B1") {
    return <CoverFan className={cn("w-full", className)} />;
  }
  return <BookCover level={product.level} className={className} />;
}
