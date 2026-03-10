/**
 * ─── META CONFIGURATION ─────────────────────────────────────────────────────
 *
 * This file contains ONLY plain values — no image imports, no Vite-specific
 * features — so it can be safely imported both in the app AND in vite.config.ts
 * for automatic HTML meta-tag injection (title, description, OG, Twitter).
 *
 * ❶ Edit this file for every new project.
 * ❷ Then rebuild/restart the dev server — index.html updates automatically.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteMeta = {
  /**
   * HTML <html lang="...">
   * Examples: 'en', 'pl', 'de', 'fr', 'es'
   */
  lang: 'en',

  /**
   * Browser tab title and OG/Twitter card title.
   * Recommended: "Brand Name — Short Tagline" (up to ~60 chars)
   * Example: 'Bloom Bakery — Artisan Bread & Pastries'
   */
  title: 'YOUR COMPANY — Short Tagline Here',

  /**
   * Meta description (shown in Google search results).
   * Recommended: 120–155 characters.
   * Example: 'We bake fresh artisan bread and pastries every morning using only natural ingredients.'
   */
  description:
    'Replace this with a concise description of your business and what you offer — around 120–155 characters.',

  /**
   * Canonical domain — set AFTER you connect a domain on Netlify.
   * Leave empty during development; Netlify will still build fine.
   * Example: 'https://yourdomain.com'
   */
  siteUrl: '',

  /**
   * OG / Twitter preview image.
   * Optimal size: 1200 × 630 px, JPEG or PNG.
   * Place the file in /public and reference it as '/og-image.png' (or any name).
   */
  ogImage: '/og-image.png',

  /**
   * Browser theme color (address bar on Android Chrome / PWA).
   * Use your primary dark/brand color.
   * Example: '#1a1a2e'
   */
  themeColor: '#0f172a',
};
