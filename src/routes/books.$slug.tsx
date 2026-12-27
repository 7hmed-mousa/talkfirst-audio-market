import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { BookDetail } from "@/components/storefront/BookDetail";
import { getProductBySlug } from "@/lib/catalog";

export const Route = createFileRoute("/books/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Book not found — TalkFirst" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.title} (${product.level}) — TalkFirst`;
    return {
      meta: [
        { title },
        { name: "description", content: product.description },
        { property: "og:title", content: title },
        { property: "og:description", content: product.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BookPage,
  notFoundComponent: BookNotFound,
  errorComponent: BookError,
});

function BookPage() {
  const { product } = Route.useLoaderData();
  return <BookDetail product={product} />;
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{text}</p>
        <Link
          to="/"
          hash="books"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Back to Books
        </Link>
      </div>
    </div>
  );
}

function BookNotFound() {
  return <Message title="Book not found" text="We couldn't find that book in the series." />;
}

function BookError({ error }: ErrorComponentProps) {
  console.error(error);
  return <Message title="This page didn't load" text="Please go back and try again." />;
}
