/**
 * The studio's texts, in one file.
 *
 * Everything a visitor reads about the studio is here: the homepage, the
 * About page, the contact page, the page intros, the sign-off. The name,
 * email, location and links are in site.config.ts.
 *
 * In the longer texts, `[text](url)` becomes a link and `**text**` bold
 * (see lib/rich.ts).
 */

/** The site's language: en, es, fr or nl (src/i18n/<code>.ts). */
export const language = 'en';

/**
 * The brand colour, as a hex code. The site works out the lighter and
 * darker shades from it (src/lib/brand.ts) and checks each shade's
 * contrast.
 */
export const brandColor: string = '#3b5bfd';

/** Dark mode only: no light/dark switch, and nothing stored in the
 *  visitor's browser. */
export const darkOnly: boolean = true;

/** The /components page. Off for the live site; still there in `pnpm dev`. */
export const showcase: boolean = false;

/** Homepage. */
export const home = {
  /** The page title in the browser tab and in search results. */
  title: 'Websites and online services at fixed prices',
  hero: {
    line1: 'Professional websites,',
    line2: { before: 'live in', accent: 'days,', after: 'not months.' },
    intro:
      'Fixed-price websites, shops and online services for businesses and individuals. Every order gets a launch window: the date your site goes live, agreed before we start.',
  },
  /** The section the droplet lands in. */
  reel: {
    title: 'Everything online, from one place.',
    blurb: 'Websites, shops, Google, email, bookings and assistants that answer customers. One studio, one price, agreed before we start.',
  },
  /** The card the droplet opens into; its words light up as you scroll. */
  statement: {
    label: 'How we work',
    phrases: [
      { text: 'A fixed price' },
      { text: 'agreed up front,', accent: true },
      { text: 'a preview' },
      { text: 'before you pay in full,', accent: true },
      { text: 'and a site you' },
      { text: 'own outright.', accent: true },
    ],
    button: 'About the studio',
  },
  projects: {
    title: 'Our work',
    blurb: 'Shops and websites designed and built by the studio.',
  },
  blog: {
    title: 'Guides',
    blurb: 'Plain-English guides to getting a business online.',
  },
};

/** The About page. */
export const about = {
  description: 'About Launch Window, a UK web studio and part of Strata HQ.',
  hero: {
    title: 'Launch Window',
    intro:
      'Launch Window is a web studio in the UK and part of Strata HQ. We design and build websites, online shops and tools for businesses of every size, and for anyone who needs a place online.',
    facts: [
      { label: 'Based in', value: 'United Kingdom' },
      { label: 'Part of', value: 'Strata HQ' },
      { label: 'Prices', value: 'Fixed, agreed up front' },
      { label: 'Replies', value: 'Within one working day' },
    ],
    photoAlt: '',
  },
  timeline: {
    label: 'Strata HQ so far',
    title: 'Built for ourselves first',
    items: [
      { year: '2025', text: 'Strata, a guide to AI tools for business, goes live.' },
      {
        year: '2026',
        text: 'Kaiku, a homeware and garden shop that shows products in a customer’s own photo, and Ugly Puffs, a shop that turns any photo into a pillow.',
      },
      { year: 'Now', text: 'Launch Window: the same work, for other businesses, at fixed prices.' },
    ],
  },
  craft: {
    title: 'Design and build,',
    accent: 'under one roof',
    lead: 'Every site is designed, built and looked after in one place.',
    text: 'Nothing is handed between agencies and freelancers, so nothing gets lost between the design and the finished site, and you always know who to ask.',
  },
  work: {
    label: 'Recent work',
    title: 'A few projects',
  },
  tools: {
    label: 'Tools',
    title: 'What we build with',
    text: 'Astro for fast websites, Shopify for shops, Stripe for payments, and Cloudflare to keep everything quick and secure.',
  },
};

/** The page intros. */
export const pages = {
  projects: {
    description: 'Websites and shops by Launch Window.',
    blurb: 'Shops and websites designed and built by the studio.',
    /** Under "Client" for a project without a `client`: the studio's own brands. */
    noClient: 'Strata HQ',
  },
  blog: {
    description: 'Guides to getting a business online, by Launch Window.',
    blurb: 'Plain-English guides: what things cost, what to ask, and what actually matters.',
  },
  contact: {
    description: 'Contact Launch Window about a website, shop or online service.',
    title: 'Let’s build yours',
    accent: 'yours',
    blurb: 'A new website, a shop, or a fix for the one you have? Tell us what you need and we’ll reply within one working day.',
  },
};

/** The sign-off above the footer on most pages. */
export const signOff = {
  title: ['Book your', 'launch window.'],
  text: 'A new website, a shop, or a fix for the one you have? Tell us what you need and we’ll give you a date.',
  contactLabel: 'Start a project',
  whatsappLabel: 'WhatsApp us',
};

/** The signup under every post. Off until there's a newsletter to send. */
export const newsletter = {
  show: false,
  title: 'New guides by email',
  text: 'Get an email when we publish a new guide.',
};

/** The line beside the copyright in the footer. */
export const footer = {
  tagline: 'Websites and online services at fixed prices',
};
