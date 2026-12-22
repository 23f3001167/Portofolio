# Thanoj Kumar • Portfolio

[Live site](https://thanoj-kumar.vercel.app) · [Project directory](https://thanoj-kumar.vercel.app/projects)

The portfolio uses the Next.js App Router, React and TypeScript. Next.js pre-renders the homepage and each case study. Press Ctrl+K or ⌘K to search the site. Skill filters, previews and theme preference run in the browser. The site uses local fonts and needs no API keys, database or external font requests.

## Local development

Use Node.js 22.14 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run the following commands to check the types, build the production site, test the generated pages and serve the result.

```sh
npm run typecheck
npm run build
npm test
npm start
```

The tests read the output from the most recent build. Rebuild after changing content.

## Editing the portfolio

| File | Purpose |
| --- | --- |
| `data/profile.ts` | Name, contact links, work history, degrees, certificates, achievements and skills |
| `data/projects.ts` | Project descriptions, stack, repository and URL slug for each case study |
| `app/opengraph-image.tsx` | Social preview generated at build time |
| `components/PortfolioFeatures.tsx` | Research guide and email drafts |
| `app/layout.tsx` | Shared navigation, footer, fonts and metadata |
| `app/page.tsx` | Homepage content and section order |
| `app/projects/page.tsx` | All projects |
| `app/projects/[slug]/page.tsx` | Individual case studies and static route generation |
| `app/globals.css` | Colors, typography, light and dark themes, responsive layouts |
| `components/Navigation.tsx` | Keyboard search, mobile menu, active section and theme preference |
| `components/InteractiveSections.tsx` | Skill search, filters and contact controls |
| `components/ProjectCard.tsx` | Project cards on the homepage and project directory |
| `components/AppDemo.tsx` and `components/AppDemo.module.css` | Local parking and appointment simulations with sample data |
| `components/ProjectPreview.tsx` and `components/Preview.module.css` | Field count check, model comparison and simulated campus wallet |
| `app/robots.ts` and `app/sitemap.ts` | Search engine discovery |
| `public/Thanoj-Kumar-Resume.pdf` | Public résumé download |
| `public/Thanoj-Kumar-CV.pdf` | Public CV download |
| `tests/portfolio.test.mjs` | Build checks for navigation, project links and the résumé |
| `vercel.json` | Vercel framework selection and HTTP headers |

Add a project with a unique lowercase slug in `data/projects.ts`. Projects with a preview or `featured: true` also appear on the homepage. Keep any chart values in sync with the exported evaluation results. The FieldSathi and DigiPay previews use illustrative data.

## Deployment

The Vercel project `thanoj-kumar` follows the GitHub production branch `main`. Use the Next.js preset and default output directory. The repository root contains the app. After pushing, confirm the production deployment points to the new commit.

Only commit public information. Keep dependencies, environment files and build artifacts out of version control. DM Sans is licensed under the SIL Open Font License in `public/fonts/OFL.txt`. Newsreader is bundled through Fontsource.
