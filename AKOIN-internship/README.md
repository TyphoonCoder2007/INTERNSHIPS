<p align="center">
  <img src="icon.svg" alt="IDR Logo" width="80" height="80">
</p>

<h1 align="center">Institute of Digital Risk (IDR)</h1>

<p align="center">
  <strong>A modern, responsive single-page landing site for the Institute of Digital Risk</strong><br>
  An industry-led institute that trains and deploys professionals in digital risk, cybersecurity, and AI governance.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Formspree-FF6A00?style=for-the-badge&logo=formspree&logoColor=white" alt="Formspree">
</p>

> **Live Form Note:** The contact form sends submissions via Formspree. Update the form ID in `index.html` to point to your own Formspree endpoint.

---

## Tech Stack

| Layer | Technology | Details |
|-------|------------|---------|
| 🏗️ Structure | **HTML5** | Semantic elements, ARIA labels, WCAG accessible |
| 🎨 Styling | **Vanilla CSS** | Custom properties, zero frameworks, responsive |
| ⚡ Interactivity | **Vanilla JS** | ES5-compatible, no dependencies, rAF-optimised |
| 🔤 Typography | **Google Fonts** | Inter (body), Poppins (headings) |
| 📬 Form Backend | **[Formspree](https://formspree.io)** | Async submission with validation |
| 🌙 Theming | **CSS Variables** | Dark/light mode with `localStorage` persistence |

---

## Project Structure

```
internships/
├── index.html      # Single-page HTML (all sections)
├── styles.css      # Full design system + responsive styles
├── script.js       # Interactions, animations, form handling
├── logo.svg        # Full logo (icon + text, 600×200)
├── icon.svg        # Icon-only favicon (cube, 100×100)
└── README.md
```

---

## Features

### Core Sections
- **Hero** — Full-viewport intro with animated cube decoration and parallax
- **Partners** — Trusted-by logo bar
- **About** — Animated stat counters (500+ practitioners, 40+ partners, 95% employment, 12 university partners)
- **Programmes & Services** — Academy, Innovation & Incubation, Advisory
- **Featured Programmes** — Cyber Risk Bootcamp, AI Governance Fellowship, Digital Resilience Certification (with expandable detail content)
- **Talent Pipeline** — Train → Hire → Innovate → Deploy visual flow
- **Insights** — Blog-style articles with inline expandable content
- **Testimonials** — Community voices with avatar cards
- **Community** — Target audience tags (Students, Professionals, Risk Practitioners, etc.)
- **Contact** — Live form submission via Formspree with client-side validation
- **Footer** — Organised link columns with legal links

### UI & Interactions
- 🌙 **Dark Mode** — Toggle with system preference detection and `localStorage` persistence
- 📜 **Scroll Progress Bar** — Visual indicator at the top of the viewport
- 🎯 **Active Nav Highlight** — Current section highlighted in the sticky navbar
- 📱 **Mobile Navigation** — Hamburger menu with animated open/close
- ✨ **Fade-in Animations** — Intersection Observer–powered scroll reveals
- 🔄 **Expandable Content** — "Read More" / "Learn More" buttons expand inline detail with smooth animation
- ⌨️ **Keyboard Accessible** — Focus-visible rings, skip-to-content link, Escape closes mobile nav
- 🔒 **Accessible** — ARIA labels, `aria-expanded`, `aria-controls`, `aria-live` for form alerts
- ⚡ **Performance** — Non-blocking font loading, `requestAnimationFrame`-throttled scroll, `will-change` hints, `prefers-reduced-motion` respected

---

## Getting Started

No build step required. Open `index.html` directly in a browser:

```bash
# Option 1 — Direct file
open index.html

# Option 2 — Local server (recommended for font loading)
npx serve .
```

---

## Customisation

### Update Contact Email
The form submits to Formspree. To change the recipient:

1. Log in to [formspree.io](https://formspree.io)
2. Update the email on form ID `xgonyaeo`
3. Or replace the form action in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Colour Palette
All colours are defined as CSS custom properties in `:root` at the top of `styles.css`:

```css
--orange: #FF6A00;
--bg-dark: #0a0a0a;
--bg-light: #f8f8f8;
--white: #ffffff;
```

### Typography
- **Headings:** Poppins (600–800 weight)
- **Body:** Inter (300–700 weight)

---

## Browser Support

- Chrome / Edge 80+
- Firefox 78+
- Safari 13+
- Mobile Safari / Chrome (iOS / Android)

---

## License

© 2026 Institute of Digital Risk. All rights reserved.
