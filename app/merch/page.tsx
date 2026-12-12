import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SizePicker, { type SizeOption } from "./SizePicker";

/* ------------------------------------------------------------------
   MERCH CONFIG: everything Arthur needs to fill in lives here.
   Anything still marked TODO shows a "coming soon" placeholder on the page.
   ------------------------------------------------------------------ */

const SHIRT_NAME = "Serafim Dog Training Tee"; // TODO: final shirt name
const SHIRT_DESCRIPTION =
  "The first official Serafim Dog Training shirt."; // TODO: fabric, fit, color
const SHIRT_PRICE: number | null = 50; // PROPOSED: $50, waiting on Arthur's OK
// PROPOSED: shipping is free (set the Stripe shipping rate to $0), waiting on Arthur's OK
const FREE_SHIPPING = true;

// One Stripe Payment Link per size. Create them in Stripe → Payment Links,
// then paste each URL here. Leave "" until the link exists.
// Set soldOut: true to grey out a size when it runs out.
const SIZES: SizeOption[] = [
  { size: "S", href: "" }, // TODO: Stripe Payment Link for Small
  { size: "M", href: "" }, // TODO: Stripe Payment Link for Medium
  { size: "L", href: "" }, // TODO: Stripe Payment Link for Large
  { size: "XL", href: "" }, // TODO: Stripe Payment Link for XL
  { size: "2XL", href: "" }, // TODO: Stripe Payment Link for 2XL
];

// Flip to true when the page is ready to go public. While false, the page
// is hidden from Google (it can still be opened by its address).
const IS_LIVE = false;

/* ------------------------------------------------------------------ */

const ACADEMY_PRICE_NOTE = "$20 / month after your free month · Cancel anytime";

// Drop photos at these paths and they replace the placeholders on the next build.
const PHOTOS = [
  { src: "/images/merch/shirt-front.jpg", alt: `${SHIRT_NAME}, front` },
  { src: "/images/merch/shirt-back.jpg", alt: `${SHIRT_NAME}, back` },
].map((p) => ({
  ...p,
  exists: existsSync(path.join(process.cwd(), "public", p.src)),
}));

const DESCRIPTION =
  "The first official Serafim Dog Training shirt. Every order comes with a free month of Serafim Handler Academy.";

export const metadata: Metadata = {
  title: "Merch",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.serafimdogtraining.com/merch" },
  openGraph: {
    title: "Serafim Dog Training Merch",
    description: DESCRIPTION,
    url: "https://www.serafimdogtraining.com/merch",
  },
  robots: { index: IS_LIVE, follow: IS_LIVE },
};

const academyIncludes = [
  {
    title: "Foundation to advanced training tracks",
    body: "A full curriculum from day-one foundations through advanced obedience and real-world reliability.",
  },
  {
    title: "Weekly live Q&As",
    body: "Bring your dog, your video and your questions. You get answers from me directly.",
  },
  {
    title: "Real-world training library",
    body: "Actual sessions in public, around distractions, on leash and off.",
  },
];

const steps = [
  {
    title: "Buy your shirt",
    body: "Pick your size and check out securely with Stripe.",
  },
  {
    title: "Get your code",
    body: "Your free-month code shows on the order confirmation page right after you pay.",
  },
  {
    title: "Join the Academy",
    body: "Enter the code when you join Serafim Handler Academy, and your first month is free.",
  },
];

function ShirtPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-offwhite-soft border-2 border-dashed border-forest/25">
      <svg
        viewBox="0 0 64 64"
        className="w-24 h-24 text-forest/30"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 6 L10 12 L4 26 L14 30 L16 24 L16 58 L48 58 L48 24 L50 30 L60 26 L54 12 L42 6 C40 11 36 14 32 14 C28 14 24 11 22 6 Z" />
      </svg>
      <p className="text-xs uppercase tracking-[0.22em] font-semibold text-forest/50">
        {label}
      </p>
    </div>
  );
}

export default function MerchPage() {
  const [mainPhoto, ...otherPhotos] = PHOTOS;

  return (
    <>
      {/* 1. Shirt + buy */}
      <section className="bg-offwhite pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Photos */}
            <div>
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-xl bg-white">
                {mainPhoto.exists ? (
                  <Image
                    src={mainPhoto.src}
                    alt={mainPhoto.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <ShirtPlaceholder label="Shirt photo coming soon" />
                )}
              </div>
              {otherPhotos.length > 0 && (
                <div className="grid grid-cols-3 gap-3 mt-3">
                  {otherPhotos.map((p) => (
                    <div
                      key={p.src}
                      className="relative overflow-hidden rounded-sm aspect-square bg-white"
                    >
                      {p.exists ? (
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 33vw, 16vw"
                        />
                      ) : (
                        <ShirtPlaceholder label="Back" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <p className="text-gold-dark text-xs uppercase tracking-[0.28em] font-medium mb-4">
                Official Merch · Limited Run
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-forest font-medium leading-[1.05] tracking-tight mb-4">
                {SHIRT_NAME}
              </h1>
              <p className="text-2xl font-display text-forest mb-6">
                {SHIRT_PRICE !== null ? `$${SHIRT_PRICE}` : "Price coming soon"}
                {FREE_SHIPPING && (
                  <span className="ml-3 align-middle text-sm font-sans font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Free shipping
                  </span>
                )}
              </p>
              <p className="text-charcoal-light font-light text-lg leading-relaxed mb-6">
                {SHIRT_DESCRIPTION}
              </p>

              {/* Perk callout */}
              <div className="mb-8 rounded-sm border border-gold bg-gold/10 px-5 py-4">
                <p className="text-forest font-semibold">
                  Every order comes with a free month of Serafim Handler Academy
                </p>
                <p className="text-sm text-charcoal-light font-light mt-1">
                  Your code shows on the order confirmation right after checkout.{" "}
                  <a href="#academy" className="underline text-forest">
                    How it works
                  </a>
                </p>
              </div>

              <SizePicker sizes={SIZES} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. The perk */}
      <section id="academy" className="bg-forest py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-4">
              Included with every order
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-white font-medium leading-tight mb-6">
              A free month inside Serafim Handler Academy
            </h2>
            <p className="text-white/75 font-light text-lg leading-relaxed max-w-2xl mx-auto">
              Train your dog alongside me and a community of serious handlers,
              with structured training and direct access to me every week.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            {academyIncludes.map((item) => (
              <div
                key={item.title}
                className="bg-forest-card border border-white/10 rounded-sm p-6"
              >
                <p className="text-white font-semibold mb-2">{item.title}</p>
                <p className="text-white/70 font-light text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium">
              How to claim it
            </p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {steps.map((step, i) => (
              <li key={step.title} className="text-center px-4">
                <p className="font-display text-gold text-4xl mb-2">{i + 1}</p>
                <p className="text-white font-semibold mb-2">{step.title}</p>
                <p className="text-white/70 font-light text-sm leading-relaxed">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="text-center">
            <Link
              href="/community"
              className="inline-block text-sm tracking-wide px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-forest transition-colors duration-200 font-semibold rounded-sm"
            >
              See what&apos;s inside the Academy
            </Link>
            <p className="text-white/50 text-xs font-light mt-4 tracking-wide">
              {ACADEMY_PRICE_NOTE}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
