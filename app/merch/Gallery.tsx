"use client";

import Image from "next/image";
import { useState } from "react";

export type GalleryPhoto = { src: string; alt: string };

export default function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState(0);
  const main = photos[active];

  return (
    <div>
      <div className="relative overflow-hidden rounded-sm aspect-[4/5] shadow-xl bg-white">
        <Image
          key={main.src}
          src={main.src}
          alt={main.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={active === 0}
        />
      </div>
      {photos.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mt-3">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo: ${p.alt}`}
              aria-pressed={i === active}
              className={`relative overflow-hidden rounded-sm aspect-square bg-white border-2 transition-colors ${
                i === active
                  ? "border-gold"
                  : "border-transparent hover:border-forest/30"
              }`}
            >
              <Image
                src={p.src}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 25vw, 8vw"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
