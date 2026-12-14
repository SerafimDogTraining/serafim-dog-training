import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Simplified Dog Training | Austin Dog Trainers",
  description:
    "Meet Simplified Dog Training — an Austin dog training team that trains handlers, not just dogs. Working dogs, service dogs, and behavioral rehabilitation, in person and online.",
  alternates: { canonical: "https://www.simplifieddogtraining.com/about" },
  openGraph: {
    title: "About Simplified Dog Training | Austin Dog Trainers",
    description:
      "Meet Simplified Dog Training — an Austin dog training team that trains handlers, not just dogs. Working dogs, service dogs, and behavioral rehabilitation, in person and online.",
    url: "https://www.simplifieddogtraining.com/about",
  },
};

const values = [
  {
    title: "Honesty",
    body: "If your dog isn't a good fit for a service dog role, we'll tell you. If the problem is you, we'll tell you that too.",
  },
  {
    title: "Handler Education",
    body: "Every program includes handler work. A dog that only performs for the trainer is useless to you.",
  },
  {
    title: "Custom Plans",
    body: "No template programs. Your dog's history, temperament, and your goals determine the training roadmap.",
  },
];

// Trainer cards are hidden until the trainers' names, bios and photos are in.
// Set this to true to show the Meet the Trainers section again.
const SHOW_TRAINERS = false;

// TRAINERS — placeholder cards until names, roles, bios and photos are in.
// To fill one in: set name, role and bio, put the photo in
// public/images/trainers/ (portrait, about 4:5) and set photo to its path,
// then set placeholder to false. Add or remove cards freely.
type Trainer = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  placeholder: boolean;
};

const trainers: Trainer[] = [
  {
    name: "Trainer Name",
    role: "Lead Trainer",
    bio: "Short bio coming soon: background, specialties, and the kind of dogs they love working with.",
    placeholder: true,
  },
  {
    name: "Trainer Name",
    role: "Trainer",
    bio: "Short bio coming soon: background, specialties, and the kind of dogs they love working with.",
    placeholder: true,
  },
  {
    name: "Trainer Name",
    role: "Trainer",
    bio: "Short bio coming soon: background, specialties, and the kind of dogs they love working with.",
    placeholder: true,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-forest pt-40 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-6">
                About Simplified
              </p>
              <h1 className="font-display text-5xl md:text-6xl text-white font-medium leading-tight mb-7">
                The Truth About Dog Training:{" "}
                <em className="italic font-light">It&apos;s Not About the Dog.</em>
              </h1>
              <p className="text-white/70 font-light text-lg leading-relaxed">
                Simplified Dog Training is a team of trainers based in Austin,
                TX, working with clients in person and worldwide online. We
                train the dog and the handler, so the results last.
              </p>
            </div>
            <div className="order-1 md:order-2 relative">
              <div className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-2xl">
                <Image
                  src="/images/arthur-about.jpg"
                  alt="A Simplified Dog Training session in Austin"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="hidden md:block absolute -bottom-4 -right-4 w-16 h-16 border-r-4 border-b-4 border-gold" />
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-6">
            The Approach
          </p>
          <div className="space-y-6 text-base font-light leading-relaxed text-charcoal-light">
            <p>
              After years of working with dogs across every breed, background, and
              behavior problem, we keep arriving at the same conclusion: the dog is
              rarely the problem. The dog is a mirror. What you&apos;re seeing in your
              dog — the reactivity, the disobedience, the unpredictability — is
              almost always a reflection of what&apos;s happening on the other end of the
              leash.
            </p>
            <p>
              That&apos;s not a criticism. Most owners simply haven&apos;t been taught how to
              communicate clearly with their dog. They&apos;ve been given commands without
              context, tools without technique, and advice that works in a training
              facility but falls apart the moment they&apos;re back in the real world.
              Reliable results don&apos;t come from drilling your dog — they come from
              you understanding how your dog thinks, what your dog needs, and how to
              hold that standard consistently across every environment.
            </p>
            <p>
              Every program we run is built around this. You&apos;re not dropping your dog
              off and picking up a trained version. You&apos;re learning alongside them.
              By the end, your dog listens to you — not because of us, but because
              you&apos;ve become the handler your dog needs you to be.
            </p>
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="bg-offwhite py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          {SHOW_TRAINERS && (
          <>
          <div className="max-w-2xl mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-6">
              Meet the Trainers
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-forest font-medium leading-tight mb-5">
              One method. <em className="italic font-light">A whole team behind it.</em>
            </h2>
            <p className="text-charcoal-light font-light leading-relaxed">
              Every Simplified trainer teaches the same system, so you get the
              same clear standard whichever trainer you work with.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className={`bg-white rounded-sm overflow-hidden border ${
                  t.placeholder ? "border-dashed border-offwhite-muted" : "border-offwhite-soft"
                }`}
              >
                <div className="relative aspect-[4/5] bg-offwhite-soft">
                  {t.photo ? (
                    <Image
                      src={t.photo}
                      alt={`${t.name}, ${t.role} at Simplified Dog Training`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-charcoal-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/brand/simplified-seal-forest.svg"
                        alt=""
                        className="w-20 h-20 opacity-30"
                      />
                      <span className="text-[10px] uppercase tracking-[0.22em]">
                        Photo coming soon
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-forest font-semibold">
                    {t.name}
                  </h3>
                  <p className="text-gold text-[10px] uppercase tracking-[0.22em] font-medium mt-1 mb-3">
                    {t.role}
                  </p>
                  <p className="text-charcoal-muted font-light text-sm leading-relaxed">
                    {t.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </>
          )}

          {/* Values */}
          <p className={`text-gold text-xs uppercase tracking-[0.28em] font-medium mb-6 ${SHOW_TRAINERS ? "mt-20" : ""}`}>
            How We Work
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 bg-white border border-offwhite-soft rounded-sm"
              >
                <h3 className="font-display text-lg text-forest font-semibold mb-2">
                  {v.title}
                </h3>
                <p className="text-charcoal-muted font-light text-sm leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:grid md:grid-cols-2 md:gap-16 md:items-center">
            {/* Founder note — first on mobile, second on desktop */}
            <div className="order-1 md:order-2 mb-8 md:mb-0">
              <p className="text-gold text-xs uppercase tracking-[0.28em] font-medium mb-6">
                Meet the Founder
              </p>
              <h2 className="font-display text-4xl text-forest font-medium leading-tight mb-6">
                Arthur Serafim
              </h2>
              {/* FOUNDER NOTE — draft built from the old About page. Arthur to replace with his own words. */}
              <div className="space-y-5 text-base font-light leading-relaxed text-charcoal-light">
                <p>
                  I started training dogs in 2020 and built my practice through
                  results. I trained Korra as a service dog from a puppy, and
                  that experience is what made me fall in love with dog
                  training.
                </p>
                <p>
                  Simplified is the method I built along the way, now taught by
                  a whole team of trainers. We don&apos;t just train dogs — we
                  train handlers. The relationship you build with your dog is as
                  important as any command your dog learns.
                </p>
              </div>
            </div>

            {/* Photo — second on mobile, first on desktop */}
            <div className="order-2 md:order-1 relative">
              <div className="overflow-hidden rounded-sm h-[300px] md:h-auto md:aspect-[4/5]">
                <Image
                  src="/images/arthur-korra-mountain.jpg"
                  alt="Arthur Serafim, founder of Simplified Dog Training, with Korra"
                  width={600}
                  height={800}
                  unoptimized
                  className="w-full h-full object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="hidden md:block absolute -bottom-4 -right-4 w-16 h-16 border-r-4 border-b-4 border-gold" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-white font-medium mb-3 leading-tight">
                Ready to work together?
              </h2>
              <p className="text-white/60 font-light max-w-lg">
                Book a free consult — no pressure, just an honest
                conversation about your dog.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-block text-sm tracking-wide px-8 py-4 bg-gold text-forest hover:bg-gold-light transition-colors duration-200 font-semibold shrink-0"
            >
              Book a Free Consult
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
