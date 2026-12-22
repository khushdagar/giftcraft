'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';
import type { HeroSlide } from '@/lib/home-hero';

// Backdrop shown behind each photo while it loads.
const SLIDE_BG = [
  'linear-gradient(135deg, #222222 0%, #111111 20%, #000000 50%, #111111 80%, #222222 100%)',
  'linear-gradient(135deg, #3D000F 0%, #800020 50%, #B04057 100%)',
  'linear-gradient(135deg, #000000 0%, #800020 50%, #B04057 100%)',
];

/**
 * Homepage hero. Slides come from /admin/settings/hero (see lib/home-hero.ts),
 * already filtered to the ones live today, so the banner follows the season.
 * Slide 1 carries the page's only H1; the others render as H2 when shown.
 */
export function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [slide, setSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || slides.length < 2) return;
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reduceMotion, slides.length]);

  const current = slides[slide] ?? slides[0];
  if (!current) return null;
  const Heading = slide === 0 ? 'h1' : 'h2';
  const ctas = [current.primaryCta, current.secondaryCta].filter((c) => c.label && c.href);

  return (
    <section aria-label="Corporate gifting highlights" className="relative min-h-[540px] py-20 md:h-[600px] md:py-0 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              slide === i ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ background: SLIDE_BG[i % SLIDE_BG.length] }}
          >
            {/* Art direction: phones get the portrait crop when one is set,
                tablets and up the wide one. A <picture> means the browser
                downloads only the matching file. */}
            <picture>
              {s.mobileImage && <source media="(max-width: 767px)" srcSet={s.mobileImage} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={s.alt}
                // First slide is the LCP — load it eagerly at high priority
                // instead of lazily discovering it.
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 pb-14 md:pb-0">
        {current.eyebrow && (
          <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-[#DED7CA] mb-4">
            {current.eyebrow}
          </p>
        )}
        <Heading className="text-4xl sm:text-5xl md:text-6xl text-white mb-4 leading-tight whitespace-pre-line font-serif font-normal">
          {current.title}
        </Heading>
        {current.description && (
          <p className="text-lg md:text-xl text-white/80 mb-8">{current.description}</p>
        )}
        {ctas.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
            {ctas.map((c, i) => (
              <Link
                key={c.href + c.label}
                href={c.href}
                prefetch={i === 0 ? undefined : false}
                className={
                  i === 0
                    ? 'w-full sm:w-auto text-center px-8 py-4 border-2 border-[#800020] bg-[#800020] text-white rounded-full font-semibold hover:bg-transparent hover:border-white hover:text-white transition'
                    : 'w-full sm:w-auto text-center px-8 py-4 border-2 border-white bg-white text-[#222222] rounded-full font-semibold hover:bg-transparent hover:border-white hover:text-white transition'
                }
              >
                {c.label}
              </Link>
            ))}
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`transition-all ${
                slide === i ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/40'
              } rounded-full`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
