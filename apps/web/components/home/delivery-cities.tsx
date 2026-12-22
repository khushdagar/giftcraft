import { CalendarDays, MapPin, Package, Truck } from 'lucide-react';

/**
 * "Corporate Gifts Delivered Across India" — key delivery cities plus the
 * delivery facts. Server component so the city names are in the initial HTML.
 * Cities are plain text (no city landing pages exist yet). Keep this list in
 * sync with the delivery FAQ in home-seo-content.tsx.
 */
const CITIES = ['Delhi', 'Gurgaon', 'Noida', 'Mumbai', 'Pune', 'Bangalore', 'Hyderabad'];

const FACTS = [
  {
    icon: MapPin,
    title: 'All serviceable pincodes.',
    desc: 'Not in these cities? Enter your pincode at the delivery step to confirm we deliver there and see your delivery window.',
  },
  {
    icon: Package,
    title: 'One address, one delivery.',
    desc: 'Each order arrives as one consolidated delivery at a single address, such as your office or event venue, with one GST invoice.',
  },
  {
    icon: Truck,
    title: 'Tracked at every stage.',
    desc: 'You get email updates at order confirmation, mockup approval, production, dispatch and delivery, plus live status in your orders dashboard.',
  },
  {
    icon: CalendarDays,
    title: 'Gifting on a fixed date?',
    desc: 'Tell us the date when you order. If anything puts it at risk, we’ll let you know early.',
  },
];

export function DeliveryCities() {
  return (
    <section id="delivery" className="bg-white py-16 md:py-24">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-serif font-normal text-center">
          Corporate Gifts Delivered <span className="italic text-[#800020]">Across India</span>
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-[15px] leading-relaxed text-[#5C5852]">
          We ship bulk corporate gifts across India, to all serviceable pincodes. Most orders arrive
          10 to 15 days after you approve the mockup.
        </p>

        <p className="mt-10 mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.15em] text-[#800020]">
          Key delivery cities
        </p>
        <ul className="flex flex-wrap justify-center gap-3">
          {CITIES.map((city) => (
            <li
              key={city}
              className="inline-flex items-center gap-2 rounded-full border-2 border-bdr bg-white py-2 pl-4 pr-5 text-sm font-semibold text-ink"
            >
              <MapPin className="h-4 w-4 text-[#800020]" aria-hidden="true" />
              {city}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-md border-2 border-bdr bg-[#F5F1EB] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#800020]/10 text-[#800020]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
