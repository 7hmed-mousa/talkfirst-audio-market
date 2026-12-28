import { Link } from "@tanstack/react-router";

import type { Level, ProductSlug } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const COVERS: Record<Level, { src: string; alt: string; slug: ProductSlug; title: string }> = {
  A1: {
    src: "/images/covers/a1.webp",
    alt: "Cover of TalkFirst Book 1, Daily Life & Self-Expression, A1",
    slug: "a1",
    title: "Daily Life & Self-Expression",
  },
  A2: {
    src: "/images/covers/a2.webp",
    alt: "Cover of TalkFirst Book 2, Everyday Life & Customer Service, A2",
    slug: "a2",
    title: "Everyday Life & Customer Service",
  },
  B1: {
    src: "/images/covers/b1.webp",
    alt: "Cover of TalkFirst Book 3, Customer Care & Problem Solving, B1",
    slug: "b1",
    title: "Customer Care & Problem Solving",
  },
};

/** Front cover of one TalkFirst book; set its width with className, the height follows. */
export function BookCover({
  level,
  className,
  priority = false,
}: {
  level: Level;
  className?: string | undefined;
  /** True for covers visible when the page opens. */
  priority?: boolean;
}) {
  const cover = COVERS[level];
  return (
    <img
      src={cover.src}
      alt={cover.alt}
      width={720}
      height={1028}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      className={cn(
        "block aspect-[720/1028] rounded-[2.5%] bg-sand object-cover shadow-book select-none",
        className,
      )}
    />
  );
}

const FAN: Array<{ level: Level; position: string }> = [
  { level: "A1", position: "top-[9%] left-[4%] -rotate-[9deg]" },
  { level: "A2", position: "top-[5%] left-[32%] -rotate-[1.5deg]" },
  { level: "B1", position: "top-[13%] right-[4%] rotate-[10deg]" },
];

/** The three covers fanned out, for the hero and the bundle; `linked` makes each open its page. */
export function CoverFan({
  className,
  linked = false,
  priority = false,
}: {
  className?: string | undefined;
  linked?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[10/7]", className)}>
      {FAN.map(({ level, position }) =>
        linked ? (
          <Link
            key={level}
            to="/books/$slug"
            params={{ slug: COVERS[level].slug }}
            aria-label={`View ${COVERS[level].title}`}
            className={cn(
              "absolute w-[36%] rounded-[2.5%] transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-2 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-hidden",
              position,
            )}
          >
            <BookCover level={level} priority={priority} className="w-full" />
          </Link>
        ) : (
          <BookCover
            key={level}
            level={level}
            priority={priority}
            className={cn("absolute w-[36%]", position)}
          />
        ),
      )}
    </div>
  );
}
