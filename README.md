<div align="center">

# ~/softtrack $_

**Personal website & cybersecurity blog of Se-Han Lee (C0D3_S)**

[![Website](https://img.shields.io/badge/web-www.softtrack.co.kr-7c3aed?style=flat-square)](https://www.softtrack.co.kr)
[![Built with Astro](https://img.shields.io/badge/built%20with-Astro-ff5d01?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![Deploy](https://img.shields.io/github/actions/workflow/status/AlchemicSH/AlchemicSH.github.io/deploy.yml?branch=main&style=flat-square&label=deploy)](https://github.com/AlchemicSH/AlchemicSH.github.io/actions/workflows/deploy.yml)

</div>

---

## About

This repository hosts the source of **[www.softtrack.co.kr](https://www.softtrack.co.kr)**:
a developer-flavored, interactive home on the web where I share my background and write about cybersecurity.

I'm an automotive cybersecurity engineer working on regulatory compliance and consulting
around **ISO/SAE 21434** and **UNECE R155**, with a research background in Moving Target Defense,
fuzzing and IoT security.

## What's inside

| Page | Description |
| --- | --- |
| **Home** | A terminal you can actually type into, live typing intro and a network-particle background |
| **About** | Interactive CV: experience & education timeline, searchable publications filtered by year and type, patents, awards and news |
| **Blog** | Posts on security, wargames and development, organized by category and sub-category, with tags, table of contents and RSS |
| **Tools** | Browser-based security utilities, e.g. **sbomgen** (SBOM minimum elements in Excel → CycloneDX 1.7 / SPDX 2.3 JSON) and **CRA Product Check** (EU Cyber Resilience Act scope, class and conformity assessment). Everything runs in your browser |

A few things worth trying:

- `Ctrl` + `K` to search the whole site from anywhere
- Light / dark theme toggle
- Type `help` in the home terminal... and maybe look a little closer 👀

## Tech stack

- **[Astro](https://astro.build)**: static site generation with Markdown content collections
- **Vanilla JS & CSS**: no UI framework, lightweight interactive components
- **Shiki**: syntax highlighting with light and dark themes
- **GitHub Actions → GitHub Pages**: every push to `main` builds and deploys automatically

## Running locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Project structure

```
src/
├─ content/blog/   Blog posts (one Markdown file per post)
├─ data/           CV, publications, projects
├─ components/     Terminal, command palette, cards, navigation...
├─ layouts/        Page and post layouts
├─ pages/          Routes (home, about, blog, categories, tags, RSS...)
└─ styles/         Global styles and theme variables
public/            Static assets and CNAME
```

## History

This site replaced my earlier Jekyll-based blog in December 2026.
The previous version is preserved on the [`old-jekyll`](https://github.com/AlchemicSH/AlchemicSH.github.io/tree/old-jekyll) branch.

## Contact

Questions or feedback on a post? Reach out via [LinkedIn](https://www.linkedin.com/in/AlchemicSH) or the email link on the website.

---

<div align="center">
<sub>© Se-Han Lee. All rights reserved.</sub>
</div>
