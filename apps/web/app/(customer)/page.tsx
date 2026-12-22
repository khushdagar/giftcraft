import { HomePageWrapper } from '@/components/home/home-page-wrapper';
import { HomeHero } from '@/components/home/hero';
import { TrustStrip } from '@/components/home/trust-strip';
import { ShopByOccasion } from '@/components/home/shop-by-occasion';
import { ShopByCategory } from '@/components/home/shop-by-category';
import { TrendingProducts } from '@/components/home/trending-products';
import { TrendingPacks } from '@/components/home/trending-packs';
import { CorporateGiftSets } from '@/components/home/corporate-gift-sets';
import { HowItWorks } from '@/components/home/how-it-works';
import { DeliveryCities } from '@/components/home/delivery-cities';
import { CustomerReviews } from '@/components/home/customer-reviews';
import { CuratedCollections } from '@/components/home/curated-collections';
import { HomeSeoContent } from '@/components/home/home-seo-content';
import { CTASection } from '@/components/home/cta-section';
import { withPageSeo } from '@/lib/page-seo';
import { getLiveHeroSlides } from '@/lib/home-hero';
import {
  getFeaturedProducts,
  getHomePackOccasions,
  getHomeCategories,
  getFeaturedReviews,
} from '@/lib/home-data';

// Homepage content (products, occasions, categories, reviews) is fetched
// server-side so it is present in the initial HTML for search engines; the
// client components hydrate React Query from this data with zero refetch flash.
export const revalidate = 3600;

// Homepage defaults — an override saved for "/" in /admin/seo still wins.
export function generateMetadata() {
  return withPageSeo('/', {
    // Title is used as-is (no brand suffix is appended)
    title: { absolute: 'Customised Corporate Gifts in Bulk with Logo | GIVOO' },
    description:
      'Customised corporate gifts in bulk with your logo, from gift hampers to welcome kits. Pay after mockup approval. Delivery across India in 10–15 days.',
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: 'GIVOO',
      title: 'Customised Corporate Gifts in Bulk with Logo | GIVOO',
      description:
        'Customised corporate gifts in bulk with your logo, from gift hampers to welcome kits. Pay after mockup approval. Delivery across India in 10–15 days.',
      url: '/',
      images: ['/home-banners/Banners-01.jpg'],
    },
    twitter: { card: 'summary_large_image' },
  });
}

export default async function HomePage() {
  const [featuredProducts, occasions, categories, reviews, heroSlides] = await Promise.all([
    getFeaturedProducts(12),
    getHomePackOccasions(),
    getHomeCategories(),
    getFeaturedReviews(),
    getLiveHeroSlides(),
  ]);

  return (
    <HomePageWrapper>
      <div className="bg-[#F5F1EB] min-h-screen overflow-x-hidden">
        <HomeHero slides={heroSlides} />
        {/* <TrustStrip /> */}
        <ShopByOccasion initialData={occasions} />
        <TrendingProducts initialData={featuredProducts} />
        <TrendingPacks />
        <CorporateGiftSets />
        <ShopByCategory initialData={categories} />
        <HowItWorks />
        <DeliveryCities />
        <CuratedCollections />
        <CustomerReviews initialData={reviews} />
        <HomeSeoContent categories={categories} />
        <CTASection />
      </div>
    </HomePageWrapper>
  );
}
