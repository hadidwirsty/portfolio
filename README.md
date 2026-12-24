**English** · [Bahasa Indonesia](README.id.md)

# Portfolio & Interactive CV

![Muhammad Hadid Wiransetyo · Portfolio](assets/readme/hero.webp)

I’m Muhammad Hadid Wiransetyo, a Frontend Engineer based in Semarang, Indonesia. This bilingual site brings together my enterprise projects, two technical case studies, and career documents in English and Indonesian.

[Visit the site](https://hadidwirsty.vercel.app/) · [Browse projects](https://hadidwirsty.vercel.app/portfolio) · [Technical skills](https://hadidwirsty.vercel.app/stack) · [Contact](https://hadidwirsty.vercel.app/contact)

## Career documents

| Document | English | Bahasa Indonesia |
|---|---|---|
| CV · 2 pages | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-CV-2026-ID.pdf) |
| Portfolio Highlights · 5 pages | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-Highlights-2026-ID.pdf) |
| Portfolio Deck · 15 pages | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026.pdf) | [PDF](https://hadidwirsty.vercel.app/cv/Muhammad-Hadid-Wiransetyo-Portfolio-2026-ID.pdf) |

## Explore the project timeline

Filter projects by experience, open an entry for its scope and technologies, or follow a case study to see the engineering decisions behind it. The [portfolio page](app/portfolio/page.tsx) also offers both portfolio PDFs in the selected language.

![Project timeline, filters, and document downloads](assets/readme/desktop.webp)

<details>
<summary>Mobile views · Home in dark mode and projects in light mode</summary>

<img src="assets/readme/mobile.webp" width="600" alt="Mobile homepage and project timeline">

</details>

## Case studies

![HiBlow Fleet and Netmonk Analytics case studies](assets/readme/cases.webp)

### [HiBlow Fleet](https://hadidwirsty.vercel.app/portfolio/hiblow-fleet)

Follow a truck delivery from trip entry to financial reporting. Compare how the application treats operating costs and fleet savings, then inspect the calculations in the [public demo](https://github.com/hadidwirsty/hiblow-fleet-demo).

### [Netmonk Analytics](https://hadidwirsty.vercel.app/portfolio/netmonk)

I built the first service order screens during my Telkom Indonesia internship. For my undergraduate thesis at UGM, I extended the prototype with signed JWTs for embedded Metabase dashboards. [Read the page implementation](app/portfolio/netmonk/page.tsx).

## How the site works

The site uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and Framer Motion. Local data modules supply the project timeline and case studies.

The selected language controls both the project descriptions and the download links. The six PDFs in [public/cv](public/cv/) include a CV, a highlights deck, and a full portfolio in both English and Indonesian.

```mermaid
flowchart TD
  L["Language"] --> H["Download links"]
  H --> B["public/cv"]
  B --> F["PDF files"]
  D["Project data"] --> P["Public projects"]
  P --> R["Next.js routes"]
  L --> T["Timeline and case studies"]
  R --> T
```

| Implementation | What to look for |
|---|---|
| [Language context](lib/language-context.tsx) | React Context supplies localized text. The browser remembers the language in local storage. Theme switching uses next-themes. |
| [Public project data](lib/public-portfolio-data.ts) | Trace how the site selects entries for public views. |
| [Portfolio hero](components/portfolio/portfolio-hero.tsx) | See how the active language determines download labels and files. [Component tests](tests/components/portfolio-hero.test.ts) check the implementation. |
| [ASCII water effect](components/ui/ascii-water-reveal.tsx) | Explore the interactive homepage effect and its [tests](tests/components/ascii-water-reveal.test.ts). |

## Local development

Use Node.js 22.13 or later and pnpm 11.20.0 as pinned in [package.json](package.json). The public PDFs are included. You do not need a document generator to run the site.

```sh
git clone https://github.com/hadidwirsty/portfolio.git
cd portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Browse [routes](app/), [components](components/), [data and utilities](lib/), and [tests](tests/).

<details>
<summary>Optional build settings</summary>

- `SHOW_STACK_CERTIFICATIONS` controls the certificate archive on `/stack`. It defaults to visible in development and hidden in production. Set it to `true` before building to publish the archive.
- `SHOW_ALL_PAGES=true` bypasses maintenance for routes configured in [maintenance.ts](lib/maintenance.ts) and [proxy.ts](proxy.ts).

</details>

## Verification

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm start
```

The Node.js test suite covers [content consistency](tests/lib/cv-content-sync.test.ts) and [project filters](tests/lib/portfolio-experience-filter.test.ts). For a manual check, switch languages, reload, open both case studies, and confirm the download language. Check keyboard focus, reduced motion, and layout on narrow screens in both themes.

[GitHub](https://github.com/hadidwirsty) · [LinkedIn](https://linkedin.com/in/hadidwirsty) · [Email](mailto:m.hadid.2001@gmail.com)

© 2026 Muhammad Hadid Wiransetyo. All rights reserved.
