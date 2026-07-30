# Wenjin Yu — engineering resume site

Static Next.js site. Every fact on the page, in the metadata, in the JSON-LD and in
the printed PDF comes from one file: `src/data/resume.ts`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run typecheck            # tsc --noEmit
npm run lint
```

Requires Node 18.18 or newer.

## Editing content

Open `src/data/resume.ts`. Nothing else needs touching for a content change.

**Adding the marketplace and npm links.** They are commented out in the `links`
array because the URLs were not known when the site was built. Uncomment and fill
them in — the hero buttons and the contact list pick them up automatically.

```ts
{ kind: 'npm', label: 'npm', href: 'https://www.npmjs.com/~<username>' },
{ kind: 'vscode', label: 'VS Code Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=<id>' },
{ kind: 'jetbrains', label: 'JetBrains Marketplace', href: 'https://plugins.jetbrains.com/plugin/<id>' },
```

**Adding adoption numbers.** The `metrics` field on a product is optional and
commented out. Uncomment it and the Adoption row appears; leave it out and the row
does not render at all. There is no placeholder state — a number is either real or
absent.

```ts
metrics: [
  { label: 'Installs', value: '1,204' },
  { label: 'Weekly downloads', value: '180' },
],
```

Same rule for `repo` on a product, `href` on a distribution channel, and `detail`
on an education entry.

**Before deploying**, set `person.siteUrl` to the real domain. It feeds the
canonical URL, the sitemap, the robots file and the OpenGraph tags.

## The CV download

The **Download CV** button serves `public/Wenjin-Yu-CV.pdf` as a static asset.
Replace that file to update the download — no code change needed. The path is
configured once in `resumeFile` in `src/data/resume.ts`.

The **Print** button still calls `window.print()` against the print stylesheet in
`globals.css`, which drops the navigation and controls, forces a light palette,
reveals the plain-text URLs that are icon-only on screen, and sets page-break
rules. That path emits real selectable text, so anything printed from the page is
parseable by applicant tracking systems — a canvas-to-image library would produce a
file that looks identical and reads as an empty page to a parser.

## The header

Only sections carrying a `nav` field in the `sections` array appear in the header.
Adding a `nav` to every section overflows the column: at prose width there are
696px of usable space, and the full seven-item list needs 779px, which is what
makes labels wrap mid-word. Keep it to four or five short labels.

## Layout

```
src/
├── app/
│   ├── layout.tsx            metadata, JSON-LD, pre-paint theme script
│   ├── page.tsx              section order
│   ├── globals.css           tokens, base styles, print sheet
│   ├── opengraph-image.tsx   social card, generated at build from resume.ts
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── primitives.tsx        Section, Eyebrow, StatusPill, TechList, Bullets
│   ├── Header.tsx            sticky nav + skip link
│   ├── Hero.tsx
│   ├── PublishedSoftware.tsx
│   ├── ArchitectureDiagram.tsx
│   ├── sections.tsx          About, Architecture, Projects, Stack, Education, Contact
│   └── Controls.tsx          theme, copy, print, share — the only client components
├── data/resume.ts
└── lib/schema.ts             Schema.org Person
```

Only `Controls.tsx` is a client component. Everything else renders on the server,
which is why the full text is present in the HTML with JavaScript disabled.

## Deliberate omissions

**No Framer Motion.** It costs roughly 50 kB gzipped to do three fades that CSS
does for nothing. The two animations on the page are a keyframe in the Tailwind
config and a handful of `transition-colors`.

**No web fonts.** System font stacks, so there is no font request, no FOUT and no
layout shift. To switch to a custom face later, use `next/font` — it self-hosts and
preloads, so the tradeoff stays reasonable.

**No analytics.**

**No Experience section.** There is no formal employment to list, and a heading
with nothing under it reads worse than no heading. When there is something to put
there, add an `experience` array to `resume.ts` and a section that consumes it.

## Deploying

Fully static — `next build` prerenders every route. Any static host works. On
Vercel, import the repository and accept the defaults.
# MeikuDev
