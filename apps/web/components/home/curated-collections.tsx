import { CdnImg } from '@/components/ui/cdn-img';
import Link from 'next/link';
import { getCuratedPackEntries } from '@/lib/curated-pack-entries';

const KEYWORD_ROWS: Array<{ label: string; links: Array<[string, string]> }> = [
  {
    label: 'Shop by budget',
    links: [
      ['/curated-packs/budget/under-500', 'Corporate Gifts Under ₹500'],
      ['/curated-packs/budget/500-1000', 'Corporate Gifts Under ₹1000'],
      ['/curated-packs/budget/1000-1500', 'Corporate Gifts Under ₹1500'],
      ['/curated-packs/budget/1500-2500', 'Corporate Gifts Under ₹2500'],
      ['/curated-packs/budget/2500-5000', 'Corporate Gifts Under ₹5000'],
      ['/curated-packs/budget/above-5000', 'Luxury Corporate Gifts Above ₹5000'],
    ],
  },
  {
    label: 'Popular gifting needs',
    links: [
      ['/curated-packs/occasions/onboarding', 'Employee Welcome Kits'],
      ['/curated-packs/occasions/client-gifting', 'Corporate Gifts for Clients'],
      ['/curated-packs/occasions/recognition-rewards', 'Employee Appreciation Gifts'],
      ['/curated-packs/occasions/farewell', 'Farewell Gifts for Employees'],
      ['/curated-packs/occasions/executive-gifting', 'Premium Corporate Gifts'],
      ['/curated-packs/occasions/sustainable-gifting', 'Eco Friendly Corporate Gifts'],
    ],
  },
];

// Two ways into the curated packs — budget and occasion. These mirror the
// /curated-packs hub exactly, so the homepage and the nav tell the same story.
// Cover image and blurb come from /admin/settings/curated-packs.
export async function CuratedCollections() {
  const entries = await getCuratedPackEntries();

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        <h2 className="text-4xl md:text-5xl text-center mb-2 font-serif font-normal">
          Curated <span className="italic text-[#800020]">Corporate Gift Sets.</span>
        </h2>
        <p className="text-center text-[#5C5852] text-sm mb-12">
          Hand-picked corporate gift hampers for every budget and occasion.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {entries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/curated-packs/${entry.slug}`}
              className="rounded-3xl p-4 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer relative h-52 md:h-[400px] flex flex-col justify-end"
              style={entry.image ? undefined : { background: entry.gradient }}
            >
              {entry.image && (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <CdnImg
                    src={entry.image}
                    alt={entry.name}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  {/* Scrim so the white copy stays readable over any photo. */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </>
              )}
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl text-white mb-2 font-normal leading-snug font-serif">
                  {entry.name}
                </h3>
                <p className="text-white/80 text-xs md:text-sm mb-4">{entry.description}</p>
                <span className="text-white text-sm font-medium">Browse →</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Keyword link rows (SEO, Dec 2026): exact-match anchor text into the
            budget and intent landing pages. */}
        {KEYWORD_ROWS.map((row, i) => (
          <div key={row.label} className={i === 0 ? 'mt-12' : 'mt-10'}>
            <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.15em] text-[#800020]">
              {row.label}
            </p>
            <div className="mx-auto flex max-w-[840px] flex-wrap justify-center gap-3">
              {row.links.map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-full border-2 border-bdr bg-white px-5 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-[#800020] hover:text-[#800020]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}

        {/* Every pack, filterable — full-width on mobile, centred pill above. */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/curated-packs"
            className="flex w-full sm:w-auto items-center justify-center rounded-full border border-[#800020] px-8 py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white"
          >
            See All →
          </Link>
        </div>
      </div>
    </section>
  );
}
