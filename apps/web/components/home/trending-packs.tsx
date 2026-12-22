import Link from 'next/link';
import { getPacks } from '@/lib/pack-data';
import { CarouselRow } from '@/components/home/carousel-row';
import { PackCard, hamperPhotosFirst, toHomePackCard } from '@/components/home/pack-card';

// The most popular curated packs, mirroring the Trending Products row just
// below it. `getPacks` already ranks by the admin's sortOrder then views; among
// the top picks, packs with a real hamper photo lead.
export async function TrendingPacks() {
  const packs = hamperPhotosFirst((await getPacks()).slice(0, 24)).slice(0, 12);
  if (packs.length === 0) return null;

  return (
    <section className="bg-[#F5F1EB] py-12 md:py-24">
      <div className="container">
        <div className="flex justify-between items-end mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal">
            Trending <span className="italic text-[#800020]">Corporate Gift Hampers</span>
          </h2>
          {/* On mobile the link lives under the row instead — see below. */}
          <Link
            href="/curated-packs"
            className="hidden sm:block text-sm font-semibold text-[#800020] hover:opacity-70"
          >
            See All →
          </Link>
        </div>

        <CarouselRow ariaLabel="packs">
          {packs.map((pack) => (
            <PackCard key={pack.id} pack={toHomePackCard(pack)} />
          ))}
        </CarouselRow>

        {/* Mobile placement of "See All" — below the row, where the thumb is. */}
        <Link
          href="/curated-packs"
          className="mt-4 flex sm:hidden w-full items-center justify-center rounded-full border border-[#800020] py-2.5 text-sm font-semibold text-[#800020]"
        >
          See All →
        </Link>
      </div>
    </section>
  );
}
