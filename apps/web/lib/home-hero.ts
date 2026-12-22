import { z } from 'zod';
import { prisma } from '@/lib/prisma';

/**
 * Homepage hero slides, editable from /admin/settings/hero.
 *
 * Stored as one JSON array in PlatformSetting (no schema change). Each slide
 * can carry a start/end date, so the hero follows the season on its own —
 * e.g. a Diwali slide dated Oct 1–Nov 5 and a New Year slide dated Dec 1–Jan 10
 * — and evergreen slides (no dates) fill the gaps. When nothing is saved or
 * nothing is live today, the built-in defaults below are shown.
 */

export const HERO_SETTING_KEY = 'homeHero.slides';

const cta = z.object({
  label: z.string().trim().max(40),
  href: z.string().trim().max(300),
});

// YYYY-MM-DD or empty. Dates are inclusive and read in India time.
const day = z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]);

export const heroSlideSchema = z.object({
  id: z.string().min(1).max(40),
  isActive: z.boolean(),
  eyebrow: z.string().trim().max(80),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(240),
  image: z.string().trim().min(1).max(500),
  mobileImage: z.string().trim().max(500),
  alt: z.string().trim().max(160),
  primaryCta: cta,
  secondaryCta: cta,
  startDate: day,
  endDate: day,
});

export const heroSlidesSchema = z.array(heroSlideSchema).max(10);

export type HeroSlide = z.infer<typeof heroSlideSchema>;

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'default-1',
    isActive: true,
    eyebrow: 'For HR, Admin & Procurement Teams',
    title: 'Customised Corporate Gifts\nin Bulk, Branded and Delivered.',
    description:
      'Order corporate gifts with logo from 500+ products. Branding is included, and you pay only after you approve the mockup.',
    image: '/home-banners/Banners-01.jpg',
    mobileImage: '/home-banners/mobile-1.jpg',
    alt: 'Customised corporate gift box with a branded hoodie, steel bottle and chocolates',
    primaryCta: { label: 'Explore Gift Collections', href: '/curated-packs' },
    secondaryCta: { label: 'Browse Catalog', href: '/catalog' },
    startDate: '',
    endDate: '',
  },
  {
    id: 'default-2',
    isActive: true,
    eyebrow: 'Curated Corporate Gift Sets',
    title: 'Corporate Gift Hampers,\nReady for Your Logo.',
    description:
      'Hand-picked packs for new joiners, clients, festivals and team milestones, starting under ₹500 a pack.',
    image: '/home-banners/Banners-02.jpg',
    mobileImage: '/home-banners/mobile-2.jpg',
    alt: 'Corporate gift box with chocolates, a gift tin and marigold decor',
    primaryCta: { label: 'Explore Gift Collections', href: '/curated-packs' },
    secondaryCta: { label: 'Build Your Own Gift Pack', href: '/box' },
    startDate: '',
    endDate: '',
  },
  {
    id: 'default-3',
    isActive: true,
    eyebrow: 'Customised Hampers',
    title: 'Build a Hamper\nAround Your Budget.',
    description:
      'Add the items you want, set the quantity and watch the per-pack price update as you go, with GST shown before you order.',
    image: '/home-banners/Banners-03.jpg',
    mobileImage: '/home-banners/mobile-3.jpg',
    alt: 'Corporate gift box tied with a satin ribbon on a burgundy backdrop',
    primaryCta: { label: 'Build Your Own Gift Pack', href: '/box' },
    secondaryCta: { label: 'Browse Catalog', href: '/catalog' },
    startDate: '',
    endDate: '',
  },
];

/** Every saved slide (for the admin editor). Falls back to the defaults. */
export async function getAllHeroSlides(): Promise<{ slides: HeroSlide[]; isDefault: boolean }> {
  try {
    const row = await prisma.platformSetting.findUnique({ where: { key: HERO_SETTING_KEY } });
    const parsed = heroSlidesSchema.safeParse(row?.value);
    if (parsed.success && parsed.data.length > 0) return { slides: parsed.data, isDefault: false };
  } catch (error) {
    // A settings read must never take the homepage down.
    console.error('getAllHeroSlides failed:', error);
  }
  return { slides: DEFAULT_HERO_SLIDES, isDefault: true };
}

/** Today's date in India as YYYY-MM-DD. */
function todayIST(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now);
}

export function isSlideLive(s: HeroSlide, today = todayIST()): boolean {
  if (!s.isActive) return false;
  if (s.startDate && today < s.startDate) return false;
  if (s.endDate && today > s.endDate) return false;
  return true;
}

/**
 * Slides to show right now: dated (seasonal) slides first, then evergreen
 * ones, each group in the admin's order. Never empty.
 */
export async function getLiveHeroSlides(): Promise<HeroSlide[]> {
  const { slides } = await getAllHeroSlides();
  const today = todayIST();
  const live = slides.filter((s) => isSlideLive(s, today));
  const seasonal = live.filter((s) => s.startDate || s.endDate);
  const evergreen = live.filter((s) => !s.startDate && !s.endDate);
  const ordered = [...seasonal, ...evergreen];
  return ordered.length > 0 ? ordered : DEFAULT_HERO_SLIDES;
}
