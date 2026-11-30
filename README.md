# Armaan Mathur

[armaanmathur.com](https://armaanmathur.com/)

Hardware, robotics, and a few things I’ve shipped.

## Make it yours

- Content → `content/portfolio.ts`
- Intro → `app/page.tsx`
- Styling → `app/globals.css`
- Draft gallery styling → `app/refresh.css`
- Resume → `public/resume.pdf`

## Run locally

```sh
npm ci
npm run dev
```

Built with Next.js and TypeScript. Hosted on Vercel.

## Drafts & versions

Work on a branch, preview locally, then merge into `main` when it’s ready. Only `main` updates the live site.

The current refresh lives on `draft/broader-portfolio`. The previous design is saved as `portfolio-before-refresh-2026-11-30` (`aa0f803`). These references are local until pushed.

To revisit an old design safely, create a new branch from its commit or tag. To undo a published change, revert its commit; the history stays intact. Vercel also keeps past production deployments for a quick rollback.
