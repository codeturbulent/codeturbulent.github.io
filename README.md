# CodeTurbulent — Open-Source Workbench

The personal site of **Himanshu Yadav**: builder, serial side-project starter, and fan of software that gets better when more people can poke at it.

**Live:** [codeturbulent.github.io](https://codeturbulent.github.io)

**Source:** [codeturbulent/codeturbulent.github.io](https://github.com/codeturbulent/codeturbulent.github.io)

## The idea

**Useful things, built in the open.** Less “personal brand,” more “come look at what I’m making.”

- Repo-first project stories with source and release links
- A self-hosted GitHub contribution graph and direct community links
- Warm paper, hard ink borders, lime highlights, and lavender accents
- A System24-inspired TUI dark theme with saved/system preference
- Casual copy, custom SVG illustrations, and no corporate case-study voice
- No framework, template, tracker, cookie banner, or runtime API dependency
- Responsive layouts, keyboard focus, reduced-motion support, and no-JS fallbacks

## Stack

- Semantic HTML5 and native `<details>` disclosure
- Modern CSS with custom properties and grid
- A small amount of vanilla JavaScript for theme, reveals, and the year
- Self-hosted Inter and IBM Plex Mono font files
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
├── index.html                 # Workbench, project stories, archive, community
├── 404.html                   # Custom not-found page
├── assets/
│   ├── css/style.css          # Light workbench + System24 TUI dark theme
│   ├── js/script.js           # Progressive enhancements only
│   ├── fonts/                 # Self-hosted WOFF2 files
│   ├── docs/resume.pdf        # Public résumé
│   └── images/
│       ├── work/              # SVG project illustrations + Open Graph cover
│       ├── optimized/         # WebP portraits and client screenshots
│       ├── me/                # Original portrait assets
│       └── projects/          # Original client screenshots
├── site.webmanifest
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

## Updating content

- **Featured builds:** edit the three `.project` articles in `index.html`.
- **Archive:** add or remove rows in `.archive-list`; update the visible count in `.archive-count`.
- **Community links:** edit `.community-links` and the contribution-card caption.
- **Experience:** edit the `.experience-row` entries.
- **Project art:** create a flat, consistent SVG in `assets/images/work/` and update its `src`, dimensions, and alt text.
- **Theme:** update the custom properties at the top of `assets/css/style.css`; dark-mode TUI overrides live under `:root[data-theme="dark"]`.

Keep the copy casual, specific, and welcoming. Prefer a useful link or a precise sentence over another polished paragraph.

## Validation

```bash
node --check assets/js/script.js
npx --yes prettier@3.6.2 --check index.html 404.html assets/css/style.css assets/js/script.js
npx --yes html-validate@7.18.0 index.html 404.html
```

This repository is the GitHub Pages user site for `codeturbulent`. Existing project Pages sites such as `/QR/`, `/Lilbud/`, and `/swetapublicschool/` remain in their own repositories and are linked from the archive.

## Come say hi

- Portfolio: [codeturbulent.github.io](https://codeturbulent.github.io)
- GitHub: [@codeturbulent](https://github.com/codeturbulent)
- Omnori: [github.com/Omnori](https://github.com/Omnori)
- LinkedIn: [codeturbulent](https://www.linkedin.com/in/codeturbulent)
- Email: [codeturbulent@gmail.com](mailto:codeturbulent@gmail.com)
