# OwóPay — Frontend Portfolio Case Study

A fictional Nigerian payment-service concept, built to demonstrate a production-grade
vanilla frontend build. **OwóPay is not a real company** — the brand, metrics,
customer logos, and testimonials are invented for portfolio purposes.

![OwóPay hero](assets/preview-hero.png)

## What it is

An eight-page marketing site for a fictional payment platform ("one API for cards,
bank transfers, USSD and POS — with reconciliation built in"). The design system is
a dark editorial "copper-on-ink" look: Fraunces serif display, Public Sans body,
IBM Plex Mono data labels, and one orchestrated hero moment per page (the live
Naira ledger on the home page).

## Stack

- **HTML5** — semantic landmarks, clean single page
- **CSS** — custom properties (design tokens), grid/flex layouts, responsive
  breakpoints, `prefers-reduced-motion` support, keyboard-focus visibility
- **Vanilla JavaScript** — zero dependencies: IntersectionObserver scroll reveals,
  animated counters, monthly/annual pricing toggle, mobile nav, smooth anchors
- **Google Fonts** — Fraunces, Public Sans, IBM Plex Mono (CDN)
- **Photography** — original images generated with Cloudflare Workers AI (FLUX)
  for this concept (team portraits, market scenes, still life). AI-generated per
  the fictional brief.

No frameworks. No build step. No package.json. Open `index.html` and it runs.

## Run locally

```bash
# just open it
xdg-open index.html       # Linux
open index.html           # macOS
start index.html          # Windows

# or serve it (recommended for fidelity)
python3 -m http.server 8000
# → http://localhost:8000
```

## Screenshots

Full-page captures of every page live in [`screenshots/`](screenshots/) with
captions and design notes — see [screenshots/README.md](screenshots/README.md).

## Project structure

```
.
├── index.html          # home — hero, stats, quick look, link cards
├── product.html        # deep-dive: rails table, reconciliation, reporting, compliance, comparison
├── get-started.html    # 3-step onboarding + code tabs (cURL/Node/Python) + sample key generator
├── login.html          # split-layout auth (client-side validation, demo flow)
├── signup.html         # account creation (same auth system)
├── pricing.html        # plans + feature comparison + pricing FAQ
├── faq.html            # grouped FAQ
├── about.html          # concept statement, fictional team, contact form
├── css/
│   ├── styles.css      # design tokens + layout + responsive + reduced motion
│   └── pages.css       # multi-page components (auth, tables, code cards, etc.)
├── js/
│   ├── main.js         # shared behaviors (nav, reveals, counters, toggle)
│   ├── auth.js         # login/signup/contact form validation
│   └── product.js      # code tabs, copy button, sample key generator
├── assets/             # screenshots / og image
├── LICENSE
└── README.md
```

## The concept

OwóPay is a speculative product concept, grounded in realistic Nigerian payment
context: Naira settlement, NIBSS-style matching, USSD collection, POS/agent
banking, BVN/KYC onboarding, and T+1 settlement. All figures are sample/demo data.

## Attribution

Built by **Olly Bay**. Design direction follows the "copper-on-ink" editorial
system; the concept, copy, and data are original and fictional.

## License

MIT — see [LICENSE](LICENSE).
