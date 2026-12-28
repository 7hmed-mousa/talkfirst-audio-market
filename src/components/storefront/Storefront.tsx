import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Headphones,
  Menu,
  MessageCircle,
  Play,
  QrCode,
  ShoppingBag,
} from "lucide-react";

import { CoverFan } from "@/components/brand/BookCover";
import { levelStyle } from "@/components/brand/levels";
import { Wordmark } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CURRENCIES, formatPrice, PRODUCTS, type Level, type Product } from "@/lib/catalog";
import { useEffect, useState } from "react";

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
  return <p className={cn("eyebrow text-stone", className)}>{children}</p>;
}

/** True once the page has been scrolled away from the top. */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

/** Small quiet level line: a colored dot, the level and its name. */
export function LevelLabel({
  level,
  name,
  className,
}: {
  level: string;
  name: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 text-[0.6875rem] leading-none font-medium tracking-wide text-stone",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", levelStyle(level).solid)} />
      {level} · {name}
    </p>
  );
}

export function Navbar() {
  const { currency, setCurrency, count, setCartOpen } = useStore();
  const scrolled = useScrolled();
  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ease-out",
        scrolled
          ? "border-border bg-background/90 backdrop-blur-md"
          : "border-transparent bg-background/0",
      )}
    >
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
              className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-semibold tracking-wide transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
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
            className="relative flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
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
              className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-sand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden md:hidden"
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
    <section id="top" className={cn(CONTAINER, "pt-10 pb-6 sm:pt-14 lg:pt-20 lg:pb-10")}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <Eyebrow>The Everyday English Series</Eyebrow>
          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4.25rem]">
            English you can <em className="text-teal">hear and use.</em>
          </h1>
          <p className="mt-7 max-w-md text-base leading-[1.65] text-body sm:text-lg">
            Three books with QR audio to help you understand real English and speak it with
            confidence.
          </p>
          <Button
            asChild
            size="lg"
            className="group mt-9 h-12 rounded-full px-7 text-sm font-semibold"
          >
            <Link to="/" hash="books">
              Shop the Series
              <ArrowRight
                className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="ambient-glow absolute -inset-x-[4%] -inset-y-[10%]" />
          <CoverFan linked priority className="relative mx-auto w-full max-w-xl" />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { currency, add } = useStore();
  const isBundle = product.level === "A1–B1";

  return (
    <article className="group relative flex flex-col rounded-2xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-4 has-[a:focus-visible]:ring-offset-background">
      <div className="flex aspect-[5/4] items-center justify-center rounded-2xl bg-plinth">
        <ProductArt
          product={product}
          className={cn(
            "transition-transform duration-300 ease-out group-hover:-translate-y-1.5",
            isBundle ? "max-w-[80%]" : "w-[44%]",
          )}
        />
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <LevelLabel level={product.level} name={product.levelName} />
        <h3 className="mt-3 font-display text-xl leading-tight font-semibold tracking-[-0.01em] text-balance">
          <Link
            to="/books/$slug"
            params={{ slug: product.slug }}
            className="transition-colors duration-300 after:absolute after:inset-0 group-hover:text-teal focus-visible:outline-hidden"
          >
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-[1.65] text-body">{product.blurb}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="text-sm font-semibold tabular-nums" data-testid={`price-${product.id}`}>
            {formatPrice(product.price[currency], currency)}
          </p>
          <button
            type="button"
            onClick={() => add(product.id)}
            aria-label={`Add ${product.title} to cart`}
            className="relative z-10 inline-flex h-9 cursor-pointer items-center rounded-full border border-ink/15 px-4 text-xs font-semibold text-ink transition-colors duration-300 ease-out hover:border-teal hover:bg-teal hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

function Bookshop() {
  return (
    <section id="books" className={cn(CONTAINER, "py-24 lg:py-28")}>
      <Eyebrow>01 / The Bookshop</Eyebrow>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          Find your starting point.
        </h2>
        <p className="text-sm leading-[1.65] text-body">
          Choose your level or get the full series.
        </p>
      </div>
      <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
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
    <section id="audio" className="bg-sand">
      <div className={cn(CONTAINER, "py-24 lg:py-28")}>
        <Eyebrow>02 / The Audio Companion</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            Scan · Listen · Speak
          </h2>
          <p className="text-sm leading-[1.65] text-body">
            No app needed. Audio comes with every book.
          </p>
        </div>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-14">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <div className="flex items-center gap-3">
                <step.icon className="size-5 text-teal" strokeWidth={1.5} aria-hidden="true" />
                <span className="eyebrow text-stone">0{index + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.01em]">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-[1.65] text-body">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link
          to="/"
          search={{ t: DEMO_TRACK }}
          className="group mt-14 inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-ink underline decoration-ink/25 decoration-1 underline-offset-[6px] transition-colors duration-300 ease-out hover:text-teal hover:decoration-teal focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-sand focus-visible:outline-hidden"
        >
          Try demo audio
          <ArrowRight
            className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section id="about" className={cn(CONTAINER, "py-24 lg:py-28")}>
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <img
          src="/images/author-desk.jpg"
          alt="An open notebook, a pen and headphones on a sunlit wooden desk"
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full rounded-lg bg-sand object-cover"
        />
        <div>
          <Eyebrow>03 / About the Author</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
            From the author
          </h2>
          <p className="mt-6 max-w-lg text-base leading-[1.65] text-body">
            TalkFirst is for learners who can read English but want more practice speaking it. Each
            lesson gives you a conversation to listen to and phrases to try out loud.
          </p>
          <p className="mt-6 font-display text-xl font-semibold text-teal italic">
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
    <section id="videos" className={cn(CONTAINER, "pb-24 lg:pb-28")}>
      <Eyebrow>04 / Watch &amp; Practice</Eyebrow>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
        Latest videos
      </h2>
      <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((video) => (
          <article key={video.title} className="group">
            <div className="relative overflow-hidden rounded-lg bg-sand transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-card">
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
                className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/35 backdrop-blur-md"
              >
                <Play className="size-3.5 translate-x-px fill-current" />
              </span>
              <span className="absolute right-3 bottom-3 rounded-full bg-ink/35 px-2 py-1 text-[0.6875rem] leading-none font-medium text-white tabular-nums backdrop-blur-md">
                {video.duration}
              </span>
            </div>
            <LevelLabel level={video.level} name={video.topic} className="mt-4" />
            <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.01em]">
              {video.title}
            </h3>
          </article>
        ))}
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
