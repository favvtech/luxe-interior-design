# LUXE INTERIOR | Lagos, Nigeria

Interior design website built with **HTML**, **CSS**, and **JavaScript** only. No backend: Unsplash API and contact form (Formspree) are handled in the browser.

## Tech stack

- **HTML** – Structure (head, body, footer on every page)
- **CSS** – Styling (organized in `css/` by section and page)
- **JavaScript** – Unsplash API (client-side), nav (desktop + mobile hamburger with slide panel), carousel, FAQ accordion, contact form (Formspree), portfolio gallery

## Setup

1. **Copy config**
   - Copy `js/config.example.js` to `js/config.js`.
   - Add your Unsplash access key: get a free key at [unsplash.com/developers](https://unsplash.com/developers).
   - Optional: add your Formspree form ID for the contact form: create a form at [formspree.io](https://formspree.io) and use the form ID from the action URL.

2. **Open the site**
   - Double-click **index.html** or **dev.bat** (Windows) to open in your browser.
   - Or use any static file server (e.g. serve the project folder) so links and API work correctly.

## GitHub Pages

The site is set up so **images and assets** (CSS, JS, icons) resolve correctly when deployed to GitHub Pages (e.g. `https://username.github.io/luxe-interior-design/`). A small script in each page sets the base URL so relative paths work.

For **Unsplash images** (hero, featured work, portfolio) to load on GitHub Pages, either:

- Add your Unsplash key to the meta tag in each HTML file:  
  `<meta name="unsplash-access-key" content="YOUR_KEY">`  
  (You can do this manually or via a build step that injects the key.)
- Or commit a `js/config.js` that sets `window.UNSPLASH_ACCESS_KEY` (the key will be public in the repo).

## Pages

- **Home** – Hero carousel (Unsplash), Our Services, Why Choose Us, Featured Work, CTA
- **Services** – Hero (changes on refresh), intro, 3 services, CTA
- **Portfolio** – Hero, intro, category tabs, gallery from Unsplash, pagination
- **About Us** – Hero, story, approach, values, CTA
- **FAQs** – Hero, intro, accordion FAQ
- **Contact Us** – Intro, contact info block, form (Formspree), live map (Lagos)

## Typography (fonts)

The site uses **system fonts** only. No custom or web fonts are loaded.

| Use            | Font stack |
|----------------|------------|
| **Body & UI**  | `system-ui`, `-apple-system`, `sans-serif` |

- **system-ui** – Native system UI font (e.g. Segoe UI on Windows, San Francisco on Apple).
- **-apple-system** – Apple system font (San Francisco on macOS/iOS); fallback before generic sans-serif.
- **sans-serif** – Generic fallback when the above are not available.

**Where it’s set:** `css/global.css` on `body`. Buttons and form inputs use `font-family: inherit` so they match the body.

No Google Fonts, Adobe Fonts, or other external font files are used.

## Layout

- **Desktop:** 768px and above – full nav in header
- **Mobile:** 767px and below – hamburger menu with slide-in panel
- **Nav:** Services, Portfolio, About Us, FAQs, Contact Us (no Home link)
- **Footer:** Two columns – brand, tagline, location; quick links, email; © 2026, Unsplash credit

## File structure

```
├── index.html
├── services.html
├── portfolio.html
├── about.html
├── faqs.html
├── contact.html
├── dev.bat
├── js/
│   ├── config.js          # Your keys (copy from config.example.js, do not commit)
│   ├── config.example.js
│   ├── api.js             # Unsplash API (client-side fetch)
│   ├── nav.js
│   ├── home-hero.js
│   ├── home-featured.js
│   ├── page-hero.js
│   ├── faq-accordion.js
│   ├── form.js            # Formspree submit
│   └── portfolio.js
├── css/
│   ├── global.css
│   ├── header.css
│   ├── footer.css
│   ├── home.css
│   ├── services.css
│   ├── portfolio.css
│   ├── about.css
│   ├── faqs.css
│   └── contact.css
└── images/
    └── brand-icon.svg
```

No inline styles or scripts; all code is in separate files. No Python or other languages.
