/**
 * SEO task #13520 — products + intent-based content for the seasonal occasion
 * pages (/occasion/christmas, /new-year, /winter-gifting, /wedding-anniversary).
 *
 * - Links hand-picked single products via ProductOccasion (add-only, never removes).
 * - Fills description / contentBelow / faqs / metaTitle / metaDescription ONLY
 *   where the field is currently empty, so admin edits are never overwritten.
 *
 * Dry run by default. Apply with:  npx tsx scripts/seo-seasonal-occasions.ts --apply
 */
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

for (const name of ['.env.local', '.env']) {
  const p = join(process.cwd(), name)
  if (!existsSync(p)) continue
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/i)
    if (!m || !m[1]) continue
    if (process.env[m[1]] !== undefined) continue
    process.env[m[1]] = (m[2] ?? '').trim().replace(/^["']|["']$/g, '')
  }
}

/* eslint-disable import/first */
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const APPLY = process.argv.includes('--apply')

type Faq = { question: string; answer: string }
type Plan = {
  slug: string
  metaTitle: string
  metaDescription: string
  description: string
  contentBelow: string
  faqs: Faq[]
  products: string[]
}

// Shared FAQ answers — facts that hold for every occasion on GIVOO.
const FAQ_BRANDING: Faq = {
  question: 'Is logo branding included in the price?',
  answer:
    '<p>Yes. Standard logo printing is already included in the per-unit price you see on every product, so there is no separate branding charge at checkout.</p>',
}
const FAQ_MOQ: Faq = {
  question: 'What is the minimum order quantity?',
  answer:
    '<p>Corporate orders start at 25 units per product (10 for party orders). Per-unit prices step down automatically as your quantity grows, and the live price updates as you build your pack.</p>',
}
const FAQ_GST: Faq = {
  question: 'Do you provide a GST invoice?',
  answer:
    '<p>Yes. Every order comes with a GST-compliant tax invoice, with GST calculated per product HSN code, so your finance team can claim input credit.</p>',
}

const PLANS: Plan[] = [
  // ───────────────────────────── CHRISTMAS ─────────────────────────────
  {
    slug: 'christmas',
    metaTitle: 'Christmas Corporate Gifts for Employees & Clients | GIVOO',
    metaDescription:
      'Bulk Christmas gifts for employees and clients — gourmet hampers, chocolates, mugs, candles & hoodies with your logo. Instant per-unit pricing, GST invoice.',
    description:
      '<p><strong>Christmas corporate gifts for employees and clients</strong>, branded with your logo and delivered in bulk. Choose from gourmet hampers, premium chocolates, coffee and tea gift sets, scented candles, mugs and cosy hoodies, then build a custom Christmas gift pack in minutes.</p><p>Every product shows a transparent per-unit price with logo branding already included, and prices step down as your quantity grows — no sales calls, no waiting for a quote.</p>',
    contentBelow: `<h2>Christmas gift ideas for employees</h2>
<p>A thoughtful Christmas gift is one of the simplest ways to close the year on a high with your team. The most popular picks for employee Christmas gifting are:</p>
<ul>
<li><strong>Gourmet hampers &amp; chocolates</strong> — Ferrero Rocher, Lindt, Smoor and curated festive hampers that the whole family can share.</li>
<li><strong>Coffee &amp; tea gift sets</strong> — perfect for the cold December mornings, paired with a branded mug or tumbler.</li>
<li><strong>Scented candles &amp; décor</strong> — cappuccino, cocoa and cocktail candles that bring a cosy, festive feel to any home.</li>
<li><strong>Branded hoodies</strong> — a winter wardrobe staple your team will actually wear (and show off your brand while doing it).</li>
</ul>
<h2>Christmas gifts for clients</h2>
<p>For clients and partners, go premium and personal: an executive gift set, a luxury dry-fruit or gourmet hamper, or a flask-and-mug set in a magnetic gift box. A short thank-you note with your logo turns a Christmas gift into a lasting impression.</p>
<h2>Christmas gifts by budget</h2>
<ul>
<li><strong>Under ₹500</strong> — chocolates, mugs, popcorn tins and scented candles.</li>
<li><strong>₹500 – ₹1,500</strong> — coffee and tea gift sets, insulated tumblers, candle gift sets.</li>
<li><strong>₹1,500 – ₹3,000</strong> — gourmet hampers, hoodies, flask and mug sets.</li>
<li><strong>₹3,000+</strong> — luxury hampers, Bluetooth speakers and premium executive sets.</li>
</ul>
<p>Prefer a ready-made combination? Build your own pack in the gift builder, or explore our <a href="/occasion/winter-gifting">winter gifting</a> and <a href="/occasion/new-year">New Year gifts</a> for the rest of the holiday season.</p>
<h2>Order early for Christmas delivery</h2>
<p>December is the busiest month in corporate gifting. Each product page shows its production lead time — place your Christmas order early so branding, packing and delivery are done well before 25 December.</p>`,
    faqs: [
      {
        question: 'What are the best Christmas gifts for employees?',
        answer:
          '<p>Gourmet hampers, premium chocolates, coffee and tea gift sets, scented candles, branded mugs and hoodies are the most popular Christmas gifts for employees. Combine two or three into a custom gift pack for a bigger impact at the same budget.</p>',
      },
      {
        question: 'When should I order corporate Christmas gifts?',
        answer:
          '<p>Order as early as you can in December — ideally three to four weeks before your distribution date. Each product page shows its lead time, so you can plan around branding and delivery before 25 December.</p>',
      },
      FAQ_BRANDING,
      FAQ_MOQ,
      {
        question: 'Can I send Christmas gifts to employees working from home?',
        answer:
          '<p>Yes. You can ship your whole order to one office or share recipient addresses and have each gift delivered individually across India.</p>',
      },
      FAQ_GST,
    ],
    products: [
      // Gourmet & chocolates
      'ferrero-rocher-gift-pack', 'lindt-lindor-milk-chocolate-gift-pack-box-200g-swiss', 'e-wedel-classic-milk-chocolate-bar-polish-imported',
      'paul-and-mike-chocolate-gift-box', 'smoor-celebration-pack', '4700bc-nutty-tuxedo-chocolate-gourmet-popcorn-tin-375g',
      'popcorn-company-caramel-krisp-popcorn', 'popcorn-company-sea-salt-caramel-krisp-popcorn-regular', 'popcorn-company-mini-movie-night-diy-kit-450g-4-seasonings',
      'generic-customised-festive-combo-hamper', 'zoroy-jute-essential-hamper-chocolates', 'zoroy-maharani-hexagon-gift-hamper', 'zoroy-royal-peacock-luxury-hamper',
      'happilo-dry-fruit-celebration-gift-box-dove', 'happilo-dry-fruit-celebration-gift-box-robin', 'happilo-dry-fruit-celebrations-gift-box-kaze-750g-top-of-range',
      'happilo-dry-fruit-celebrations-gift-box-zefa', 'nutty-gritties-platinum-classic-roasted-salted-nuts-gift-box-600g', 'generic-premium-flavoured-nut-gift-box',
      'farmley-festive-delights-dry-fruits-combo-gift-pack',
      // Coffee & tea
      'tgl-co-luxe-gold-festive-coffee-gift-set', 'sleepy-owl-instant-coffee-gift-pack', 'sleepy-owl-tumbler-double-walled-gift-set-base',
      'vahdam-blush-assorted-teas-gift-set', 'delighted-cheer-assorted-tea-gift-box', 'timeless-harmony-wooden-tea-gift-box', 'generic-wooden-chest-tea-gift-box',
      // Candles & décor
      'cappucino-candle', 'iced-latte-candle', 'espresso-martini-candle', 'cocoflora-candle', 'whiskey-bottle-gel-candle', 'bombay-sapphire-cocktail-candle',
      'glow-heaven-duo', 'classic-duo-set', 'metal-jars-gift-set', 'crochet-coasters-with-basket-set-of-4', 'crochet-coasters-set-of-6',
      // Mugs & drinkware
      'chumbak-farmhouse-coffee-mug', 'nestasia-cresta-coffee-mug-set', 'nestasia-cresta-daily-coffee-mug-set', 'vaya-drynk-with-gulper-lid-2-cups-gold',
      'flask-and-twin-mug-sharing-set', 'black-executive-7-in-1-flask-and-twin-mug-gift-set', 'scarlet-red-5-in-1-bottle-gift-set',
      'emerald-pu-leather-5-in-1-vacuum-flask-gift-set', 'emerald-green-executive-4-in-1-gift-set',
      // Apparel & tech
      '320-gsm-brushed-cotton-fleece-hoodie-sweatshirt', 'pure-cotton-fleece-hoodie-sweatshirt-heavyweight-blank', 'heavyweight-oversized-hoodie-retail-streetwear-grade-blank',
      'jbl-go-3-ultra-portable-pro-sound-water-dust-resistant-bluetooth-speaker', 'boat-stone-350-bluetooth-speaker', 'marshall-emberton-ii-portable-bluetooth-speaker',
    ],
  },

  // ───────────────────────────── NEW YEAR ─────────────────────────────
  {
    slug: 'new-year',
    metaTitle: 'New Year Corporate Gifts 2027 — Diaries & Gift Sets | GIVOO',
    metaDescription:
      'Bulk New Year 2027 corporate gifts — dated diaries, executive gift sets, desk organisers, tech & hampers with your logo. Instant pricing, GST invoice.',
    description:
      '<p><strong>New Year corporate gifts for 2027</strong> — start the year with gifts your employees and clients will use every day. Choose from 2027 dated diaries, executive notebook gift sets, desk organisers, smart gadgets and celebration hampers, all branded with your logo.</p><p>Every product shows a transparent per-unit price with branding included, and prices step down as your order quantity grows.</p>',
    contentBelow: `<h2>New Year gift ideas for employees</h2>
<p>New Year gifts work best when they are useful all year long — every time your team opens a diary or charges a phone, they see your brand.</p>
<ul>
<li><strong>2027 diaries &amp; planners</strong> — the classic New Year corporate gift, now in premium PU leather executive sets with pen and keychain.</li>
<li><strong>Desk essentials</strong> — leather desk organisers, valet trays, wooden name plates and pen stands for a fresh start at work.</li>
<li><strong>Tech gifts</strong> — wireless charging stations, power banks, earbuds and fitness bands for New Year resolutions.</li>
<li><strong>Celebration hampers</strong> — chocolates, dry fruits and coffee gift sets to ring in the new year.</li>
</ul>
<h2>New Year gifts for clients</h2>
<p>An executive 4-in-1 gift set — diary, pen, keychain and card holder in a magnetic box — is the most-ordered New Year client gift. Pair it with a premium hamper or a copper bottle to make it memorable for the whole year.</p>
<h2>New Year gifts by budget</h2>
<ul>
<li><strong>Under ₹500</strong> — metal pens, keychains, A5 notebooks.</li>
<li><strong>₹500 – ₹1,500</strong> — notebook and pen sets, desk organisers, tumblers.</li>
<li><strong>₹1,500 – ₹3,000</strong> — 2027 diary gift sets, executive 4-in-1 sets, wireless chargers.</li>
<li><strong>₹3,000+</strong> — smartwatches, premium earbuds, leather desk sets and luxury hampers.</li>
</ul>
<p>Still planning for December? See our <a href="/occasion/christmas">Christmas corporate gifts</a> and <a href="/occasion/winter-gifting">winter gifting</a> range.</p>`,
    faqs: [
      {
        question: 'What are good New Year gifts for employees?',
        answer:
          '<p>Dated 2027 diaries, executive notebook gift sets, desk organisers, wireless chargers, earbuds and celebration hampers are the most popular New Year gifts for employees because they are used every day of the year.</p>',
      },
      {
        question: 'Do you have 2027 dated diaries?',
        answer:
          '<p>Yes. Our 2027 dated diary executive gift set includes a diary, pen and accessories with your logo. We also have undated A5 PU leather diaries and notebooks that work for any year.</p>',
      },
      {
        question: 'When should I order New Year corporate gifts?',
        answer:
          '<p>Place your order in early December so branded gifts are ready for distribution in the first week of January. Each product page shows its production lead time.</p>',
      },
      FAQ_BRANDING,
      FAQ_MOQ,
      FAQ_GST,
    ],
    products: [
      // Diaries & executive sets
      '2027-dated-diary-executive-4-in-1-gift-set', 'branded-a5-pu-leather-executive-notebook-diary',
      'write-plan-achieve-executive-notebook-with-gold-buckle-and-pen-set', 'inspire-tomorrow-black-notebook-with-gold-frame-clasp-and-pen-set',
      'midnight-black-executive-4-in-1-gift-set', 'royal-navy-gold-edge-executive-4-in-1-gift-set', 'heritage-tan-executive-4-in-1-gift-set',
      'saddle-tan-executive-4-in-1-gift-set', 'light-oak-executive-4-in-1-gift-set', 'woodgrain-executive-4-in-1-gift-set',
      'silver-bar-executive-4-in-1-set-in-magnetic-box-with-handle', 'textured-weave-notebook-4-in-1-set-in-magnetic-box-with-handle',
      'bamboo-finish-eco-executive-4-in-1-set', 'cork-finish-eco-executive-4-in-1-set', 'khaki-ribbed-premium-executive-gift-set-with-gold-accessory',
      // Desk
      'premium-genuine-leather-desk-organizer-set-executive', 'vegan-leather-desk-valet-tray-organizer', 'wooden-laser-engraved-desk-name-plate',
      'wooden-multi-compartment-desk-organizer', 'deskdock-premium-leather-desk-organizer', 'bamboo-eco-desk-drawer-organizer-multi-slot-nestasia-class',
      'wooden-pen-stand-holder',
      // Tech
      'ambrane-3-in-1-wireless-charging-station-phone-watch-earbuds', 'anker-maggo-3-in-1-qi2-15w-charging-station-adapter-included',
      'portronics-freedom-15-plus-wireless-charging-phone-stand', 'urbn-10000mah-225w-magsafe-wireless-power-bank',
      'noise-colorfit-pro-4-amoled-smartwatch-bt-calling-7-day', 'redmi-mi-smart-fitness-band', 'ultrahuman-ring-air---smart-ring-sleeprecoveryhrv-no-subscription',
      'boat-airdopes-141-tws-earbuds', 'oneplus-nord-buds-3r-tws-earbuds',
      // Celebration & wellness
      'ferrero-rocher-gift-pack', 'lindt-lindor-milk-chocolate-gift-pack-box-200g-swiss', 'smoor-celebration-pack',
      'happilo-dry-fruit-celebration-gift-box-dove', 'happilo-dry-fruit-celebration-gift-box-robin', 'zoroy-royal-peacock-luxury-hamper',
      'generic-customised-festive-combo-hamper', 'tgl-co-luxe-gold-festive-coffee-gift-set',
      'p-tal-handcrafted-copper-water-bottle', 'borosil-eco-copper-bottle-1-l-matte-green',
    ],
  },

  // ─────────────────────────── WINTER GIFTING ───────────────────────────
  {
    slug: 'winter-gifting',
    metaTitle: 'Winter Gifts for Employees — Hoodies, Flasks & Hampers | GIVOO',
    metaDescription:
      'Bulk winter corporate gifts — branded hoodies, thermal flasks, insulated mugs, tea & coffee sets and dry-fruit hampers. Instant per-unit pricing, GST invoice.',
    description:
      '<p><strong>Winter gifts for employees and clients</strong> that keep them warm all season — branded hoodies, vacuum flasks, insulated mugs, tea and coffee gift sets and dry-fruit hampers.</p><p>Every product shows a transparent per-unit price with logo branding included, and prices step down as your quantity grows. Mix and match into a custom winter gift pack in minutes.</p>',
    contentBelow: `<h2>Winter gift ideas for employees</h2>
<p>The best winter corporate gifts are practical and cosy — things your team will reach for every cold morning.</p>
<ul>
<li><strong>Hoodies &amp; sweatshirts</strong> — heavyweight cotton fleece hoodies with your logo; the most-worn winter merchandise.</li>
<li><strong>Thermal flasks &amp; bottles</strong> — vacuum-insulated flasks from Milton, Borosil and Cello that keep drinks hot for hours.</li>
<li><strong>Insulated mugs &amp; tumblers</strong> — flip-lid travel mugs and coffee tumblers for the commute.</li>
<li><strong>Hot beverage kits</strong> — masala chai, assorted teas and coffee gift sets, paired with a branded mug.</li>
<li><strong>Dry fruits &amp; nuts</strong> — a traditional Indian winter gift, in premium celebration boxes.</li>
</ul>
<h2>Winter gift sets</h2>
<p>Want it ready-made? Flask-and-mug gift sets in a premium box combine a vacuum flask with one or two mugs — an easy winter gift for both employees and clients.</p>
<h2>Winter gifts by budget</h2>
<ul>
<li><strong>Under ₹500</strong> — ceramic mugs, steel tumblers, tea tins.</li>
<li><strong>₹500 – ₹1,500</strong> — vacuum flasks, insulated travel mugs, coffee and tea gift sets.</li>
<li><strong>₹1,500 – ₹3,000</strong> — hoodies, flask-and-mug gift sets, dry-fruit boxes.</li>
<li><strong>₹3,000+</strong> — premium hampers and 7-in-1 executive flask sets.</li>
</ul>
<p>Gifting for the holidays? See our <a href="/occasion/christmas">Christmas corporate gifts</a> and <a href="/occasion/new-year">New Year gifts</a>.</p>`,
    faqs: [
      {
        question: 'What are the best winter gifts for employees?',
        answer:
          '<p>Branded hoodies, vacuum flasks, insulated coffee mugs, tea and coffee gift sets and dry-fruit hampers are the most popular winter gifts for employees in India.</p>',
      },
      {
        question: 'Can I get hoodies printed with my company logo?',
        answer:
          '<p>Yes. Our cotton fleece hoodies are branded with your logo, and the printing cost is already included in the per-unit price. Choose sizes and colours when you build your order.</p>',
      },
      {
        question: 'How long do your vacuum flasks keep drinks hot?',
        answer:
          '<p>Double-wall vacuum-insulated flasks typically keep drinks hot for several hours. Check each product page for the brand\'s stated insulation time and capacity.</p>',
      },
      FAQ_BRANDING,
      FAQ_MOQ,
      FAQ_GST,
    ],
    products: [
      // Apparel
      '320-gsm-brushed-cotton-fleece-hoodie-sweatshirt', 'pure-cotton-fleece-hoodie-sweatshirt-heavyweight-blank', 'heavyweight-oversized-hoodie-retail-streetwear-grade-blank',
      // Flasks & bottles
      'milton-thermosteel-flask', 'borosil-thermo-matte-black-vacuum-insulated-bottle-1l', 'generic-stainless-steel-vacuum-flask',
      'cello-duro-kent-thermosteel-bottle', 'milton-thermosteel-duo-dlx-750-ml', 'generic-oem-double-wall-vacuum-steel-bottle',
      'insulated-steel-bottle-750ml', 'vaya-drynk-with-gulper-lid-2-cups-gold',
      'stainless-steel-vacuum-flask-temperature-display-standard', 'stainless-steel-vacuum-insulated-bottle-500-ml',
      // Mugs & tumblers
      'milton-thermosteel-insulated-coffee-mug-300-ml-flip-top', 'generic-double-wall-flip-top-travel-mug-350-ml', 'stainless-steel-travel-mug-400-ml',
      'stainless-steel-flip-lid-coffee-tumbler-400-ml', 'stainless-steel-coffee-tumbler-350-ml', 'milton-malmo-thermosteel-tumbler',
      'milton-stainless-steel-tumbler-with-lid-415-ml', 'vaya-popcup-insulated-steel-tumbler', 'chumbak-farmhouse-coffee-mug',
      'chumbak-marigold-mug-handpainted-stoneware', 'nestasia-cresta-coffee-mug-set', 'nestasia-cresta-daily-coffee-mug-set',
      'generic-white-ceramic-coffee-mug-printable',
      // Tea & coffee
      'vahdam-indias-original-masala-chai-tea-tin-gift-set-50g', 'vahdam-blush-assorted-teas-gift-set', 'delighted-cheer-assorted-tea-gift-box',
      'timeless-harmony-wooden-tea-gift-box', 'generic-wooden-chest-tea-gift-box', 'tgl-co-luxe-gold-festive-coffee-gift-set',
      'sleepy-owl-instant-coffee-gift-pack', 'sleepy-owl-tumbler-double-walled-gift-set-base',
      // Flask gift sets
      'flask-and-twin-mug-sharing-set', 'black-executive-6-in-1-flask-and-mug-gift-set', 'black-executive-7-in-1-flask-and-twin-mug-gift-set',
      'bamboo-finish-6-in-1-flask-and-mug-gift-set', 'cork-finish-6-in-1-flask-and-mug-gift-set', 'swirl-notebook-flask-and-mug-6-in-1-gift-set',
      'black-and-wood-vacuum-bottle-and-twin-tumbler-set', 'two-tone-blue-5-in-1-vacuum-flask-gift-set', 'emerald-pu-leather-5-in-1-vacuum-flask-gift-set',
      // Dry fruits
      'happilo-dry-fruit-celebration-gift-box-dove', 'happilo-dry-fruit-celebration-gift-box-robin', 'happilo-dry-fruit-celebrations-gift-box-kaze-750g-top-of-range',
      'happilo-dry-fruit-celebrations-gift-box-zefa', 'farmley-7-in-1-trail-mix-160g-plain', 'nutty-gritties-platinum-classic-roasted-salted-nuts-gift-box-600g',
      'generic-filled-dry-fruit-gift-box', 'happilo-premium-trail-mix-international-healthy-nutmix-plain',
      // Cosy
      'cappucino-candle', 'cocoflora-candle',
    ],
  },

  // ───────────────────────── WEDDING & ANNIVERSARY ─────────────────────────
  {
    slug: 'wedding-anniversary',
    metaTitle: 'Wedding Return Gifts & Anniversary Gifts in Bulk | GIVOO',
    metaDescription:
      'Bulk wedding return gifts and anniversary gifts — urli candles, mithai candle boxes, jewellery boxes, photo frames & gourmet hampers. Instant per-unit pricing.',
    description:
      '<p><strong>Wedding return gifts and anniversary gifts in bulk</strong> — handcrafted urli and rose candles, mithai-themed candle boxes, jewellery boxes, photo frames, tea-light holders and gourmet hampers your guests will love.</p><p>Every product shows a transparent per-unit price, and prices step down as your quantity grows — ideal for weddings, receptions, work anniversaries and couple gifting.</p>',
    contentBelow: `<h2>Wedding return gift ideas</h2>
<p>A good wedding return gift is beautiful, easy to carry and feels personal. Our most-loved picks:</p>
<ul>
<li><strong>Urli &amp; floral candles</strong> — lotus urli, phool urli and rose candles that suit every Indian wedding theme.</li>
<li><strong>Mithai candle boxes</strong> — laddoo, barfi and mithai-shaped candles in festive gift boxes.</li>
<li><strong>Tea-light holders</strong> — Lippan art, rangoli and mandala designs, handmade by artisans.</li>
<li><strong>Gourmet gifts</strong> — dry-fruit boxes, chocolates and tea gift sets in premium packaging.</li>
</ul>
<h2>Anniversary gifts — for couples and for employees</h2>
<p>For a couple's anniversary, choose a jewellery box, a coffee mug set for two or a photo frame. For <strong>work anniversaries</strong>, a premium hamper, a candle gift set or a personalised keepsake is a warm way to say thank you for the years of service.</p>
<h2>Wedding gifts by budget</h2>
<ul>
<li><strong>Under ₹500</strong> — tea-light holders, small urli candles, crochet keepsakes.</li>
<li><strong>₹500 – ₹1,500</strong> — candle gift sets, mithai boxes, jewellery boxes, photo frames.</li>
<li><strong>₹1,500+</strong> — premium dry-fruit hampers, luxury gift hampers and travel sets for the couple.</li>
</ul>
<p>Looking for festive gifting too? Explore our <a href="/occasion/christmas">Christmas gifts</a> and <a href="/occasions">all occasions</a>.</p>`,
    faqs: [
      {
        question: 'What are good wedding return gifts for guests?',
        answer:
          '<p>Urli and floral candles, mithai-themed candle boxes, handmade tea-light holders, dry-fruit boxes and chocolates are popular wedding return gifts — they look premium, travel well and suit every budget.</p>',
      },
      {
        question: 'Can I order wedding return gifts in bulk?',
        answer:
          '<p>Yes. Every product is priced per unit and the price steps down automatically as your quantity grows, so ordering 50, 200 or 500 return gifts is simple and transparent.</p>',
      },
      {
        question: 'What should I gift employees on a work anniversary?',
        answer:
          '<p>Premium hampers, candle gift sets, jewellery boxes, photo frames and personalised keepsakes make thoughtful work anniversary gifts that recognise years of service.</p>',
      },
      {
        question: 'Can I add a custom message or name to the gifts?',
        answer:
          '<p>Yes. You can add your branding, names or a personal message, and include a thank-you card with each gift when you build your pack.</p>',
      },
      FAQ_MOQ,
      FAQ_GST,
    ],
    products: [
      // Candles & décor
      'elephant-pair-candle-set', 'glow-heaven-duo', 'classic-duo-set', 'urli-gift-box-set-of-four', 'urli-gift-set-3-5-inch', 'urli-gift-set-4-5-inch',
      'lotus-urli-candle-4-5-inch', 'lotus-urli-candle-6-5-inch', 'lotus-pond-candle-small', 'lotus-pond-candle-medium', 'metal-jars-gift-set',
      'shubh-labh-gift-set', 'evil-eye-gift-box', 'evil-eye-gift-set', 'mithai-box-big', 'mithai-box-small', 'laddo-barfi-box', 'mini-succulents-set-of-four',
      // Tea-light holders
      'lippan-art-t-light-candle-holder', 'rangoli-patches-t-light-candle-holder', 'dot-mandala-t-light-candle-holder',
      'designer-hand-made-t-light-candle-holder-circle', 'designer-hand-made-t-light-candle-holder-square', 'bead-ring-t-light-candle-holder',
      // Keepsakes & jewellery
      'mini-travel-jewellery-box', 'resin-earings', 'resin-pendant', 'dual-tone-wooden-table-photo-frame', 'crochet-coasters-with-basket-set-of-6',
      'nestasia-cresta-coffee-mug-set', 'vaya-drynk-with-gulper-lid-2-cups-gold',
      // Gourmet
      'happilo-dry-fruit-celebrations-gift-box-kaze-750g-top-of-range', 'zoroy-maharani-hexagon-gift-hamper', 'zoroy-royal-peacock-luxury-hamper',
      'ferrero-rocher-gift-pack', 'lindt-lindor-milk-chocolate-gift-pack-box-200g-swiss', 'timeless-harmony-wooden-tea-gift-box',
      'farmley-festive-delights-dry-fruits-combo-gift-pack', 'nutty-gritties-celebrating-traditions-gift-box', 'smoor-celebration-pack',
      // Honeymoon / couple travel
      'nappa-dori-weekender-bag-canvas-genuine-leather', 'nappa-dori-passport-case-genuine-leather', 'leather-talks-ambient-passport-cover-with-pouch',
    ],
  },
]

const isEmpty = (v: unknown) => v == null || (typeof v === 'string' && v.trim() === '') || (Array.isArray(v) && v.length === 0)

async function main() {
  console.log(APPLY ? '*** APPLY MODE — writing to database ***' : '--- dry run (pass --apply to write) ---')

  for (const plan of PLANS) {
    const occ = await prisma.occasionConfig.findUnique({ where: { slug: plan.slug } })
    if (!occ) {
      console.log(`\n[${plan.slug}] NOT FOUND — skipped`)
      continue
    }

    const found = await prisma.product.findMany({
      where: { slug: { in: plan.products }, isPack: false, status: 'active' },
      select: { id: true, slug: true, occasions: { where: { occasionId: occ.id }, select: { occasionId: true } } },
    })
    const missing = plan.products.filter((s) => !found.some((p) => p.slug === s))
    const toLink = found.filter((p) => p.occasions.length === 0)

    const data: Record<string, unknown> = {}
    if (isEmpty(occ.metaTitle)) data.metaTitle = plan.metaTitle
    if (isEmpty(occ.metaDescription)) data.metaDescription = plan.metaDescription
    if (isEmpty(occ.description)) data.description = plan.description
    if (isEmpty(occ.contentBelow)) data.contentBelow = plan.contentBelow
    if (isEmpty(occ.faqs)) data.faqs = plan.faqs

    console.log(`\n[${plan.slug}] products: ${found.length} matched, ${toLink.length} new links, ${found.length - toLink.length} already linked`)
    if (missing.length) console.log(`  missing/inactive slugs: ${missing.join(', ')}`)
    console.log(`  content fields to fill: ${Object.keys(data).join(', ') || '(none — all already set)'}`)
    console.log(`  metaTitle ${plan.metaTitle.length} chars, metaDescription ${plan.metaDescription.length} chars`)

    if (!APPLY) continue
    await prisma.$transaction([
      prisma.productOccasion.createMany({
        data: toLink.map((p) => ({ productId: p.id, occasionId: occ.id })),
        skipDuplicates: true,
      }),
      ...(Object.keys(data).length ? [prisma.occasionConfig.update({ where: { id: occ.id }, data })] : []),
    ])
    console.log('  ✓ written')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
