# Armaan Mathur

[armaanmathur.com](https://armaanmathur.com/)

Hardware, robotics, and a few things I’ve shipped.

## Edit

- Content: `content/portfolio.ts`
- Page: `app/page.tsx`
- Design: `app/prototype.css`
- ASCII background: `app/components/ascii-backdrop.tsx`
- Resume: `public/resume.pdf`
- Link preview: `app/layout.tsx` and `public/social-preview-v2.png`
- Regenerate preview image: `node scripts/generate-social-preview.mjs`
- Browser icon: `public/favicon.svg`

```sh
npm ci
npm run dev
```

Next.js, TypeScript, Vercel.

## Versions

The approved portfolio lives on `main` and publishes to Vercel.

| Version | Git reference |
| --- | --- |
| Original live design | `portfolio-before-refresh-2026-11-30` |
| First gallery draft | `portfolio-refresh-draft-v1` |
| Live design | `main` |
| Project grid draft history | `prototype/project-grid` |
| Before the project grid | `portfolio-before-project-grid` |
| Before the redesigns | `portfolio-before-redesign-2026-12-15` |
| Typography draft | `prototype/after-hours` |
| Approved ASCII design | `main` |
| ASCII draft history | `prototype/gradient-ascii` |
| Previous live design | `portfolio-before-ascii-launch` |
| Saved prototype history | `prototype/signal-study` |

Make changes on a branch, preview them, then merge into `main` when ready. To revisit a version, create a branch from its tag. To undo a published change, revert the commit. Nothing needs to be overwritten.

[Design and project choices](docs/prototype-notes.md)

ASCII background from [React Bits](https://reactbits.dev/backgrounds/gradient-ascii). [License](docs/licenses/react-bits.md).
