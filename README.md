# Landing BASIC — GitHub Template

A production-ready single-page landing template built with **React + TypeScript + Vite + SCSS Modules**, deployable to Netlify in minutes.

**Key idea:** To create a new project from this template you change exactly **two files**:
- `src/data/site.ts` — all content (text, links, images, company data)
- `src/styles/_tokens.scss` — all design tokens (colors, spacing, radii)

Everything else — components, layout, animations, SEO, forms — works automatically.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + TypeScript | UI components |
| Vite 5 | Dev server & bundler |
| SCSS Modules | Scoped component styles |
| vite-plugin-html | Auto-injects meta tags into `index.html` from `src/data/meta.ts` |
| Netlify Forms | Zero-config contact form with SPAM protection |
| ESLint + Prettier + jsx-a11y | Code quality & accessibility linting |
| GitHub Actions | CI: typecheck → lint → format → build |

---

## Quick Start

### 1. Use this template

Click **"Use this template"** on GitHub → create your new repo.

### 2. Clone & install

```bash
git clone https://github.com/YOUR_ORG/YOUR_REPO.git
cd YOUR_REPO
npm install
npm run dev        # → http://localhost:3000
```

### 3. Customise content

Open **`src/data/site.ts`** and fill in every value marked with `← REPLACE`.

```ts
// Minimal changes for a new project:
const company = {
  name:     'Your Brand',          // ← trade name used across the site
  fullName: 'Your Brand Ltd.',     // ← legal name for GDPR clause
  address:  '123 Main Street',
  city:     'Your City',
  // ...
};

export const site = {
  hero: {
    title:    'Your Brand Name',   // ← big H1 heading
    kicker:   'Your Category · Value Prop',
    lead:     'One or two sentences about what you do.',
    ctaLabel: 'Get in Touch',
  },
  // ... offer, advantages, process, about, contact, footer
};
```

### 4. Customise design

Open **`src/styles/_tokens.scss`** and set your brand colors, radii, and spacing.

```scss
:root {
  --bg:     #fbf7f2;      /* main background */
  --accent: #b85c38;      /* primary brand color — buttons, highlights */
  --text:   #141316;      /* body text */
  // radii, shadows, section spacing...
}
```

### 5. Update meta / SEO

Open **`src/data/meta.ts`** and fill in `title`, `description`, `siteUrl`, `themeColor`.  
These are automatically injected into every `<head>` tag in `index.html` at build time.

### 6. Replace images

| Image | Path | Recommended size |
|-------|------|-----------------|
| Hero  | `src/assets/hero/images/hero.webp` | ~800×600 px |
| Offer 1–4 | `src/assets/offer/images/offer-1.webp` … `offer-4.webp` | ~600×400 px |
| About | `src/assets/about-us/about-us.png` | ~600×400 px |
| Logo (dark) | `src/assets/header/pictures/logo.svg` | SVG |
| Logo (white) | `src/assets/footer/pictures/logo-white.svg` | SVG |
| OG image | `public/og-image.png` | 1200×630 px |
| Favicon | `public/favicon.svg` | SVG |

### 7. Configure Netlify Forms

1. In `src/data/site.ts` set `contact.form.name` to something project-specific (e.g. `'contact-mybrand'`)
2. Update the matching `name` attribute in the hidden `<form>` at the bottom of `index.html`
3. Netlify auto-detects the form on first deploy — no dashboard config needed

### 8. Deploy to Netlify

**Option A — Connect repo (recommended):**
1. Push your repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → Add new site → Import from Git
3. Build command: `npm run build` | Publish directory: `dist` (pre-filled from `netlify.toml`)
4. Deploy ✅

**Option B — Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## Project Structure

```
src/
├── assets/                    # Images and SVG icons
│   ├── header/pictures/       # Logo, burger, phone icons
│   ├── footer/pictures/       # White logo, social icons
│   ├── hero/images/           # Hero section image
│   ├── offer/images/          # Offer card images (offer-1 … offer-4.webp)
│   └── about-us/              # About section image
│
├── components/
│   ├── Header/                # Sticky header + mobile drawer
│   └── Footer/                # Footer with nav, socials, copyright
│
├── sections/
│   ├── Hero/                  # Full-width hero with CTA buttons
│   ├── Offer/                 # 4-card product/service grid
│   ├── Advantages/            # Icon + text benefit cards
│   ├── Process/               # Numbered 3-step process
│   ├── About/                 # Text + key numbers
│   └── Contact/               # Info card + Netlify form
│
├── data/
│   ├── meta.ts                # SEO meta (injected into index.html by Vite)
│   └── site.ts                # ★ ALL content lives here
│
└── styles/
    ├── _tokens.scss            # ★ ALL design tokens (colors, spacing, radii)
    ├── _mixins.scss            # Responsive breakpoints, typography mixins
    └── global.scss             # Base resets, typography scale, utility classes
```

---

## Available Scripts

```bash
npm run dev            # Start dev server on http://localhost:3000
npm run build          # Type-check + production build → dist/
npm run preview        # Preview the production build locally
npm run lint           # ESLint (0 warnings allowed)
npm run lint:fix       # ESLint with auto-fix
npm run format         # Prettier format all src files
npm run format:check   # Prettier check (used in CI)
npm run typecheck      # TypeScript type check without emitting files
```

---

## Section IDs

Section anchor IDs are defined once in `src/data/site.ts`:

```ts
export const SECTION_IDS = {
  offer:      'offer',
  advantages: 'why-us',
  process:    'how-it-works',
  about:      'about',
  contact:    'contact',
} as const;
```

These are used in both `<section id={SECTION_IDS.xxx}>` and `href={#${SECTION_IDS.xxx}}` throughout the app, so renaming a value here updates all links automatically.

---

## Accessibility

- All interactive elements have accessible labels (`aria-label`, `aria-expanded`, `aria-hidden`)
- Images use `alt=""` (decorative) or descriptive alt text where needed
- Form fields are properly labelled
- `eslint-plugin-jsx-a11y` enforces a11y rules at lint time
- Color contrast should be verified for your custom `--accent` / `--bg` / `--text` tokens (use [https://webaim.org/resources/contrastchecker/](https://webaim.org/resources/contrastchecker/))

---

## Checklist for New Projects

- [ ] `src/data/meta.ts` — title, description, lang, themeColor, siteUrl
- [ ] `src/data/site.ts` — all `← REPLACE` values filled in
- [ ] `src/styles/_tokens.scss` — brand colors, radii
- [ ] Images replaced in `src/assets/` and `public/`
- [ ] `public/site.webmanifest` — name, short_name, theme_color
- [ ] `public/sitemap.xml` — real domain URL and date
- [ ] `public/robots.txt` — real sitemap URL
- [ ] `public/privacy.html` — all `[BRACKETS]` replaced with real legal data
- [ ] `public/thanks.html` — localised text
- [ ] `index.html` — hidden form `name` matches `site.contact.form.name`
- [ ] Google Fonts in `index.html` — updated if fonts changed
- [ ] Netlify site connected and custom domain configured
- [ ] OG image created at 1200×630 px
- [ ] Favicon created as SVG

---

## License

MIT — use freely for client projects.
