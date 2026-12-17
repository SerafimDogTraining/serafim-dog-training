import Link from "next/link";

/* Header and footer used only on /merch, so the shirt page carries the
   Korra & Iroh name instead of the Serafim Dog Training brand. */

export const MERCH_BRAND = "Korra & Iroh";

export function MerchHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-offwhite-soft">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center">
        <Link
          href="/merch"
          className="font-display text-2xl font-semibold tracking-wide text-forest hover:text-gold transition-colors duration-200"
        >
          {MERCH_BRAND}
        </Link>
      </div>
    </header>
  );
}

const legalLinks = [
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

export function MerchFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest text-white">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <div className="font-display text-xl font-semibold text-white">
            {MERCH_BRAND}
          </div>
          <p className="text-xs text-white/40 mt-1">
            © {year} {MERCH_BRAND}. All rights reserved.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-sm text-white/60 hover:text-gold transition-colors duration-200"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
