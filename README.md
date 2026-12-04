# Himanshu Yadav — Portfolio

A personal portfolio about making complicated things feel obvious.

**Live:** [codeturbulent.github.io](https://codeturbulent.github.io)

## Design idea

**Clarity, with a little chaos.** An editorial, visual-first portfolio with warm paper tones, expressive serif/sans typography, restrained lavender accents, and dry microcopy.

- No framework, template, tracker, cookie banner, or runtime API dependency
- A warm editorial light theme and a System24-inspired TUI dark theme, with saved preference and system-theme support
- Three substantial project stories with custom flat illustrations
- A native, collapsible archive for the wider body of work
- A small “mess → system” interaction; no decorative animation for its own sake
- Responsive layouts, semantic HTML, keyboard focus, reduced-motion support, and no-JS fallbacks
- SEO metadata, structured data, Open Graph art, sitemap, robots file, and a custom 404

## Stack

- Semantic HTML5 and native `<details>` disclosure
- Modern CSS with custom properties and grid
- Self-hosted Inter, Instrument Serif, and IBM Plex Mono font files
- A small amount of vanilla JavaScript for theme, reveals, the year, and the clarity interaction
- Hand-authored SVG project illustrations
- GitHub Pages

## Run locally

There is no build step:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173>.

## Structure

```text
.
├── index.html                 # Content, project stories, archive, metadata
├── 404.html                   # Custom not-found page
├── assets/
│   ├── css/style.css          # Editorial design system and responsive layouts
│   ├── js/script.js           # Progressive enhancements only
│   ├── docs/resume.pdf        # Public résumé
│   └── images/
│       ├── work/              # SVG project illustrations + Open Graph cover
│       ├── optimized/         # WebP portraits and client screenshots
│       ├── me/                # Original portrait assets
│       └── projects/          # Original client screenshots
├── main.tex                   # Résumé source
├── site.webmanifest
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Updating content

- **Featured work:** edit the three `.project` articles in `index.html`.
- **Archive:** add or remove rows in `.archive-list`; update the visible count in `.archive-count`.
- **Experience:** edit the four `.experience-row` entries.
- **Project art:** create a flat, consistent SVG in `assets/images/work/` and update the corresponding image `src`, dimensions, and alt text.
- **Résumé:** replace `assets/docs/resume.pdf` and keep `main.tex` in sync when practical.
- **Colors/type:** update the custom properties at the top of `assets/css/style.css`.

Keep the copy concise and specific. Prefer a strong visual or a precise sentence over another card, badge, or paragraph.

## Validation

```bash
node --check assets/js/script.js
npx --yes prettier@3.6.2 --check index.html 404.html assets/css/style.css assets/js/script.js
npx --yes html-validate@7.18.0 index.html 404.html
```

This repository is the GitHub Pages user site for `codeturbulent`. Existing project Pages sites such as `/QR/`, `/Lilbud/`, and `/swetapublicschool/` remain in their own repositories and are linked from the archive.

## Contact

- Portfolio: [codeturbulent.github.io](https://codeturbulent.github.io)
- GitHub: [@codeturbulent](https://github.com/codeturbulent)
- LinkedIn: [codeturbulent](https://www.linkedin.com/in/codeturbulent)
- Email: [codeturbulent@gmail.com](mailto:codeturbulent@gmail.com)
