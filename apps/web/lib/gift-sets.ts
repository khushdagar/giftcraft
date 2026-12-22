import { prisma } from '@/lib/prisma';
import { getHiddenCategoryIds } from '@/lib/catalog-visibility';

/**
 * "Corporate Gift Sets" helpers. The category's sub-categories are named by
 * how many items the set holds — "2-in-1-bottle-gift-set",
 * "3-piece-drinkware-gift-set", "7-in-1-bottle-gift-set" — so the set size is
 * read from the sub-category slug. No schema field needed; a new sub-category
 * named the same way is picked up automatically.
 */

export const GIFT_SETS_SLUG = 'corporate-gift-sets';
export const GIFT_SET_SIZES = ['2', '3', '4', '5'] as const;

export const giftSetSizeLabel = (size: string) => (size === '5' ? '5-in-1 & more' : `${size}-in-1`);

/** '2'…'5' from a slug like "3-in-1-…" or "5-piece-…" (5 = five or more). */
function sizeFromSlug(slug: string): string | null {
  const m = /^(\d+)-(?:in-1|piece)\b/.exec(slug);
  if (!m) return null;
  const n = Number(m[1]);
  if (n < 2) return null;
  return String(Math.min(n, 5));
}

/** Sub-category id → set size, for the Corporate Gift Sets category. */
export async function getGiftSetSizes(parentId?: string): Promise<Record<string, string>> {
  const children = await prisma.category.findMany({
    where: parentId ? { parentId } : { parent: { slug: GIFT_SETS_SLUG } },
    select: { id: true, slug: true },
  });
  const out: Record<string, string> = {};
  for (const c of children) {
    const s = sizeFromSlug(c.slug);
    if (s) out[c.id] = s;
  }
  return out;
}

export interface GiftSetProduct {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  price: number;
  moq: number;
}

/**
 * A few of the most popular gift-set products per size, for the homepage
 * tabs. Degrades to [] on DB errors — the homepage must never 500.
 */
export async function getHomeGiftSets(perSize = 10) {
  try {
    const sizes = await getGiftSetSizes();
    const hidden = await getHiddenCategoryIds();

    return (
      await Promise.all(
        GIFT_SET_SIZES.map(async (size) => {
          const catIds = Object.keys(sizes).filter((id) => sizes[id] === size);
          if (catIds.length === 0) return { size, label: giftSetSizeLabel(size), products: [] };
          const rows = await prisma.product.findMany({
            where: {
              status: 'active',
              isPack: false,
              categories: { some: { categoryId: { in: catIds } } },
              ...(hidden.length > 0 && {
                AND: [{ categories: { none: { categoryId: { in: hidden } } } }],
              }),
            },
            select: {
              id: true,
              name: true,
              slug: true,
              moq: true,
              images: { orderBy: [{ isPrimary: 'desc' }, { sortOrder: 'asc' }], take: 1, select: { url: true } },
              priceTiers: { orderBy: { tier: 'asc' }, take: 1, select: { sellPrice: true } },
            },
            orderBy: [{ isFeatured: 'desc' }, { viewCount: 'desc' }, { createdAt: 'desc' }],
            take: perSize,
          });
          const products: GiftSetProduct[] = rows.map((p) => ({
            id: p.id,
            name: p.name,
            slug: p.slug,
            image: p.images[0]?.url ?? null,
            price: Number(p.priceTiers[0]?.sellPrice ?? 0),
            moq: p.moq,
          }));
          return { size, label: giftSetSizeLabel(size), products };
        })
      )
    ).filter((g) => g.products.length > 0);
  } catch (error) {
    console.error('getHomeGiftSets failed:', error);
    return [];
  }
}
