'use client';

import Link from 'next/link';

export function CTASection() {
  return (
    <section className="bg-[#800020] text-white py-20 md:py-20 text-center">
      <div className="container">
        <h2 className="text-5xl md:text-6xl font-serif font-normal mb-4">
          Planning gifts for<br />
          <span className="italic">your team or clients?</span>
        </h2>
        <p className="text-lg text-white mb-12 max-w-lg mx-auto">
          Build a branded pack in under 5 minutes and see the full price before you pay. No signup needed to look around.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/box" className="px-8 py-4 bg-white text-[#222222] rounded-full font-semibold hover:bg-[#FAFAFA] transition">
            Build Your Own Gift Pack
          </Link>
          <Link href="/catalog" prefetch={false} className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:border-white transition">
            Browse Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
