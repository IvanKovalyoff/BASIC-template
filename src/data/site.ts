/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  SITE CONFIGURATION — single source of truth for all content & structure
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  HOW TO CUSTOMISE FOR A NEW PROJECT
 *  ────────────────────────────────────────────────────────────────────────
 *  1. Fill in every value marked with  ← REPLACE
 *  2. Replace placeholder images in src/assets/ with real client images
 *  3. Update src/data/meta.ts  (title, description, OG image, lang…)
 *  4. Update _tokens.scss      (brand colors, spacing, border-radius)
 *  5. Run `npm run dev` and iterate
 *
 *  What you should NOT need to touch for a typical project:
 *  - Any .tsx component or section file (structure stays the same)
 *  - Any .module.scss file (visual style is driven by tokens)
 *  - vite.config.ts, tsconfig.json, netlify.toml, package.json
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ─── Asset imports ──────────────────────────────────────────────────────────
// Replace with your actual product / service images (webp recommended).
import offerImg1 from '../assets/offer/images/offer-1.webp';
import offerImg2 from '../assets/offer/images/offer-2.webp';
import offerImg3 from '../assets/offer/images/offer-3.webp';
import offerImg4 from '../assets/offer/images/offer-4.webp';

// ─── Meta (re-exported for convenience) ─────────────────────────────────────
export { siteMeta } from './meta';

// ─── Helpers ────────────────────────────────────────────────────────────────
const toTelHref = (phoneDisplay: string) =>
  `tel:${phoneDisplay.replace(/\s+/g, '').replace(/\(0\)/g, '')}`;

// ─── Types ──────────────────────────────────────────────────────────────────
export type NavItem = { id: string; label: string };

// ─── Section IDs ────────────────────────────────────────────────────────────
/**
 * Single source of truth for all anchor IDs used in:
 *  • <section id={SECTION_IDS.xxx}> inside each section component
 *  • href={`#${SECTION_IDS.xxx}`} in Header nav and Hero buttons
 *
 * Rename values here only — keep keys the same (they're used in code).
 * IDs must be slug-safe: lowercase letters, numbers, hyphens.
 */
export const SECTION_IDS = {
  offer:      'offer',          // ← RENAME value if desired
  advantages: 'why-us',
  process:    'how-it-works',
  about:      'about',
  contact:    'contact',
} as const;

// ─── Company ─────────────────────────────────────────────────────────────────
const company = {
  name:       'Your Brand',           // ← REPLACE: short trade name used across the site
  fullName:   'Your Brand Ltd.',      // ← REPLACE: full legal name (used in GDPR clause)
  address:    '123 Main Street',      // ← REPLACE
  city:       'Your City',            // ← REPLACE
  postalCode: '00-000',               // ← REPLACE
  nip:        '000-000-00-00',        // ← REPLACE: VAT / tax ID (remove if not applicable)
  regon:      '000000000',            // ← REPLACE: business registry no. (remove if not applicable)
  krs:        '0000000000',           // ← REPLACE: company register no. (remove if not applicable)
};

// ─── Main site config ────────────────────────────────────────────────────────
export const site = {
  company,

  // ── Navigation ─────────────────────────────────────────────────────────────
  nav: {
    /**
     * Rendered in the desktop header and the mobile drawer.
     * Each `id` MUST match the corresponding SECTION_IDS value above.
     * `label` is the visible link text — translate freely.
     */
    items: [
      { id: SECTION_IDS.offer,      label: 'Services'      }, // ← REPLACE labels
      { id: SECTION_IDS.advantages, label: 'Why Us'        },
      { id: SECTION_IDS.process,    label: 'How It Works'  },
      { id: SECTION_IDS.about,      label: 'About'         },
      { id: SECTION_IDS.contact,    label: 'Contact'       },
    ] satisfies NavItem[],
  },

  // ── Hero section ───────────────────────────────────────────────────────────
  hero: {
    /**
     * Small badge displayed above the H1.
     * Good for: category, unique value prop, promo label.
     * Example: 'Artisan Bakery · Est. 2015'
     */
    kicker: 'Your Category · Short Value Statement', // ← REPLACE

    /**
     * Main H1 heading — your brand or product name.
     * Keep it short; the font is large and impactful.
     */
    title: 'Your Brand Name', // ← REPLACE

    /**
     * Supporting paragraph — 1–2 sentences explaining what you do and for whom.
     */
    lead: 'Describe what makes your product or service unique and who it is for. Keep it concise — one to two sentences maximum.', // ← REPLACE

    ctaLabel: 'Get in Touch',               // ← REPLACE
    ctaHref:  `#${SECTION_IDS.contact}`,
  },

  // ── Offer / Services section ───────────────────────────────────────────────
  offer: {
    title:       'Our Services',            // ← REPLACE
    description: 'Briefly describe the range of services or products you offer and invite visitors to enquire.', // ← REPLACE

    itemCtaLabel: '➜ Ask for details',     // ← REPLACE
    itemCtaHref:  `#${SECTION_IDS.contact}`,

    /**
     * Offer cards — typically 3 or 4 items work best in the grid.
     * Replace images in src/assets/offer/images/.
     */
    items: [
      {
        title: 'Service / Product One',    // ← REPLACE
        desc:  'Short description of this service or product. One to two sentences highlighting the key benefit.', // ← REPLACE
        img:   offerImg1,
      },
      {
        title: 'Service / Product Two',    // ← REPLACE
        desc:  'Short description of this service or product. One to two sentences highlighting the key benefit.',
        img:   offerImg2,
      },
      {
        title: 'Service / Product Three',  // ← REPLACE
        desc:  'Short description of this service or product. One to two sentences highlighting the key benefit.',
        img:   offerImg3,
      },
      {
        title: 'Service / Product Four',   // ← REPLACE
        desc:  'Short description of this service or product. One to two sentences highlighting the key benefit.',
        img:   offerImg4,
      },
    ],
  },

  // ── Advantages / Why Us section ────────────────────────────────────────────
  advantages: {
    title:       'Why Choose Us',          // ← REPLACE
    description: 'Highlight 3–4 key reasons clients trust you.', // ← REPLACE

    /**
     * Advantage cards — 3 or 4 items.
     * `icon` can be an emoji or replaced with an SVG component.
     */
    items: [
      {
        title: 'Advantage One',            // ← REPLACE
        desc:  'One or two sentences explaining this benefit clearly and concisely.', // ← REPLACE
        icon:  '✦',                        // ← REPLACE with relevant emoji or icon
      },
      {
        title: 'Advantage Two',
        desc:  'One or two sentences explaining this benefit clearly and concisely.',
        icon:  '✦',
      },
      {
        title: 'Advantage Three',
        desc:  'One or two sentences explaining this benefit clearly and concisely.',
        icon:  '✦',
      },
      {
        title: 'Advantage Four',
        desc:  'One or two sentences explaining this benefit clearly and concisely.',
        icon:  '✦',
      },
    ],
  },

  // ── Process / How It Works section ────────────────────────────────────────
  process: {
    title:       'How It Works',           // ← REPLACE
    description: 'Walk visitors through your simple, clear process in 3 steps.', // ← REPLACE

    /**
     * Exactly 3 steps work best visually.
     * Number badges (01, 02, 03) are added automatically.
     */
    steps: [
      {
        title: 'Step One',                 // ← REPLACE
        desc:  'Describe what happens in this step. Keep it action-oriented and visitor-focused.', // ← REPLACE
      },
      {
        title: 'Step Two',
        desc:  'Describe what happens in this step. Keep it action-oriented and visitor-focused.',
      },
      {
        title: 'Step Three',
        desc:  'Describe what happens in this step. Keep it action-oriented and visitor-focused.',
      },
    ],
  },

  // ── About Us section ───────────────────────────────────────────────────────
  about: {
    title: 'About Us', // ← REPLACE

    /** First paragraph — origin story, who you are, where you operate */
    text1:
      'Introduce your company: who you are, where you operate, and what defines your approach. This is a good place for your brand story.', // ← REPLACE

    mission: {
      before: 'Our mission:',                               // ← REPLACE if needed
      strong: 'your bold mission statement here',           // ← REPLACE — this will be <strong>
      after:  'A follow-up sentence elaborating on the mission and how it shapes everything you do.', // ← REPLACE
    },

    /**
     * Key stats displayed in a row of numbers.
     * 3–4 items work best. Use real data for credibility.
     * `num` accepts strings: '10+', '100%', '2020', 'MAX', etc.
     */
    numbers: [
      { num: '2020', desc: 'founded'             }, // ← REPLACE
      { num: '5+',   desc: 'years of experience' },
      { num: '100%', desc: 'your stat label'     },
      { num: '500+', desc: 'happy clients'        },
    ],
  },

  // ── Contact section ────────────────────────────────────────────────────────
  contact: {
    title:       'Contact',                // ← REPLACE
    description: 'Get in touch — we\'ll reply as soon as possible.', // ← REPLACE

    phone: {
      display: '+00 000 000 000',          // ← REPLACE: formatted display number
      get href() { return toTelHref(this.display); },
    },

    email:   'hello@yourdomain.com',       // ← REPLACE
    address: `${company.address}, ${company.postalCode} ${company.city}`,

    /**
     * Google Maps embed URL.
     * How to get: Google Maps → your location → Share → Embed a map → copy src="…"
     */
    mapEmbedUrl: 'https://www.google.com/maps?q=YOUR+CITY+YOUR+ADDRESS&output=embed', // ← REPLACE

    form: {
      /**
       * Netlify Forms form name.
       * ⚠ Must also match the `name` attribute in the hidden <form> in index.html.
       * Use something project-specific: e.g. 'contact-mybrand'
       */
      name:       'contact-form',          // ← REPLACE
      thanksPath: '/thanks.html',
    },
  },

  // ── Footer ─────────────────────────────────────────────────────────────────
  footer: {
    menuTitle: 'Menu',                     // ← REPLACE if needed
    infoTitle: 'Info',                     // ← REPLACE if needed

    noteLines: [
      `${company.name} · ${company.address}, ${company.postalCode} ${company.city}`,
      `VAT: ${company.nip}`,               // ← Remove or adapt to your region
    ],

    privacy: {
      label:        'Privacy Policy',
      pageLinkLabel:'Open as page',
      pageHref:     '/privacy.html',
    },

    /**
     * Social links — remove entries you don't need.
     * Supported kinds: 'facebook' | 'instagram' | 'x'
     */
    socials: [
      { kind: 'facebook',  href: 'https://www.facebook.com/YOUR_PAGE',  label: 'Facebook'   }, // ← REPLACE
      { kind: 'instagram', href: 'https://www.instagram.com/YOUR_PAGE', label: 'Instagram'  },
      { kind: 'x',         href: 'https://x.com/YOUR_HANDLE',           label: 'X / Twitter'},
    ] as const,

    copyright: (year: number) => `© ${year} ${company.name}`,
  },
};
