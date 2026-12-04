# CodeTurbulent — Portfolio

The personal portfolio of **Himanshu Yadav**: full-stack product engineer, independent builder, and security-minded tinkerer.

**Live:** [codeturbulent.github.io](https://codeturbulent.github.io)

## Concept

**Turbulent Systems** is a dependency-free, responsive portfolio built around a simple idea: good engineering turns turbulence into useful, understandable systems.

- Interactive, pointer-reactive flow-field canvas with reduced-motion support
- Six visual project features and a progressively disclosed, filterable project index
- Accurate experience narrative: building since 2021, with one year of professional startup ownership
- Keyboard quick navigation (`⌘/Ctrl + K` or `/`)
- Responsive layouts, semantic HTML, visible focus states, and accessible dialogs/navigation
- SEO metadata, structured data, Open Graph art, sitemap, robots file, and a custom 404
- No framework, package install, tracking, cookies, or runtime API dependency

## Stack

- Semantic HTML5
- Modern CSS: custom properties, grid, container-friendly responsive rules, reduced-motion queries
- Vanilla JavaScript: Canvas 2D, IntersectionObserver, dialog, and History-safe anchor navigation
- GitHub Pages for hosting and deployment

## Run locally

Any static file server works. For example:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173>. There is no build step.

## Project structure

```text
.
├── index.html                 # Portfolio content and structured data
├── 404.html                   # GitHub Pages not-found page
├── assets/
│   ├── css/style.css          # Design system, layouts, project art, responsive rules
│   ├── js/script.js           # Navigation, filtering, dialog, clock, flow field
│   ├── docs/resume.pdf        # Canonical public résumé
│   └── images/
│       ├── me/                # Original portrait assets (preserved)
│       ├── projects/          # Original client/project imagery (preserved)
│       └── optimized/         # WebP portraits and Open Graph cover
├── Himanshu 08_2026.pdf       # Source copy of the current résumé
├── main.tex                   # Résumé source
├── site.webmanifest
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Updating content

- **Featured projects:** edit the `.featured-grid` section in `index.html`.
- **Project index:** edit rows in `#project-index`; set `data-kind` to `product`, `systems`, `client`, or `experiment`.
- **Experience and skills:** edit the matching section in `index.html`.
- **Résumé:** replace both `Himanshu 08_2026.pdf` and `assets/docs/resume.pdf` with the same canonical file.
- **Portrait:** add a new source image, generate a WebP in `assets/images/optimized/`, then update the hero `<picture>` element with width and height.
- **Colors/type:** update the custom properties at the top of `assets/css/style.css`.

Keep claims specific and verifiable. Do not add private source links or confidential client material.

## Deployment

This repository is the GitHub Pages user site for `codeturbulent`. Pushing the production branch publishes the static files at the repository root. Existing project Pages sites such as `/QR/`, `/Lilbud/`, and `/swetapublicschool/` live in their own repositories and are linked from the portfolio; they are not replaced by this root-site redesign.

Before publishing:

```bash
node --check assets/js/script.js
npx --yes prettier@3.6.2 --check index.html 404.html assets/css/style.css assets/js/script.js
npx --yes html-validate@7.18.0 index.html 404.html
```

## Contact

- Portfolio: [codeturbulent.github.io](https://codeturbulent.github.io)
- GitHub: [@codeturbulent](https://github.com/codeturbulent)
- LinkedIn: [codeturbulent](https://www.linkedin.com/in/codeturbulent)
- Email: [codeturbulent@gmail.com](mailto:codeturbulent@gmail.com)
