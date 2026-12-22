import { getHomeGiftSets } from '@/lib/gift-sets';
import { GiftSetTabs } from '@/components/home/gift-set-tabs';

/**
 * "Corporate Gift Sets" — products from the Corporate Gift Sets category,
 * grouped by how many items each set holds (2-in-1 … 5-in-1 & more).
 * Server component: only a small slice per size reaches the client.
 */
export async function CorporateGiftSets() {
  const groups = await getHomeGiftSets();
  if (groups.length === 0) return null;

  return (
    <section className="bg-white py-12 md:py-24">
      <div className="container">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal text-center">
          Corporate <span className="italic text-[#800020]">Gift Sets</span>
        </h2>
        <p className="mt-2 mb-8 text-center text-sm text-[#5C5852]">
          Ready-made sets with your logo on every item. Pick how many products go in each set.
        </p>
        <GiftSetTabs groups={groups} />
      </div>
    </section>
  );
}
