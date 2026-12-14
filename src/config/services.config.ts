/**
 * Services
 *
 * The rows on the homepage (Services.astro), one open at a time. A closed
 * row shows its number, title and first paragraph; the open row adds the
 * icon, the tags, the other paragraphs and the link. Set show to false to
 * leave the section off the homepage.
 */

export interface ServiceCard {
  num: string;
  /** The title, in one or two parts; the row shows them on one line. */
  title: [string] | [string, string];
  /** A Lucide icon (lucide.dev/icons), shown in the open row. */
  icon: string;
  tags: string[];
  /** One or more paragraphs. A paragraph may hold a link written as
   *  [text](url), Markdown style; everything else is plain text. */
  desc: string | string[];
  /** Optional: a link under the text. */
  link?: { href: string; label: string };
}

export const services = {
  show: true,
  title: 'Services',
  blurb: 'Six things we do, each with a fixed price and a set turnaround.',
  cards: [
    {
      num: '01',
      title: ['Websites'],
      icon: 'layout-template',
      tags: ['One-page sites', 'Business sites', 'Redesigns', 'Moves from Wix'],
      desc: [
        'A fast, professional website that works on every phone, from a single page to a full company site.',
        'One-page sites from £249, live in two working days. Business websites of up to five pages from £695, live in five. Redesigns, fixes and moves from Wix, Squarespace or WordPress are priced the same way: fixed, before we start.',
      ],
    },
    {
      num: '02',
      title: ['Online', 'shops'],
      icon: 'shopping-bag',
      tags: ['Shopify', 'Card payments', 'Delivery', 'Subscriptions'],
      desc: [
        'A shop you can run yourself, with card payments and delivery set up properly.',
        'Shopify shops from £1,295, or a simple shop with no monthly fees for smaller ranges. We can also move an existing shop over from Etsy, WooCommerce or Wix.',
      ],
    },
    {
      num: '03',
      title: ['Get', 'found'],
      icon: 'search',
      tags: ['Google Business Profile', 'Local SEO', 'Google Ads', 'Reviews'],
      desc: [
        'Show up when people nearby search for what you do.',
        'Google Business Profile setup from £79, local search work from £199, and ads on Google, Facebook and Instagram set up and tracked properly.',
      ],
    },
    {
      num: '04',
      title: ['Brand and', 'content'],
      icon: 'pen-tool',
      tags: ['Logos', 'Brand kits', 'Copywriting', 'Social graphics'],
      desc: [
        'A logo, colours and words that make a business look as good as it is.',
        'Logos from £199 and brand kits from £449. Website copy written for your customers, priced per page.',
      ],
    },
    {
      num: '05',
      title: ['Tools and', 'automation'],
      icon: 'workflow',
      tags: ['Bookings', 'AI assistants', 'Domains and email', 'Automations'],
      desc: [
        'The behind-the-scenes tools that save time and win customers.',
        'Online booking, an assistant that answers customers day and night, your own domain and email, and automations that connect the apps you already use.',
      ],
    },
    {
      num: '06',
      title: ['Care and', 'hosting'],
      icon: 'shield-check',
      tags: ['Hosting', 'Security', 'Updates', 'Small edits'],
      desc: [
        'Fast, secure hosting, and someone to ask when something needs changing.',
        'Care plans from £19 a month: hosting, security updates and small edits. Cancel any time and take your site with you.',
      ],
    },
  ] as ServiceCard[],
};
