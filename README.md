# VisioRide — Marketing Website

Single-page marketing site for **VisioRide**, an accessibility-first ride-hailing platform for people with visual, hearing, and mobility needs, operating in Doha, Qatar.

Built with **Vite + React 18 + Tailwind CSS v3**.

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # → dist/
npm run preview   # serve the production build locally
```

Requires Node 18+ (Vite 6 baseline).

---

## Project layout

```
visioridewebsite/
├─ index.html                  # entry, meta tags, font preconnect
├─ vite.config.js              # @vitejs/plugin-react only
├─ tailwind.config.js          # brand tokens (colors, fonts, shadows, animations)
├─ postcss.config.js           # tailwind + autoprefixer
├─ public/
│  └─ assets/visioride-logo-full.png   # served at /assets/...
└─ src/
   ├─ main.jsx                 # React root + StrictMode
   ├─ App.jsx                  # section composition
   ├─ index.css                # Tailwind directives + base layer + reduced-motion
   ├─ lib/cn.js                # className join helper
   └─ components/
      ├─ Nav.jsx               # sticky glass nav + mobile menu
      ├─ Hero.jsx              # phone mock + floating chips + concentric rings
      ├─ TrustBand.jsx
      ├─ HowItWorks.jsx        # 3 numbered steps
      ├─ Modes.jsx             # visual / hearing / mobility cards
      ├─ Safety.jsx            # features + map mock + guardian view
      ├─ Helpers.jsx           # dark navy band
      ├─ Quote.jsx             # mission statement
      ├─ Institutions.jsx      # B2B section + tile grid
      ├─ FAQ.jsx               # native <details> accordion
      ├─ Waitlist.jsx          # email capture form (used in FinalCTA)
      ├─ FinalCTA.jsx          # gradient card + waitlist form
      ├─ Footer.jsx
      ├─ A11yToolbar.jsx       # floating text-size + high-contrast controls
      └─ ui/
         ├─ Icon.jsx           # inline-SVG icon set (see "Adding icons")
         ├─ Button.jsx         # variants + sizes
         ├─ Card.jsx
         ├─ Badge.jsx
         ├─ Logo.jsx
         ├─ MapArt.jsx         # decorative SVG map
         ├─ PhoneMock.jsx
         ├─ Reveal.jsx         # IntersectionObserver fade-in
         └─ Eyebrow.jsx
```

---

## Design system

All brand tokens live in `tailwind.config.js`. Use Tailwind utilities — don't hard-code colors in components.

### Color tokens

| Token | Hex | Use |
|---|---|---|
| `vr-navy` | `#08162A` | headings, dark backgrounds |
| `vr-blue-700` | `#1A4A8C` | primary accents, links |
| `vr-blue-900` | `#0F2F5F` | helpers section background |
| `vr-green-500` | `#3AB97D` | primary CTAs, live status |
| `vr-green-700` | `#2E8B5C` | eyebrow text, success |
| `vr-cream` | `#F8F4EE` | page background |
| `vr-sand` | `#EDE5D8` | section bands, soft surfaces |
| `vr-border` / `vr-border-strong` | `#E4DDD2` / `#C9BAA8` | hairlines, button outlines |
| `heading` / `copy` / `muted` / `subtle` | semantic text colors |

Additional `vr-amber-*` and `vr-red-*` ramps are reserved for status states (badges).

### Typography

- One typeface — **Inter** — across everything. No italics, no decorative serifs.
- Hierarchy is achieved via weight (400 body, 600 strong, 700 headings, 800 hero) and size, not style.
- Base body size is **17px** with a 1.6 line-height for readability.
- Custom sizes: `text-hero`, `text-section`, `text-quote`, `text-stat`.
- Numerals use `tabular-nums` where they appear in stats so they align cleanly.

**Why Inter and not the original Cormorant Garamond italic?** This product is built for people with visual impairments, dyslexia, and motor differences. Italic serifs are measurably harder to read for those users. Inter is engineered for screen legibility, has wide character spacing, distinct letterforms (capital I vs lowercase l), and is the standard for accessible UI.

### Shadows & motion

- Cards: `shadow-card`, `shadow-card-hover`
- Floating chips: `shadow-chip`
- Phone mock: `shadow-phone`
- Buttons: `shadow-btn-green`, `shadow-btn-blue`
- Nav: `shadow-nav`
- Animations: `animate-float`, `animate-float-delayed`, `animate-pulse-dot`
- All animations respect `prefers-reduced-motion` (see `src/index.css`).

---

## Conventions

### Adding a section

1. Create `src/components/MySection.jsx`.
2. Wrap content in `<section className="py-28 max-lg:py-20" id="my-id">` and use `max-w-site mx-auto px-8 max-sm:px-5` for the inner container.
3. Start headings with `<Eyebrow>…</Eyebrow>` then a `text-section font-bold text-heading text-balance` `<h2>`.
4. Wrap reveal-on-scroll blocks in `<Reveal>` (optionally with `delay={0.08}` for cascade).
5. Register the section in `src/App.jsx` and (if it should appear in the nav) add a link to the `LINKS` array in `src/components/Nav.jsx`.

### Adding an icon

Icons are inline SVG paths in `src/components/ui/Icon.jsx`. To add one:

```jsx
// in PATHS:
star: <path d="M12 2l3 7 7 .8-5 4.8 1.5 7L12 18l-6.5 3.6L7 14.6 2 9.8 9 9z" />,
```

Then `<Icon name="star" size={20} color="#3AB97D" />`. All icons must use a 24×24 viewBox and stroke styling (the wrapper sets `fill="none"`, `strokeLinecap="round"`, `strokeLinejoin="round"`).

### Buttons

```jsx
<Button variant="primary"     icon="chat">Get in touch</Button>   // green
<Button variant="primaryBlue" icon="building">Talk to our team</Button>
<Button variant="ghost"       iconRight="arrow">Our mission</Button>
```

Variants: `primary` · `primaryBlue` · `secondary` · `outline` · `ghost` · `dark` · `danger`.
Sizes: `sm` · `md` (default) · `lg`.

### Reveal animations

`<Reveal delay={0.1}>…</Reveal>` fades content in on scroll via `IntersectionObserver`, with a 600ms fallback so content always appears even if the observer never fires.

---

## Accessibility

The product is built for users with visual, hearing, and motor needs. The site practises what it claims:

- **Skip-to-content link** appears on first Tab.
- **Accessibility toolbar** (bottom-right, always visible) — text-size cycle (default / larger / largest) and high-contrast mode. State persists in `localStorage`.
- **High-contrast mode** lifts body text to true black, forces borders to black, and removes white/opacity utilities on dark sections — see the `html.high-contrast` rules in `src/index.css`.
- **`prefers-reduced-motion`** disables animations and smooth scroll (see `src/index.css`).
- **Focus ring** is a 3px green outline via `*:focus-visible`; in high-contrast mode it becomes a 3px black outline.
- **Decorative SVGs** are `aria-hidden="true"`.
- **Mobile menu** locks `body` overflow and listens for `Escape`.
- **Heading order** is preserved (`h1` in Hero only, `h2` for section titles, `h3`/`h4` for inner items). Each section has `aria-labelledby` pointing at its heading.
- **Hit targets** are ≥ 40×40 on all interactive elements.
- **Body text** defaults to 17px (above the 16px web minimum) and the `muted` / `subtle` / `copy` color tokens were tuned for ≥ 4.5:1 contrast on the cream background.

When adding new components: keep contrast ≥ 4.5:1, never use color alone to convey state (pair with icon/label), and test with the accessibility toolbar's largest text + high-contrast mode active to make sure layouts don't break.

---

## Waitlist form

`src/components/Waitlist.jsx` POSTs the email as JSON to **Formspree** (free tier: 50 submissions/month, no backend required). The form endpoint is read from the `VITE_FORMSPREE_ID` env var so you can keep it out of source control.

**Setup:**

1. Sign up at <https://formspree.io>, create a new form. Copy its ID (the part after `/f/` in the endpoint URL, e.g. `xqkrabcd`).
2. **Locally:** create a `.env.local` file in the project root:
   ```
   VITE_FORMSPREE_ID=xqkrabcd
   ```
   Restart `npm run dev`.
3. **On Vercel:** Project → Settings → Environment Variables → add `VITE_FORMSPREE_ID` with the same value. Redeploy.

Without the env var, the form will show its error state ("Couldn't submit…") so you immediately notice if it's missing.

To swap providers (Basin, your own API, etc.) replace the `fetch` URL and body shape in `Waitlist.jsx` — the rest of the component stays the same.

---

## Deployment

Hosted on **Vercel**, sourced from a GitHub repo. Pushes to `main` deploy production; pushes to other branches produce preview URLs automatically.

### First-time setup

1. **Push the repo to GitHub.** From the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/visioridewebsite.git
   git push -u origin main
   ```
2. **Import on Vercel.** <https://vercel.com/new> → Import Git Repository → select the repo.
   - Framework Preset: **Vite** (auto-detected)
   - Build Command: `npm run build` (default)
   - Output Directory: `dist` (default)
   - Install Command: `npm install` (default)
3. **Add the env var** (Project → Settings → Environment Variables): `VITE_FORMSPREE_ID = <your-id>`. Set it for all three scopes (Production, Preview, Development) or just Production.
4. Click **Deploy**. First build takes ~1 minute.

### Day-to-day

- `git push origin main` → production deploy on `<project>.vercel.app` (or your custom domain).
- Push any other branch → preview URL on the Vercel dashboard and as a PR comment.
- Roll back: Vercel → Deployments → pick any prior deploy → **Promote to Production**.

### Custom domain

Vercel → Project → Settings → Domains → add the domain → follow the DNS records they show. Once the domain is live, update `<meta property="og:image">` in `index.html` to an absolute URL (e.g. `https://visioride.com/assets/visioride-logo-full.png`) so social previews work.

### Pre-deploy checklist

- Update `<meta property="og:image">` in `index.html` to an absolute URL once a domain is live (crawlers don't resolve relative paths).
- Replace placeholder links (`href="#"` in `Footer.jsx`) with real targets.
- Replace `hello@visioride.com` in `FinalCTA.jsx` and any social links if they change.
- Verify the favicon in `public/assets/` is the version you want shipped.

---

## Roadmap / open follow-ups

These are intentionally deferred:

- [ ] Wire the waitlist form to a real provider before launch (see "Waitlist form" above).
- [ ] Replace the mission statement in `Quote.jsx` with a real passenger story once the pilot has riders.
- [ ] Arabic (RTL) translation — Tailwind's `dir` support + a `lang` toggle in Nav.
- [ ] Add OG image variant sized 1200×630 (current logo is square).
- [ ] Lighthouse pass: preload Inter 700 (used in headings) for LCP improvement.
- [ ] Optional TTS via Web Speech API ("Listen to this section" buttons) — sketched but not implemented.
- [ ] Consider extracting brand tokens to a `tokens.js` file if a design-system app is spun up.

---

## Updating safely

- **Brand tokens** → edit `tailwind.config.js`, restart dev server.
- **Copy** → edit the `const` arrays at the top of each section component (`steps`, `modes`, `feats`, `tiles`, `cols`).
- **Section order** → reorder imports in `src/App.jsx`.
- **Nav links** → edit `LINKS` in `src/components/Nav.jsx`.
- **Logo wordmark or mark** → `src/components/ui/Logo.jsx` (SVG is inline so it inherits color).

After any change: `npm run build && npm run preview` to verify production output before deploying.
