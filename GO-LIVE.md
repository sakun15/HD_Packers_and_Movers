# HD Packers & Movers — go-live checklist

Your site, fixed. Original structure, CSS and design all intact.

---

## What changed

| File | Change |
|---|---|
| all 6 `.html` | viewport fixed, meta description + canonical + Open Graph added, videos made lazy, sticky call bar added |
| `index.html` | `MovingCompany` schema (Maps pack eligibility) |
| `contact.html` | `FAQPage` schema, dead inline handler removed |
| `mobile-fix.css` | **new** — loaded last, overrides only what broke |
| `enhance.js` | **new** — mobile menu, lazy video, tracking, lead capture |
| `script.js` | old form handler removed (it lost leads); modal + carousels untouched |
| `privacy.html` `terms.html` | **new** — required for Google Ads verification |
| `robots.txt` `sitemap.xml` | **new** |
| `images/` | 6.35 MB → 1.18 MB, same filenames |
| `Videos/` | 35 MB → 15 MB, same filenames, + `Videos/posters/` |

**Homepage on a phone: ~41 MB → 499 KB.** Verified in a real browser at 390px, 360px and 1440px — zero horizontal overflow, zero JS errors.

Bugs found and fixed that were hiding behind the viewport line:
- Nav was 170px tall and covered the hero (it was `flex-direction:column`, fixed position)
- Carousel cards kept `flex:0 0 380px` after the width reset — they overflowed every phone
- `.about-stats` resolved to two columns wider than the screen
- Form inputs under 16px made iOS zoom on every tap
- Menu panel was transparent, hero text bled through it

---

## Before you push — 6 things only you can fill in

1. **`enhance.js` line ~14** — get a free key at [web3forms.com](https://web3forms.com), paste into `formKey`.
   Until this is set, a lead who opens WhatsApp and doesn't press send is gone forever.
2. **Tracking IDs** — in every `<head>` there's a commented block. Add your GA4 `G-` ID and Ads `AW-` ID, then delete the two comment markers.
3. **`enhance.js` `adsConversionLabel`** — from Google Ads → Goals → Conversions.
4. **Email** — `info@hdpackers.com` in the footers matches no domain you own. Change it to whatever you actually set up.
5. **GSTIN** — add it to the footer. It matters for Ads verification and for customer trust.
6. **The stats.** "10,000+ Moves / 5,000+ Customers / 500+ Cities" — if these aren't real, change them.
   Ads verification includes landing-page checks, and it's your father's name on the business.
   Real numbers convert better than big ones: "Serving Indore since 2011" beats "500+ Cities."

---

## Deploy

### Option A — Cloudflare Pages (recommended, free, fast in India)

```bash
cd HD_Packers_and_Movers
git add -A
git commit -m "Fix mobile viewport, compress assets, add lead capture + SEO"
git push
```

Then at **dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git**:
- Pick the repo
- Build command: *(leave empty)*
- Output directory: `/`
- Deploy

Cloudflare has India edge nodes, so it's noticeably faster from Indore than GitHub Pages.

### Option B — GitHub Pages

Repo → **Settings → Pages → Source: `main`, folder `/ (root)`**. Live in ~2 minutes.

### Custom domain

Buy `hdpackersandmovers.in` (~₹700/yr). In Cloudflare Pages → **Custom domains → Add** and follow the DNS prompt.

Then find-and-replace `https://hdpackersandmovers.in` across all files if you pick a different domain — it appears in canonical tags, Open Graph, schema, `robots.txt` and `sitemap.xml`.

---

## Day one after launch

- [ ] **Google Search Console** → add property → submit `sitemap.xml`
- [ ] **Rich Results Test** (`search.google.com/test/rich-results`) → paste your URL, confirm `MovingCompany` and `FAQPage` are detected
- [ ] **PageSpeed Insights** → run the mobile test, screenshot the score
- [ ] **Google Business Profile** → add the website URL; make the name, address and phone match the footer **exactly** (this matters more for local ranking than most people realise)
- [ ] Open it on your own phone and place a real test enquiry end to end
- [ ] Start Google Ads advertiser verification — it takes days, so begin before building campaigns

---

## Then: route pages

The single highest-return next build. Copy `services.html` into `indore-to-bengaluru.html`, `indore-to-pune.html`, `indore-to-mumbai.html`, `indore-to-delhi.html` and swap the city.

Each one becomes the landing page for its own ad group, which lifts Quality Score (cheaper clicks) and picks up long-tail search traffic you can't win from the homepage alone. Add them to `sitemap.xml` as you go.
