# Thanoj Kumar · Portfolio

Personal portfolio of Malireddy Thanoj Kumar. The project is a static site with a custom interactive mathematical sculpture, project case studies and a printable résumé.

## Local preview

Run `python -m http.server 8080 --directory public` from the project root and open http://localhost:8080. No packages, database, API keys or build step are required.

## Deploy

[Deploy to Vercel](https://vercel.com/new/import?s=https%3A%2F%2Fgithub.com%2F23f3001167%2FPortofolio)

Import this repository from the account that owns it, use the repository root and the Other preset, and serve `public` as the output directory. The production branch is `main`. The output directory is configured in vercel.json.

## Update

- Edit public/index.html for the introduction, experience, education and contact details.
- Edit public/projects.js for project cards and case studies.
- The rotating artwork is drawn locally by public/knot.js. It supports dragging, keyboard controls and reduced motion.
- Replace public/Thanoj-Kumar-Resume.pdf to update the download. Review personal information before committing.
- DM Sans is included under the SIL Open Font License in public/fonts/OFL.txt.
