import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import SizePicker, { type SizeOption } from "./SizePicker";

/* ------------------------------------------------------------------
   MERCH + GIVEAWAY CONFIG: everything Arthur needs to fill in lives here.
   Anything still marked TODO shows a "coming soon" placeholder on the page.
   ------------------------------------------------------------------ */

const SHIRT_NAME = "Serafim Dog Training Tee"; // TODO: final shirt name
const SHIRT_DESCRIPTION =
  "The first official Serafim Dog Training shirt. Every shirt you buy also enters you in the giveaway below."; // TODO: fabric, fit, color
const SHIRT_PRICE: number | null = null; // TODO: price in USD, e.g. 35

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

// Giveaway
const PRIZE = "Prize to be announced"; // TODO: e.g. a private training session with Arthur
const PRIZE_VALUE = "TBD"; // TODO: approximate retail value, e.g. "$300"
const GIVEAWAY_START = "TBD"; // TODO: e.g. "December 15, 2026 at 12:00 AM Central Time"
const GIVEAWAY_END = "TBD"; // TODO: e.g. "January 15, 2027 at 11:59 PM Central Time"
const DRAWING_DATE = "TBD"; // TODO: e.g. "January 17, 2027"
const DRAWING_WHERE = "live on Instagram and YouTube"; // TODO: confirm

// Entries per shirt bought. Shirts from separate orders with the same email add up.
const ENTRIES_PER_SHIRT = 3;
// Example rows shown under the buy button.
const ENTRY_EXAMPLES = [1, 2, 3].map((n) => ({
  shirts: `${n} ${n === 1 ? "shirt" : "shirts"}`,
  entries: n * ENTRIES_PER_SHIRT,
}));

// Free entry ("No purchase necessary"). Link to the Google Form.
const FREE_ENTRY_URL = ""; // TODO: Google Form link
// Each free entry form submission is worth exactly what one shirt is worth,
// and people can submit more than once, so buying never improves anyone's odds.
const FREE_ENTRY_ENTRIES = ENTRIES_PER_SHIRT;

// Flip to true once a lawyer has reviewed the official rules below.
// While false, the rules show a "Draft" banner and the page is hidden from Google.
const RULES_REVIEWED = false;

/* ------------------------------------------------------------------ */

const SPONSOR = "Serafim K9 LLC, Austin, Texas";

// Drop photos at these paths and they replace the placeholders on the next build.
const PHOTOS = [
  { src: "/images/merch/shirt-front.jpg", alt: `${SHIRT_NAME}, front` },
  { src: "/images/merch/shirt-back.jpg", alt: `${SHIRT_NAME}, back` },
].map((p) => ({
  ...p,
  exists: existsSync(path.join(process.cwd(), "public", p.src)),
}));

export const metadata: Metadata = {
  title: "Merch + Giveaway",
  description:
    "Get the first official Serafim Dog Training shirt and enter the giveaway. No purchase necessary.",
  alternates: { canonical: "https://www.serafimdogtraining.com/merch" },
  openGraph: {
    title: "Serafim Dog Training Merch + Giveaway",
    description:
      "Get the first official Serafim Dog Training shirt and enter the giveaway. No purchase necessary.",
    url: "https://www.serafimdogtraining.com/merch",
  },
  robots: { index: RULES_REVIEWED, follow: RULES_REVIEWED },
};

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

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold-dark text-xs uppercase tracking-[0.28em] font-medium mb-4">
      {children}
    </p>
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
              <SectionLabel>Official Merch · Limited Run</SectionLabel>
              <h1 className="font-display text-4xl md:text-5xl text-forest font-medium leading-[1.05] tracking-tight mb-4">
                {SHIRT_NAME}
              </h1>
              <p className="text-2xl font-display text-forest mb-6">
                {SHIRT_PRICE !== null ? `$${SHIRT_PRICE}` : "Price coming soon"}
              </p>
              <p className="text-charcoal-light font-light text-lg leading-relaxed mb-8">
                {SHIRT_DESCRIPTION}
              </p>

              <SizePicker sizes={SIZES} />

              <div className="mt-10 border-t border-offwhite-soft pt-6">
                <p className="text-sm font-semibold text-forest mb-3">
                  Every shirt earns {ENTRIES_PER_SHIRT} giveaway entries
                </p>
                <ul className="space-y-2">
                  {ENTRY_EXAMPLES.map((t) => (
                    <li
                      key={t.shirts}
                      className="flex items-center justify-between text-sm text-charcoal-light font-light border-b border-offwhite-soft pb-2"
                    >
                      <span>{t.shirts}</span>
                      <span className="font-semibold text-forest">
                        {t.entries} entries
                      </span>
                    </li>
                  ))}
                  <li className="text-sm text-charcoal-muted font-light pt-1">
                    And so on: {ENTRIES_PER_SHIRT} more for every extra shirt.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Giveaway */}
      <section className="bg-forest py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-4">
            The Giveaway
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-white font-medium leading-tight mb-6">
            {PRIZE}
          </h2>
          <p className="text-white/75 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Entries close {GIVEAWAY_END}. I&apos;ll draw the winner {DRAWING_WHERE}{" "}
            on {DRAWING_DATE}, so you can watch it happen.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-12">
            {[
              {
                title: "Buy a shirt",
                body: `Every shirt earns ${ENTRIES_PER_SHIRT} entries automatically. No extra steps.`,
              },
              {
                title: "Or enter free",
                body: `No purchase necessary. Each free entry form gives you ${FREE_ENTRY_ENTRIES} entries, the same as one shirt, and you can send it more than once.`,
              },
              {
                title: "Watch the live drawing",
                body: `The winner is picked at random ${DRAWING_WHERE} and contacted by email.`,
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="bg-forest-card border border-white/10 rounded-sm p-6"
              >
                <p className="font-display text-gold text-3xl mb-2">{i + 1}</p>
                <p className="text-white font-semibold mb-2">{step.title}</p>
                <p className="text-white/70 font-light text-sm leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          {FREE_ENTRY_URL ? (
            <a
              href={FREE_ENTRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm tracking-wide px-8 py-4 border border-gold text-gold hover:bg-gold hover:text-forest transition-colors duration-200 font-semibold rounded-sm"
            >
              Enter for free
            </a>
          ) : (
            <span className="inline-block text-sm tracking-wide px-8 py-4 border border-gold/40 text-gold/50 font-semibold rounded-sm cursor-not-allowed">
              Free entry form opens soon
            </span>
          )}
          <p className="text-white/50 text-xs font-light mt-4 tracking-wide">
            No purchase necessary. See the official rules below.
          </p>
        </div>
      </section>

      {/* 3. Official rules */}
      <section id="rules" className="bg-offwhite py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          {!RULES_REVIEWED && (
            <div className="mb-8 rounded-sm border border-gold bg-gold/10 px-5 py-4 text-sm text-forest">
              <strong>Draft.</strong> These rules are a starting draft and have
              not been reviewed by a lawyer yet.
            </div>
          )}

          <SectionLabel>Official Rules</SectionLabel>
          <h2 className="font-display text-3xl md:text-4xl text-forest font-medium leading-tight mb-8">
            Serafim Merch Giveaway
          </h2>

          <div className="space-y-6 text-[15px] font-light leading-relaxed text-charcoal-light">
            <p className="font-semibold text-forest">
              NO PURCHASE NECESSARY TO ENTER OR WIN. A PURCHASE WILL NOT
              INCREASE YOUR CHANCES OF WINNING. VOID WHERE PROHIBITED.
            </p>

            <Rule title="1. Sponsor">
              This giveaway is run by {SPONSOR} (&ldquo;Sponsor&rdquo;).
            </Rule>

            <Rule title="2. Eligibility">
              Open to legal residents of the 50 United States and the District
              of Columbia who are 18 or older at the time of entry. Employees of
              Sponsor and their immediate family members are not eligible.
            </Rule>

            <Rule title="3. Entry period">
              The giveaway starts {GIVEAWAY_START} and ends {GIVEAWAY_END}.
              Entries received after the end time will not count.
            </Rule>

            <Rule title="4. How to enter">
              <span className="block mb-2">
                <strong className="font-semibold">With a purchase:</strong>{" "}
                each shirt bought on this page during the entry period earns{" "}
                {ENTRIES_PER_SHIRT} entries (for example, 2 shirts earn{" "}
                {2 * ENTRIES_PER_SHIRT} entries). Shirts bought in separate
                orders with the same email address are added together.
              </span>
              <span className="block">
                <strong className="font-semibold">Without a purchase:</strong>{" "}
                fill out the free entry form linked on this page during the entry
                period. Each completed form earns {FREE_ENTRY_ENTRIES} entries,
                the same as buying one shirt. You may submit the form more than
                once, and each complete submission counts. Free entries have the
                same chance of winning as purchase entries.
              </span>
            </Rule>

            <Rule title="5. Prize">
              One winner will receive: {PRIZE}. Approximate retail value:{" "}
              {PRIZE_VALUE}. The prize cannot be transferred or exchanged for
              cash. Any taxes on the prize are the winner&apos;s responsibility.
            </Rule>

            <Rule title="6. Drawing and odds">
              One winner will be selected by random drawing from all eligible
              entries on {DRAWING_DATE}, {DRAWING_WHERE}. Odds of winning depend
              on the number of eligible entries received.
            </Rule>

            <Rule title="7. Winner notification">
              The winner will be contacted by email within 48 hours of the
              drawing and must reply within 7 days to claim the prize. If the
              winner does not respond or is not eligible, an alternate winner
              will be drawn.
            </Rule>

            <Rule title="8. General">
              By entering, you agree to these rules. Sponsor may use the
              winner&apos;s first name and city to announce the result. Entry
              information is used only to run this giveaway, as described in our{" "}
              <a href="/privacy-policy" className="underline text-forest">
                privacy policy
              </a>
              .
            </Rule>

            <Rule title="9. Platforms">
              This giveaway is in no way sponsored, endorsed, administered by, or
              associated with Instagram, Facebook, Meta, YouTube, or TikTok.
            </Rule>
          </div>
        </div>
      </section>
    </>
  );
}

function Rule({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-semibold text-forest mb-1">{title}</h3>
      <p>{children}</p>
    </div>
  );
}
