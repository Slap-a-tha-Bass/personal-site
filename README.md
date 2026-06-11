# Corey DeLoach — Personal Site

Personal website for Corey DeLoach, a full-stack software engineer in Birmingham, AL.
Built with Next.js (App Router), TypeScript, and Tailwind CSS, based on the Tailwind Plus
"Spotlight" template.

## Pages

- `/` — Home: intro, current work history, and what I'm building now
- `/about` — About: longer bio and contact links
- `/projects` — Projects: MAYA, Outrly, the Main Street Inc CRM, and freelance SEO work

## Develop

Use **pnpm** only — mixing `npm install` with this project corrupts `node_modules` and breaks PostCSS in dev.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

If you ever see PostCSS errors after using npm, reset dependencies:

```bash
rm -rf node_modules .next && pnpm install
```

## Build

```bash
pnpm build
pnpm start
```

## Notes

- Update the GitHub and LinkedIn URLs in `src/app/page.tsx` and `src/app/about/page.tsx`
  (`GITHUB_URL` / `LINKEDIN_URL`) if your handles differ.
- The "Download résumé" button links to `public/Corey_DeLoach_Resume.docx`.
- Avatar lives at `public/corey-headshot.jpeg`.
- The decorative photo strip on the home page uses images in `public/photos/`.
