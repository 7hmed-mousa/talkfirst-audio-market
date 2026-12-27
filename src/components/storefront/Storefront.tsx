import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  AudioLines,
  Check,
  ChevronDown,
  Headphones,
  Menu,
  MessageCircle,
  Play,
  Plus,
  QrCode,
  ShoppingBag,
} from "lucide-react";

import { CoverFan } from "@/components/brand/BookCover";
import { levelStyle } from "@/components/brand/levels";
import { LevelPill } from "@/components/brand/LevelPill";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CURRENCIES, formatPrice, PRODUCTS, type Level, type Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { CartDrawer } from "./CartDrawer";
import { ProductArt } from "./ProductArt";
import { useStore } from "./store";

const DEMO_TRACK = "a1-04a";

const NAV_LINKS = [
  { hash: "books", label: "Books" },
  { hash: "audio", label: "Audio" },
  { hash: "about", label: "About" },
];

export const CONTAINER = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow text-teal", className)}>{children}</p>;
}

export function Navbar() {
  const { currency, setCurrency, count, setCartOpen } = useStore();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className={cn(CONTAINER, "flex h-16 items-center justify-between gap-4")}>
        <Link
          to="/"
          hash="top"
          className="rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <Wordmark className="text-[1.75rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="text-sm font-medium text-ink transition-colors hover:text-teal focus-visible:text-teal focus-visible:outline-hidden"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label={`Currency: ${currency}`}
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-3 text-xs font-semibold tracking-wide transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              {currency}
              <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-28">
              {CURRENCIES.map((option) => (
                <DropdownMenuItem
                  key={option}
                  onSelect={() => setCurrency(option)}
                  className="cursor-pointer justify-between text-sm font-medium"
                >
                  {option}
                  {option === currency ? (
                    <Check className="size-4 text-teal" aria-hidden="true" />
                  ) : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            {count > 0 ? (
              <span
                data-testid="cart-badge"
                className="absolute -top-1.5 -right-1.5 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-teal px-1 text-[0.625rem] leading-none font-bold text-primary-foreground"
              >
                {count}
              </span>
            ) : null}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Menu"
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden md:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-36">
              {NAV_LINKS.map((link) => (
                <DropdownMenuItem
                  key={link.hash}
                  asChild
                  className="cursor-pointer text-sm font-medium"
                >
                  <Link to="/" hash={link.hash}>
                    {link.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={cn(CONTAINER, "pt-10 pb-16 sm:pt-14 lg:pb-20")}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <Eyebrow className="flex items-center gap-2">
            <AudioLines className="size-4" aria-hidden="true" />
            The Everyday English Series
          </Eyebrow>
          <h1 className="mt-5 font-display text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.25rem]">
            English you can <em className="text-teal">hear and use.</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Three books with QR audio to help you understand real English and speak it with
            confidence.
          </p>
          <Button asChild size="lg" className="mt-8 h-12 px-6 text-sm font-semibold">
            <Link to="/" hash="books">
              Shop the Series
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-border bg-teal-soft">
          <div className="eyebrow flex items-center justify-between px-5 pt-5 text-[0.625rem] text-teal sm:px-7 sm:pt-6">
            <span>TalkFirst / The Series</span>
            <span>Fig. 01</span>
          </div>
          <div className="relative px-4 py-4 sm:px-8">
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/15"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 aspect-square w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/15"
            />
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/15"
            />
            <CoverFan linked priority className="relative mx-auto w-full max-w-xl" />
          </div>
          <div className="eyebrow flex items-center justify-between px-5 pb-5 text-[0.625rem] text-teal sm:px-7 sm:pb-6">
            <span>01 / 02 / 03</span>
            <span>A1–B1 · QR audio in every book</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { currency, add } = useStore();
  const isBundle = product.level === "A1–B1";
  const style = isBundle ? null : levelStyle(product.level);
  const tint = style ? style.soft : "bg-teal-soft";
  const tone = style ? style.text : "text-teal";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow focus-within:ring-2 focus-within:ring-ring hover:shadow-book">
      <div className={cn("relative flex aspect-[5/4] items-center justify-center", tint)}>
        <span className={cn("eyebrow absolute top-4 left-4 text-[0.625rem]", tone)}>
          {product.volume}
        </span>
        <ProductArt
          product={product}
          className={cn(
            "transition-transform duration-300 group-hover:-translate-y-1",
            isBundle ? "max-w-[80%]" : "w-[44%]",
          )}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          {isBundle ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-2.5 py-1 text-[0.6875rem] leading-none font-bold tracking-wider text-teal uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-teal" />
              {product.level}
            </span>
          ) : (
            <LevelPill level={product.level} />
          )}
          <span className="text-xs font-medium text-muted-foreground">{product.levelName}</span>
        </div>
        <h3 className="mt-3 font-display text-xl leading-tight font-semibold tracking-[-0.01em] text-balance">
          <Link
            to="/books/$slug"
            params={{ slug: product.slug }}
            className="transition-colors after:absolute after:inset-0 group-hover:text-teal focus-visible:outline-hidden"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.blurb}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="text-base font-bold tabular-nums" data-testid={`price-${product.id}`}>
            {formatPrice(product.price[currency], currency)}
          </p>
          <Button
            size="sm"
            onClick={() => add(product.id)}
            aria-label={`Add ${product.title} to cart`}
            className="relative z-10 font-semibold"
          >
            Add to cart
            <Plus className="size-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}

function Bookshop() {
  return (
    <section id="books" className={cn(CONTAINER, "pb-20")}>
      <Eyebrow>01 / The Bookshop</Eyebrow>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Find your starting point.
        </h2>
        <p className="text-sm text-muted-foreground">Choose your level or get the full series.</p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: QrCode,
    title: "Scan",
    text: "Open your phone's camera and scan the QR code on the lesson page.",
  },
  {
    icon: Headphones,
    title: "Listen",
    text: "Play the dialogue and follow along with the words on the page.",
  },
  {
    icon: MessageCircle,
    title: "Speak",
    text: "Repeat what you hear, then try the phrases in your own conversations.",
  },
];

function AudioSteps() {
  return (
    <section id="audio" className="border-y border-border bg-sand">
      <div className={cn(CONTAINER, "py-16")}>
        <Eyebrow>02 / The Audio Companion</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Scan · Listen · Speak
          </h2>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="text-sm text-muted-foreground">
              No app needed. Audio comes with every book.
            </p>
            <Link
              to="/"
              search={{ t: DEMO_TRACK }}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-teal/30 bg-background px-4 text-xs font-semibold text-teal transition-colors hover:border-teal hover:bg-teal-soft focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <Play className="size-3 fill-current" aria-hidden="true" />
              Try demo audio
            </Link>
          </div>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
          {STEPS.map((step, index) => (
            <li key={step.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-background text-teal ring-1 ring-ink/10">
                  <step.icon className="size-4" aria-hidden="true" />
                </span>
                <span className="eyebrow text-teal">0{index + 1}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section id="about" className={cn(CONTAINER, "py-20")}>
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
        <div className="relative overflow-hidden rounded-2xl border border-border">
          <img
            src="/images/author-desk.jpg"
            alt="An open notebook, a pen and headphones on a sunlit wooden desk"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[3/2] w-full object-cover"
          />
          <span className="eyebrow absolute bottom-4 left-4 rounded-full bg-background/95 px-3 py-1.5 text-[0.625rem] text-ink">
            Field notes / TalkFirst
          </span>
        </div>
        <div>
          <Eyebrow>03 / About the Author</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            From the author
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
            TalkFirst is for learners who can read English but want more practice speaking it. Each
            lesson gives you a conversation to listen to and phrases to try out loud.
          </p>
          <p className="mt-5 font-display text-xl font-semibold text-teal italic">
            Start with one conversation.
          </p>
        </div>
      </div>
    </section>
  );
}

const VIDEOS: Array<{
  level: Level;
  topic: string;
  title: string;
  duration: string;
  image: string;
  alt: string;
}> = [
  {
    level: "A1",
    topic: "Everyday phrases",
    title: "At the coffee shop",
    duration: "04:15",
    image: "/images/video-coffee-shop.jpg",
    alt: "A latte in an orange cup on a wooden café table",
  },
  {
    level: "A2",
    topic: "Listening practice",
    title: "A table for two",
    duration: "05:32",
    image: "/images/video-table-for-two.jpg",
    alt: "A round restaurant table set for two",
  },
  {
    level: "B1",
    topic: "Speaking practice",
    title: "Keep the conversation going",
    duration: "06:40",
    image: "/images/video-conversation.jpg",
    alt: "Two people talking across a café table",
  },
];

function Videos() {
  return (
    <section id="videos" className={cn(CONTAINER, "pb-20")}>
      <div className="border-t border-border pt-12">
        <Eyebrow>04 / Watch &amp; Practice</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Latest videos
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((video) => (
            <article key={video.title}>
              <div className="relative overflow-hidden rounded-xl border border-border">
                <img
                  src={video.image}
                  alt={video.alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-full bg-background text-ink shadow-card"
                >
                  <Play className="size-3.5 translate-x-px fill-current" />
                </span>
                <span className="absolute right-3 bottom-3 rounded-md bg-ink/85 px-1.5 py-0.5 text-[0.6875rem] font-semibold text-white tabular-nums">
                  {video.duration}
                </span>
              </div>
              <p
                className={cn(
                  "mt-3 text-xs font-semibold tracking-wide",
                  levelStyle(video.level).text,
                )}
              >
                {video.level} · {video.topic}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.01em]">
                {video.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterLink({ hash, children }: { hash: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to="/"
        hash={hash}
        className="text-sm text-white/75 transition-colors hover:text-mint focus-visible:text-mint focus-visible:outline-hidden"
      >
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className={cn(CONTAINER, "pt-14 pb-8")}>
        <div className="flex flex-wrap justify-between gap-10">
          <div>
            <Wordmark tone="reversed" className="text-4xl" />
            <p className="mt-3 text-sm text-white/65">English books with QR audio</p>
          </div>
          <div className="flex gap-16">
            <nav aria-label="Explore">
              <p className="eyebrow text-[0.625rem] text-white/50">Explore</p>
              <ul className="mt-3 space-y-2">
                <FooterLink hash="books">Books</FooterLink>
                <FooterLink hash="audio">QR audio</FooterLink>
                <FooterLink hash="about">About</FooterLink>
              </ul>
            </nav>
            <nav aria-label="Practice">
              <p className="eyebrow text-[0.625rem] text-white/50">Practice</p>
              <ul className="mt-3 space-y-2">
                <FooterLink hash="videos">Latest videos</FooterLink>
              </ul>
            </nav>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6">
          <p className="text-xs text-white/55">© TalkFirst</p>
          <p className="eyebrow text-[0.625rem] text-mint">The Everyday English Series</p>
        </div>
      </div>
    </footer>
  );
}

/** Editorial storefront shown when the URL carries no track. */
export function Storefront() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Bookshop />
        <AudioSteps />
        <Author />
        <Videos />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
