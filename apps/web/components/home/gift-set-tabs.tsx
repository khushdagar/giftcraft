'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CdnImg } from '@/components/ui/cdn-img';
import { CarouselRow } from '@/components/home/carousel-row';
import { formatRupees } from '@/lib/utils';
import type { GiftSetProduct } from '@/lib/gift-sets';

export interface GiftSetGroup {
  size: string;
  label: string;
  products: GiftSetProduct[];
}

/** Size pills (2-in-1 … 5-in-1 & more) over a carousel of that size's sets. */
export function GiftSetTabs({ groups }: { groups: GiftSetGroup[] }) {
  const [active, setActive] = useState(groups[0]?.size ?? '');
  const current = groups.find((g) => g.size === active) ?? groups[0];
  if (!current) return null;

  return (
    <>
      <div role="tablist" aria-label="Items per set" className="mb-8 flex flex-wrap justify-center gap-2">
        {groups.map((g) => {
          const on = g.size === current.size;
          return (
            <button
              key={g.size}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(g.size)}
              className={`rounded-full border-2 px-5 py-2 text-sm font-semibold transition ${
                on
                  ? 'border-[#800020] bg-[#800020] text-white'
                  : 'border-[#E5DFD4] bg-white text-[#222222] hover:border-[#800020] hover:text-[#800020]'
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* key: remount on tab change so the row scrolls back to the start. */}
      <CarouselRow key={current.size} ariaLabel={`${current.label} gift sets`}>
        {current.products.map((p) => (
          <div
            key={p.id}
            className="group flex h-auto flex-col flex-shrink-0 w-[calc(50vw-22px)] sm:w-64 lg:w-72 bg-white border border-[#E5DFD4] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
          >
            <Link href={`/products/${p.slug}`} className="flex flex-1 flex-col">
              <div className="relative aspect-square overflow-hidden bg-[#FAFAFA]">
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <CdnImg
                    src={p.image}
                    alt={p.name}
                    sizes="(max-width: 767px) 70vw, 25vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute top-2 left-2 sm:top-4 sm:left-4 text-[10px] sm:text-xs font-bold bg-[#F5F1EB] text-[#222222] px-2 py-0.5 sm:py-1 rounded-full">
                  Min {p.moq}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pt-3 sm:px-5 sm:pt-5">
                <h3 className="text-[12px] sm:text-sm font-medium leading-snug line-clamp-2 transition-colors group-hover:text-[#800020]">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm sm:text-lg font-bold tabular-nums">
                  {p.price > 0 ? formatRupees(p.price) : '—'}
                </p>
              </div>
            </Link>
            <div className="mt-auto px-3 pb-3 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
              <Link
                href={`/products/${p.slug}`}
                className="flex w-full items-center justify-center rounded-full bg-[#800020] py-1.5 sm:py-2 text-[12px] sm:text-sm font-semibold text-white transition hover:bg-[#6B001B]"
              >
                View Set
              </Link>
            </div>
          </div>
        ))}
      </CarouselRow>

      <div className="mt-8 flex justify-center">
        <Link
          href={`/category/corporate-gift-sets?set=${current.size}`}
          className="flex w-full sm:w-auto items-center justify-center rounded-full border border-[#800020] px-8 py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white"
        >
          See All {current.label} Sets →
        </Link>
      </div>
    </>
  );
}
