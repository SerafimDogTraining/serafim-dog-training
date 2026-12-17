"use client";

import { useState } from "react";

export type SizeOption = {
  size: string;
  /** Stripe Payment Link for this size. Empty string = not set up yet. */
  href: string;
  soldOut?: boolean;
};

type SizePickerProps = {
  sizes: SizeOption[];
};

/**
 * Size buttons + a buy button that sends the buyer to the Stripe Payment
 * Link for the size they picked. Each Payment Link sells one shirt per
 * checkout, so its payment limit matches the stock for that size.
 */
export default function SizePicker({ sizes }: SizePickerProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const current = sizes.find((s) => s.size === selected);
  const checkoutReady = sizes.some((s) => s.href);

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.22em] font-semibold text-forest mb-3">
        Choose your size
      </p>
      <p className="text-sm font-light text-charcoal-muted -mt-1 mb-3">
        Fit: the model in the photos is 6&apos;2&quot; and 180 lbs, wearing a size L.
      </p>

      <div className="flex flex-wrap gap-2 mb-6" role="radiogroup" aria-label="Shirt size">
        {sizes.map(({ size, soldOut }) => {
          const isSelected = selected === size;
          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={soldOut}
              onClick={() => setSelected(size)}
              className={`min-w-[56px] px-4 py-3 rounded-sm border text-sm font-semibold tracking-wide transition-colors duration-150 ${
                soldOut
                  ? "border-offwhite-soft text-charcoal-muted/50 line-through cursor-not-allowed"
                  : isSelected
                    ? "border-forest bg-forest text-white"
                    : "border-forest/30 bg-white text-forest hover:border-forest"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>

      {current?.href ? (
        <a
          href={current.href}
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm px-10 py-4 text-[15px] font-semibold tracking-wide bg-gold text-forest hover:bg-gold-light transition-colors duration-200"
        >
          Buy in size {current.size}
        </a>
      ) : (
        <button
          type="button"
          disabled
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-sm px-10 py-4 text-[15px] font-semibold tracking-wide bg-gold/40 text-forest/60 cursor-not-allowed"
        >
          {!checkoutReady
            ? "Checkout opens soon"
            : selected
              ? "Checkout opens soon"
              : "Pick a size to continue"}
        </button>
      )}

      <p className="text-sm font-light text-charcoal-muted mt-4 leading-relaxed">
        Each checkout on the secure Stripe page is one shirt. Want more than
        one? Check out once for each shirt.
      </p>
    </div>
  );
}
