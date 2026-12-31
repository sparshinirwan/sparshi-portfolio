# Sparshi Nirwan — Personal Portfolio

An editorial, interactive personal portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run lint
npm run build
npm run start
```

## Updating Your Personal Details (Single Source of Truth)

All profile text, links, projects, publication metadata, experience entries, achievements, and skills live in [`src/data/site.ts`](./src/data/site.ts).

Before deploying to Vercel, update these editable fields:

1. **Contact & Socials** (`siteConfig.contact`):
   - `email` (enables the live `mailto:` link and copy button)
   - `githubUrl`
   - `linkedinUrl`
2. **CV / Resume PDF**:
   - Replace [`public/resume.pdf`](./public/resume.pdf) with your latest exported CV PDF.
3. **Projects** (`projects`):
   - Add real `githubUrl`, `liveUrl`, and finalized technical decisions for each project.
   - Replace conceptual SVG plates by dropping screenshots/demos under `public/projects/` when ready.
4. **Springer Publication** (`researchPublication`):
   - Add the official Springer Link / DOI URL to `publicationUrl`.
   - Verify exact author ordering and volume/page range in `bibtex`.
5. **Experience & Achievements** (`experienceEntries`, `achievementEntries`):
   - Add exact durations/dates and any verified certifications from your CV.

## Portrait Video

The original uploaded studio portrait video is preserved unmodified at [`public/videos/sparshi-portrait.mp4`](./public/videos/sparshi-portrait.mp4) and displayed at its native 16:9 aspect ratio with `autoPlay`, `muted`, `loop`, and `playsInline` (no native controls, respects `prefers-reduced-motion`).

## Deployment

Ready for GitHub version control and one-click deployment on Vercel.
