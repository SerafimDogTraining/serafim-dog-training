import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Gallery, { type GalleryPhoto } from "./Gallery";
import Link from "next/link";
import SizePicker, { type SizeOption } from "./SizePicker";
import LaunchGate from "./LaunchGate";

/* ------------------------------------------------------------------
   MERCH CONFIG: everything Arthur needs to fill in lives here.
   Anything still marked TODO shows a "coming soon" placeholder on the page.
   ------------------------------------------------------------------ */

const SHIRT_NAME = "Korra & Iroh Tee";
const SHIRT_DESCRIPTION =
  "The first official Korra and Iroh merch."; // TODO: fabric, fit, color
const SHIRT_PRICE: number | null = 50; // Approved by Arthur Dec 17; Texas sales tax is added at Stripe checkout
// Free shipping, approved by Arthur Dec 17
const FREE_SHIPPING = true;

// One Stripe Payment Link per size. Create them in Stripe → Payment Links,
// then paste each URL here. Leave "" until the link exists.
// Set soldOut: true to grey out a size when it runs out.
const SIZES: SizeOption[] = [
  // Stock for sale (35 shirts; Arthur keeps one M, three L, one XL): set each Stripe link's payment limit to these.
  // One shirt per checkout; each link stops selling at its stock cap.
  { size: "S", href: "https://buy.stripe.com/4gM14ndaS6Upcie5OjgrS0X" }, // 5 in stock
  { size: "M", href: "https://buy.stripe.com/8x25kD0o66Up962ccHgrS0Y" }, // 12 in stock
  { size: "L", href: "https://buy.stripe.com/3cI00jgn492xeqmccHgrS0Z" }, // 7 in stock
  { size: "XL", href: "https://buy.stripe.com/9B6bJ14Em5Ql6XUgsXgrS10" }, // 11 in stock
];

// Flip to true when the page is ready to go public. While false, the page
// is hidden from Google (it can still be opened by its address).
const IS_LIVE = false;

// Drop time: the size buttons appear on their own at this moment (no redeploy).
// Sunday, Dec 20, 2026 at 12:00 PM Central (CST = UTC-6).
const LAUNCH_AT = "2026-12-20T12:00:00-06:00";
const LAUNCH_LABEL = "Sunday, Dec 20 at 12 PM CST";

/* ------------------------------------------------------------------ */

const ACADEMY_PRICE_NOTE = "$20 / month after your free month · Cancel anytime";

// Shirt photos, in gallery order. The first one is the main photo.
// Any file missing from public/ is skipped; with none, a placeholder shows.
const PHOTOS: GalleryPhoto[] = [
  { src: "/images/merch/shirt-hanger-front.jpg", alt: `${SHIRT_NAME}, on a hanger, front` },
  { src: "/images/merch/shirt-hanger-back.jpg", alt: `${SHIRT_NAME}, on a hanger, back` },
  { src: "/images/merch/shirt-front.jpg", alt: `${SHIRT_NAME}, worn, front` },
  { src: "/images/merch/shirt-back.jpg", alt: `${SHIRT_NAME}, worn, back` },
  { src: "/images/merch/shirt-front-print.jpg", alt: `${SHIRT_NAME}, front print close-up` },
  { src: "/images/merch/shirt-back-print.jpg", alt: `${SHIRT_NAME}, back print close-up` },
  { src: "/images/merch/shirt-side-left.jpg", alt: `${SHIRT_NAME}, side view` },
  { src: "/images/merch/shirt-side-right.jpg", alt: `${SHIRT_NAME}, other side view` },
  { src: "/images/merch/shirt-front-wide.jpg", alt: `${SHIRT_NAME}, front, full view` },
].filter((p) => existsSync(path.join(process.cwd(), "public", p.src)));

const DESCRIPTION =
  "The first official Korra and Iroh merch. Every order comes with a free month of Simplified Handler Academy.";

export const metadata: Metadata = {
  title: "Korra & Iroh Merch",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.simplifieddogtraining.com/merch" },
  openGraph: {
    title: "Korra & Iroh Merch",
    description: DESCRIPTION,
    url: "https://www.simplifieddogtraining.com/merch",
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
    body: "Enter the code when you join Simplified Handler Academy, and your first month is free.",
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
  return (
    <>
      {/* 1. Shirt + buy */}
      <section className="bg-offwhite pt-32 md:pt-40 pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Photos */}
            {PHOTOS.length > 0 ? (
              <Gallery photos={PHOTOS} />
            ) : (
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-xl bg-white">
                <ShirtPlaceholder label="Shirt photo coming soon" />
              </div>
            )}

            {/* Details */}
            <div>
              <p className="text-gold-dark text-xs uppercase tracking-[0.28em] font-medium mb-4">
                First Official Merch · Limited Run
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-forest font-medium leading-[1.05] tracking-tight mb-4">
                {SHIRT_NAME}
              </h1>
              <p className="text-2xl font-display text-forest mb-6">
                {SHIRT_PRICE !== null ? `$${SHIRT_PRICE}` : "Price coming soon"}
                {FREE_SHIPPING && (
                  <span className="ml-3 align-middle text-sm font-sans font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Plus sales tax · Free shipping
                  </span>
                )}
              </p>
              <p className="text-charcoal-light font-light text-lg leading-relaxed mb-6">
                {SHIRT_DESCRIPTION}
              </p>

              {/* Perk callout */}
              <div className="mb-8 rounded-sm border border-gold bg-gold/10 px-5 py-4">
                <p className="text-forest font-semibold">
                  Every order comes with a free month of Simplified Handler Academy
                </p>
                <p className="text-sm text-charcoal-light font-light mt-1">
                  Your code shows on the order confirmation right after checkout.{" "}
                  <a href="#academy" className="underline text-forest">
                    How it works
                  </a>
                </p>
              </div>

              <p className="text-sm font-light text-charcoal-muted mb-6">
                Fit: the model in the photos is 6&apos;2&quot; and 180 lbs, wearing a size L.
              </p>

              <LaunchGate launchAt={LAUNCH_AT} launchLabel={LAUNCH_LABEL}>
                <SizePicker sizes={SIZES} />
              </LaunchGate>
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
              A free month inside Simplified Handler Academy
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
