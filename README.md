# Hassan Ahmed Hassan — Portfolio

Source code for the personal portfolio of Hassan Ahmed Hassan, a Blockchain & Backend Software Engineer based in Egypt.

The site leads with four Solidity contracts deployed on Ethereum Sepolia, each with a live demo, verified source, a dedicated case study and an honest account of its limits. Backend engineering (Go, PostgreSQL) sits beside them, followed by security and testing evidence, experience, writing and contact details.

Live: [my-portfolio-dun-delta-91.vercel.app](https://my-portfolio-dun-delta-91.vercel.app)

## Highlights

- **Design system** — paper-and-ink layout in three colours: warm paper `#F4F2EC`, near-black ink `#15150F` and one seal-red accent `#A53F28` used sparingly. Outfit for display, Geist for text, Geist Mono for small technical labels, Instrument Serif italic only for the accent word in a heading. Liquid-glass navigation and dialog, soft 20px surfaces, no gradient text and no decorative borders. Full light and dark themes driven by CSS custom properties, both checked for WCAG AA text contrast.
- **Motion** — one deliberate motion moment: the theme switch reveals the other theme in a circle that grows from the toggle, using the View Transitions API. Everything else is a short transform/opacity reveal driven by a small `requestAnimationFrame` listener and one CSS entrance on the hero — no animation library. Every animation stops under `prefers-reduced-motion`.
- **Case studies** — four static pages at `/projects/[slug]`: CrowdFund, Three Key Vault, English Auction and Token Vesting. Every page covers problem and approach, real screenshots, an architecture diagram, decisions and trade-offs, security notes, test results, limitations, next steps and one code excerpt.
- **HIRE ME dialog** — a native `<dialog>` with focus trap, Escape-to-close, focus return, prefilled `mailto:` subject and a copy-email button with a live status message. Reachable from the navigation at all times and from the hero, contact section and case-study footers.
- **Truthful content** — all project facts, test counts, coverage figures and limitations live in typed data files and match the repositories. Coverage is never presented as a security audit.
- **Performance and SEO** — static rendering, minimal client JavaScript, AVIF/WebP images, metadata and per-case Open Graph tags, generated OG image, JSON-LD `Person`, sitemap, robots and SVG favicon.
- **Accessibility** — semantic landmarks, skip link, keyboard-operable navigation and dialog, visible focus rings, descriptive alt text, AA text contrast in both themes and `prefers-reduced-motion` support.
- **Security headers** — Content Security Policy, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` configured in `next.config.ts`. External links use `rel="noopener noreferrer"`.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 with CSS custom properties |
| Fonts | `next/font` self-hosted Google Fonts (Outfit, Geist, Geist Mono, Instrument Serif) |
| Images | `next/image` with `sharp` |
| Hosting | Vercel |

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

```bash
npm run dev        # start the development server
npm run build      # production build and type-check
npm run start      # serve the production build
npm run typecheck  # TypeScript check without emitting
```

### Environment

One variable controls the absolute site URL used by metadata, the sitemap, robots and JSON-LD:

```bash
NEXT_PUBLIC_SITE_URL=https://my-portfolio-dun-delta-91.vercel.app
```

Copy `.env.example` to `.env.local` for local work. Switching to a custom domain later only requires changing this value in the hosting environment.

## Project structure

```text
app/
  layout.tsx              Root layout, fonts, metadata, JSON-LD, nav/footer
  page.tsx                Home page composition
  globals.css             Design tokens, components, motion
  icon.svg                Favicon
  not-found.tsx           404 page
  robots.ts               Generated robots.txt
  sitemap.ts              Generated sitemap.xml
  projects/[slug]/page.tsx  Case studies (static params + metadata)
components/
  home/                   Hero, FeaturedWork, Security, About, MoreWork, Experience, Writing, Contact
  project/ProjectCase.tsx Case study layout
  site/                   Nav, MobileNav, Footer, HireMe dialog
  ui/                     Icons, SectionHeading, Frames, ScrollReveal
data/
  profile.ts              Identity, bio, socials, navigation, hero stats
  projects.ts             Case studies, more blockchain work, EduFlow
  security.ts             Security evidence, limitations, write-up link
  experience.ts           Roles, education, certification
  writing.ts              Medium articles
  learning.ts             Learning repositories
lib/site.ts               Site URL helper
public/
  images/                 Optimized portraits and project screenshots
  og.png                  Social share image (1200x630)
```

## Editing content

All copy that changes over time is typed data:

- **Add or edit a case study** — edit `data/projects.ts`. A `CaseStudy` entry drives the home card, the `/projects/[slug]` page and its metadata. Put optimized screenshots in `public/images/projects/` and reference them by path, width and height.
- **Add a Medium article** — append to `data/writing.ts`.
- **Update security evidence** — edit `data/security.ts` and keep the claim attached only to projects where the code supports it.
- **Update experience or links** — edit `data/experience.ts` and `data/profile.ts`.

## Deployment

The project deploys to Vercel with the default Next.js build settings. Set `NEXT_PUBLIC_SITE_URL` in the project environment for the production domain. The `main` branch represents the live site; changes are developed and reviewed on feature branches first.

## Notes on figures

- **211 Foundry tests** — 193 across eight personal contract repositories plus 18 for EduFlow's `CertificateRegistry`, run with 0 failures.
- **12 Sourcify matches** — 11 exact matches and 1 partial match (`HassanNFT`) across Sepolia deployments.
- **100% coverage** refers to line, statement, branch and function coverage on the tested contract codebases unless a specific page states otherwise; Token Vesting branch coverage is 87.5% (7/8), and the UUPS proxy repository has no automated tests yet.
- Tests and coverage are not a security audit. Every contract shown is a testnet or educational build.
