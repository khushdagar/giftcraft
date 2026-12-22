'use client';

import { useMemo, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cdnSrcSet, clearSrcSetOnError } from '@/lib/cdn-srcset';

// Homepage tile order set by the SEO team (Dec 2026). Listed slugs lead in
// this order; any other occasion follows in its admin order. Diwali stays in
// the first 8 so the homepage keeps a link to its landing page. Applied here
// (not just server-side) because React Query refetches /api/pack-occasions.
const HOME_OCCASION_ORDER = [
  'new-year',
  'winter-gifting',
  'client-gifting',
  'onboarding',
  'recognition-rewards',
  'farewell',
  'christmas',
  'diwali',
];
const occasionRank = (slug: string) => {
  const i = HOME_OCCASION_ORDER.indexOf(slug);
  return i === -1 ? HOME_OCCASION_ORDER.length : i;
};

export function ShopByOccasion({ initialData }: { initialData?: any[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const occasionColors: { [key: string]: string } = {
    'Diwali': 'linear-gradient(135deg, #800020 0%, #3D000F 100%)',
    'Holi': 'linear-gradient(135deg, #B04057 0%, #800020 50%, #560015 100%)',
    'Christmas & New Year': 'linear-gradient(135deg, #560015 0%, #000000 100%)',
    'Women\'s Day': 'linear-gradient(135deg, #B04057 0%, #6B001B 100%)',
    'Employee Onboarding': 'linear-gradient(135deg, #222222 0%, #800020 100%)',
    'Client Appreciation': 'linear-gradient(135deg, #3A3A3A 0%, #000000 100%)',
    'Birthday': 'linear-gradient(135deg, #800020 0%, #B04057 50%, #D9A0AB 100%)',
    'Work Anniversary': 'linear-gradient(135deg, #6B001B 0%, #222222 100%)',
    'Farewell': 'linear-gradient(135deg, #222222 0%, #5C5852 100%)',
  };

  const { data: rawOccasions, isLoading } = useQuery({
    queryKey: ['pack-occasions'],
    queryFn: async () => {
      const res = await fetch('/api/pack-occasions');
      if (!res.ok) throw new Error('Failed to fetch pack occasions');
      return res.json();
    },
    // Server-rendered on the homepage so occasion links are crawlable.
    initialData,
    staleTime: 5 * 60 * 1000,
  });

  // Stable sort: unlisted occasions keep their relative admin order.
  const occasions = useMemo(
    () =>
      [...((rawOccasions as any[] | undefined) ?? [])].sort(
        (a, b) => occasionRank(a.slug) - occasionRank(b.slug)
      ),
    [rawOccasions]
  );

  // Desktop teaser shows the first 8 (with a See All link below) — the full
  // list lives at /occasions. The mobile slider pages through everything.
  const featured = useMemo(() => (occasions ?? []).slice(0, 8), [occasions]);

  // Group into pages of 4 — each page renders as a 2x2 grid, so a swipe
  // or arrow click always moves a full "screen" of 4 cards at once.
  const pages = useMemo(() => {
    const list = occasions ?? [];
    const chunked: any[][] = [];
    for (let i = 0; i < list.length; i += 4) {
      chunked.push(list.slice(i, i + 4));
    }
    return chunked;
  }, [occasions]);

  const scrollByPage = (dir: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    if (dir === 'next') {
      // Loop to start if already on the last page.
      if (scrollLeft + clientWidth >= scrollWidth - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: clientWidth, behavior: 'smooth' });
      }
    } else {
      if (scrollLeft <= 8) {
        el.scrollTo({ left: scrollWidth, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -clientWidth, behavior: 'smooth' });
      }
    }
  };

  const renderCard = (occ: any) => (
    <Link
      key={occ.slug}
      href={`/curated-packs/occasions/${occ.slug}`}
      className="block w-full h-full aspect-[3/2] rounded-3xl overflow-hidden group cursor-pointer relative shadow-md hover:shadow-lg transition-shadow"
    >
      {occ.image ? (
        // Uploaded occasion photo (admin) — shown in place of the flat gradient.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={occ.image}
          srcSet={cdnSrcSet(occ.image)}
          sizes="(min-width: 768px) 25vw, 50vw"
          decoding="async"
          onError={clearSrcSetOnError}
          alt={occ.name}
          className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-600"
        />
      ) : (
        <div
          className="absolute inset-0 group-hover:scale-105 transition-transform duration-600"
          style={{ background: occasionColors[occ.name] || occ.bg }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white z-10">
        <h3 className="text-lg md:text-xl font-bold font-serif mb-1">{occ.name}</h3>
        <p className="text-xs md:text-sm text-white/80">{occ.description}</p>
      </div>
    </Link>
  );

  return (
    <section className="py-16 md:py-24 bg-[#F5F1EB]">
      <div className="container">
        <h2 className="text-4xl md:text-5xl text-center mb-2 font-serif font-normal">
          Corporate Gifts for Employees and Clients,{' '}
          <span className="italic text-[#800020]">by Occasion</span>
        </h2>
        <p className="text-center text-[#5C5852] text-sm mb-12">
          Corporate gift hampers grouped by occasion, from New Year thank-yous to a new joiner&apos;s first day.
        </p>

        {/* Desktop / tablet: static grid */}
        <div className="hidden md:grid md:grid-cols-4 gap-3 sm:gap-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-2xl aspect-[3/2] bg-[#E5DFD4] animate-pulse" />
              ))
            : featured.map((occ: any) => renderCard(occ))}
        </div>

        {/* Mobile: 2x2 pages, swipeable + arrow navigation */}
        <div className="md:hidden relative -mx-4 px-4">
          <div
            ref={scrollRef}
            className="overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
          >
            <div className="flex">
              {isLoading ? (
                <div className="flex-shrink-0 w-full snap-start grid grid-cols-2 grid-rows-2 gap-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-2xl h-40 bg-[#E5DFD4] animate-pulse" />
                  ))}
                </div>
              ) : (
                pages.map((quad, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-full snap-start grid grid-cols-2 grid-rows-2 gap-3 pb-2"
                  >
                    {quad.map((occ: any) => (
                      <div key={occ.slug} className="h-40">
                        {renderCard(occ)}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Arrow navigation */}
          {!isLoading && pages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollByPage('prev')}
                aria-label="Previous occasions"
                className="absolute left-1 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-white/90 shadow-md flex items-center justify-center active:scale-95 transition"
              >
                <ChevronLeft className="h-5 w-5 text-[#800020]" />
              </button>
              <button
                type="button"
                onClick={() => scrollByPage('next')}
                aria-label="Next occasions"
                className="absolute right-1 top-1/2 -translate-y-1/2 z-20 h-9 w-9 rounded-full bg-white/90 shadow-md flex items-center justify-center active:scale-95 transition"
              >
                <ChevronRight className="h-5 w-5 text-[#800020]" />
              </button>
            </>
          )}
        </div>

        {/* Hub link — desktop only: the grid above is capped at 8 occasions,
            while the mobile slider already pages through all of them. */}
        {!isLoading && featured.length > 0 && (
          <div className="mt-8 md:mt-10 hidden md:flex justify-center">
            <Link
              href="/curated-packs/occasions"
              className="flex items-center justify-center rounded-full border border-[#800020] px-8 py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white"
            >
              See All →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}