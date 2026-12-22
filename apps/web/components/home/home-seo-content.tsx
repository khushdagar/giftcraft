import Link from 'next/link';
import type { ReactNode } from 'react';
import { BadgeIndianRupee, CalendarCheck, Eye, Gift } from 'lucide-react';
import { JsonLd } from '@/components/seo/json-ld';
import { faqPageSchema } from '@/lib/schema';

/**
 * Editorial copy for the homepage — what GIVOO offers, why companies choose
 * it, and the FAQ block. Server component, so all of it (and every internal
 * link) is in the initial HTML. `a` is the plain-text answer used for the
 * FAQPage JSON-LD; `jsx` an optional richer render of the SAME text with links.
 */

const linkClass = 'font-semibold text-[#800020] underline underline-offset-2';

const BROWSE_LINKS: Array<[string, string]> = [
  ['/curated-packs', 'Curated Packs'],
  ['/curated-packs/occasions', 'By Occasion'],
  ['/curated-packs/budget', 'By Budget'],
  ['/box', 'Gift Builder'],
];

const REASONS = [
  {
    icon: BadgeIndianRupee,
    title: '₹0 today.',
    desc: 'Place your order with zero payment and settle only once you’ve approved the branded mockup. Per-box rates, GST and any fees are line items you see before you pay, so finance can approve the same day.',
  },
  {
    icon: CalendarCheck,
    title: 'Delivered in 10–15 days.',
    desc: 'Timelines are confirmed before you pay, so annual days and year-end deadlines aren’t a gamble. We ship to any serviceable pincode in India.',
  },
  {
    icon: Eye,
    title: 'Branding you can see first.',
    desc: 'Your logo is shown on every product in a mockup you sign off before any money moves. No surprises on placement or print quality when the boxes arrive.',
  },
  {
    icon: Gift,
    title: 'Hampers built to your budget.',
    desc: 'Set a per-pack budget and build a customised hamper around it, item by item. We’ll help you get the most out of every rupee.',
  },
];

// Keep these word-for-word with the SEO team's copy; the FAQPage JSON-LD is
// generated from the same array, so page text and schema can't drift apart.
const FAQS: Array<{ q: string; a: string; jsx?: ReactNode }> = [
  {
    q: 'Which customised corporate gifts can I order in bulk?',
    a: 'You can order customised corporate gifts across apparel, drinkware, stationery, bags, tech and gourmet hampers, or pick a ready-made corporate gift hamper. Common picks for employees are welcome kits, hoodies, steel bottles and diaries. For clients, teams usually choose gourmet and premium hampers. Your logo goes on each product, the box and the greeting card.',
  },
  {
    q: 'What is the minimum order quantity for corporate gifts?',
    a: 'Curated corporate gift packs start at 25 units. Many single products start at 10, and each product card shows its minimum. You set the quantity in the Gift Builder, and the per-pack price drops as the quantity goes up.',
  },
  {
    q: 'How does pricing work, and is GST included?',
    a: 'Prices are shown per pack, with standard logo printing already included. Before you order, you see the per-pack rate, GST and any fees as separate lines, including the 2% payment gateway fee and the GST on it. You pay ₹0 today and settle only after you approve your branded mockup.',
  },
  {
    q: 'How do I add my company logo to the gifts?',
    a: 'Upload your logo once in the Gift Builder. JPG, PNG, SVG, AI, EPS and PDF files up to 10 MB all work, though vector files print best. We place it on each product, the box and the greeting card, then share a mockup for you to approve, and nothing goes into production until you do.',
  },
  {
    q: 'Which cities do you deliver corporate gifts to?',
    a: 'We deliver across India, to all serviceable pincodes. Our key delivery cities are Delhi, Gurgaon, Noida, Mumbai, Pune, Bangalore and Hyderabad. For any other location, enter your pincode at the delivery step to confirm we deliver there and see your delivery window.',
  },
  {
    q: 'How quickly can I get bulk corporate gifts delivered?',
    a: 'Most orders arrive 10 to 15 days after you approve the mockup, and the exact window for your pincode is confirmed before you pay. For New Year or any fixed date, approve your mockup at least 15 days ahead and tell us the date when you order. Public holidays and courier delays can move dates, so keep a few days of buffer.',
  },
  {
    q: 'How much does delivery cost?',
    a: 'Courier charges are worked out live from your pincode, the billable weight and the number of packs. The rate includes 18% GST and shows as its own line before you pay, so you know the full amount upfront.',
  },
  {
    q: 'Can I send corporate gifts to remote or work-from-home employees?',
    a: 'Not to individual addresses yet. Each order ships as one consolidated delivery to a single address, such as your office. Delivery to individual employees is coming soon.',
  },
];

const h2Class = 'text-4xl md:text-5xl font-serif font-normal text-center';

export function HomeSeoContent({
  categories,
}: {
  categories: Array<{ name: string; slug: string }>;
}) {
  return (
    <>
      <JsonLd data={faqPageSchema(FAQS.map((f) => ({ question: f.q, answer: f.a })))} />

      {/* ── What GIVOO offers ── */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className={h2Class}>
            Personalised Corporate Gifts{' '}
            <span className="italic text-[#800020]">with Your Logo</span>
          </h2>
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-[#5C5852]">
            <p>
              GIVOO makes customised corporate gifts simple to order in bulk. It is India’s first
              self-serve bulk corporate gifting platform, so you can browse products, build a
              branded pack and see a clear per-pack price before you commit to anything.
            </p>
            <p>
              Pick from 500+ curated products or start with ready-made{' '}
              <Link href="/curated-packs" className={linkClass}>
                corporate gift hampers
              </Link>{' '}
              and gift sets. Your logo goes on each product, the box and the greeting card, so
              every pack is a personalised corporate gift with your logo on it. You approve a
              mockup first and see the per-pack rate, GST and fees as separate lines before you
              pay.
            </p>
            <p>
              Most teams shop by who the gift is for. There are{' '}
              <Link href="/curated-packs/occasions" className={linkClass}>
                corporate gifts for employees
              </Link>{' '}
              such as{' '}
              <Link href="/curated-packs/occasions/onboarding" className={linkClass}>
                employee welcome kits
              </Link>
              , farewell gifts and appreciation gifts, and there are{' '}
              <Link href="/curated-packs/occasions/client-gifting" className={linkClass}>
                corporate gifts for clients
              </Link>{' '}
              for year-end and festive thank-yous. If budget comes first, start with{' '}
              <Link href="/curated-packs/budget/under-500" className={linkClass}>
                corporate gifts under ₹500
              </Link>{' '}
              or move up to{' '}
              <Link href="/curated-packs/occasions/executive-gifting" className={linkClass}>
                premium corporate gifts
              </Link>{' '}
              for senior leaders.
            </p>
            <p>
              For the season ahead, see{' '}
              <Link href="/curated-packs/occasions/new-year" className={linkClass}>
                New Year corporate gifts
              </Link>{' '}
              and{' '}
              <Link href="/curated-packs/occasions/winter-gifting" className={linkClass}>
                winter gift packs
              </Link>
              . If you’d rather choose every item yourself, build a customised hamper in the{' '}
              <Link href="/box" className={linkClass}>
                Gift Builder
              </Link>{' '}
              and see the price per pack as you go. As a corporate gifting company in India, we
              deliver bulk corporate gifts to Delhi, Gurgaon, Noida, Mumbai, Pune, Bangalore,
              Hyderabad and every other serviceable pincode, and most orders arrive 10 to 15 days
              after you approve the mockup.
            </p>
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {BROWSE_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border-2 border-bdr bg-white px-5 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-[#800020] hover:text-[#800020]"
              >
                {label}
              </Link>
            ))}
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="rounded-full border-2 border-bdr bg-white px-5 py-2 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-[#800020] hover:text-[#800020]"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why GIVOO ── */}
      <section className="bg-white py-16 md:py-24">
        <div className="container">
          <h2 className={h2Class}>
            Why Companies Choose GIVOO as Their{' '}
            <span className="italic text-[#800020]">Corporate Gifting Company</span>
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-md border-2 border-bdr bg-[#F5F1EB] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#800020]/10 text-[#800020]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className={h2Class}>
            Frequently Asked <span className="italic text-[#800020]">Questions</span>
          </h2>
          <div className="mx-auto mt-10 max-w-3xl divide-y divide-bdr border-y border-bdr">
            {FAQS.map((faq) => (
              // Shared `name` = exclusive accordion: opening one closes the others.
              <details key={faq.q} name="home-faq" className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink">
                  {faq.q}
                  <span className="shrink-0 text-xl text-ink-3 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">{faq.jsx ?? faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
