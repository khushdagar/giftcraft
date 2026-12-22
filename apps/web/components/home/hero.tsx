'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useReducedMotion } from 'framer-motion';

export function HomeHero() {
  const [slide, setSlide] = useState(0);

  const reduceMotion = useReducedMotion();

  // SEO copy (Dec 2026). Slide 1 carries the page's only H1; the others
  // render as H2 when shown.
  const slides = [
    {
      subtitle: 'For HR, Admin & Procurement Teams',
      title: 'Customised Corporate Gifts\nin Bulk, Branded and Delivered.',
      desc: 'Order corporate gifts with logo from 500+ products. Branding is included, and you pay only after you approve the mockup.',
      alt: 'Customised corporate gift box with a branded hoodie, steel bottle and chocolates',
      bg: 'linear-gradient(135deg, #222222 0%, #111111 20%, #000000 50%, #111111 80%, #222222 100%)',
      image: '/home-banners/Banners-01.jpg',
      mobileImage: '/home-banners/mobile-1.jpg',
      ctas: [
        { href: '/curated-packs', label: 'Explore Gift Collections' },
        { href: '/catalog', label: 'Browse Catalog' },
      ],
    },
    {
      subtitle: 'Curated Corporate Gift Sets',
      title: 'Corporate Gift Hampers,\nReady for Your Logo.',
      desc: 'Hand-picked packs for new joiners, clients, festivals and team milestones, starting under ₹500 a pack.',
      alt: 'Corporate gift box with chocolates, a gift tin and marigold decor',
      bg: 'linear-gradient(135deg, #3D000F 0%, #800020 50%, #B04057 100%)',
      image: '/home-banners/Banners-02.jpg',
      mobileImage: '/home-banners/mobile-2.jpg',
      ctas: [
        { href: '/curated-packs', label: 'Explore Gift Collections' },
        { href: '/box', label: 'Build Your Own Gift Pack' },
      ],
    },
    {
      subtitle: 'Customised Hampers',
      title: 'Build a Hamper\nAround Your Budget.',
      desc: 'Add the items you want, set the quantity and watch the per-pack price update as you go, with GST shown before you order.',
      alt: 'Corporate gift box tied with a satin ribbon on a burgundy backdrop',
      bg: 'linear-gradient(135deg, #000000 0%, #800020 50%, #B04057 100%)',
      image: '/home-banners/Banners-03.jpg',
      mobileImage: '/home-banners/mobile-3.jpg',
      ctas: [
        { href: '/box', label: 'Build Your Own Gift Pack' },
        { href: '/catalog', label: 'Browse Catalog' },
      ],
    },
  ];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reduceMotion, slides.length]);

  return (
    <section aria-label="Corporate gifting highlights" className="relative min-h-[540px] py-20 md:h-[600px] md:py-0 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              slide === i ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ background: s.bg }}
          >
            {/* Art direction: phones get the portrait crop, tablets and up the
                wide one. A <picture> (rather than two next/image layers toggled
                with md:hidden) means the browser downloads only the matching
                file — the hidden one would still be fetched. next/image adds
                nothing here anyway: images are served unoptimized (see
                next.config.js), so this renders the same <img> either way. */}
            <picture>
              <source media="(max-width: 767px)" srcSet={s.mobileImage} />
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
        {(() => {
          const current = slides[slide] ?? slides[0]!;
          const Heading = slide === 0 ? 'h1' : 'h2';
          const [primary, secondary] = current.ctas;
          return (
            <>
              <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-[#DED7CA] mb-4">
                {current.subtitle}
              </p>
              <Heading className="text-4xl sm:text-5xl md:text-6xl text-white mb-4 leading-tight whitespace-pre-line font-serif font-normal">
                {current.title}
              </Heading>
              <p className="text-lg md:text-xl text-white/80 mb-8">
                {current.desc}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
                {primary && (
                  <Link href={primary.href} className="w-full sm:w-auto text-center px-8 py-4 border-2 border-[#800020] bg-[#800020] text-white rounded-full font-semibold hover:bg-transparent hover:border-white hover:text-white transition">
                    {primary.label}
                  </Link>
                )}
                {secondary && (
                  <Link href={secondary.href} prefetch={false} className="w-full sm:w-auto text-center px-8 py-4 border-2 border-white bg-white text-[#222222] rounded-full font-semibold hover:bg-transparent hover:border-white hover:text-white transition">
                    {secondary.label}
                  </Link>
                )}
              </div>
            </>
          );
        })()}
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setSlide(i)}
            className={`transition-all ${
              slide === i ? 'w-8 h-2 bg-white' : 'w-2 h-2 bg-white/40'
            } rounded-full`}
          />
        ))}
      </div>
    </section>
  );
}
