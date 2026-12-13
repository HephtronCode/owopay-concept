# OwóPay — Frontend Portfolio Case Study

A fictional Nigerian payment-service concept, built to demonstrate a production-grade
vanilla frontend build. **OwóPay is not a real company** — the brand, metrics,
customer logos, and testimonials are invented for portfolio purposes.

![OwóPay hero](assets/preview-hero.png)

## What it is

A single-page marketing site for a fictional payment platform ("one API for cards,
bank transfers, USSD and POS — with reconciliation built in"). The design system is
a dark editorial "copper-on-ink" look: Fraunces serif display, Public Sans body,
IBM Plex Mono data labels, and one orchestrated hero moment (the live Naira ledger).

## Stack

- **HTML5** — semantic landmarks, clean single page
- **CSS** — custom properties (design tokens), grid/flex layouts, responsive
  breakpoints, `prefers-reduced-motion` support, keyboard-focus visibility
- **Vanilla JavaScript** — zero dependencies: IntersectionObserver scroll reveals,
  animated counters, monthly/annual pricing toggle, mobile nav, smooth anchors
- **Google Fonts** — Fraunces, Public Sans, IBM Plex Mono (CDN)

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

## Project structure

```
.
├── index.html          # the entire page
├── css/
│   └── styles.css      # design tokens + layout + responsive + reduced motion
├── js/
│   └── main.js         # vanilla JS behaviors (no dependencies)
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
