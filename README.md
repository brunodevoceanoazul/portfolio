# Bruno Bisogni · Portfolio

Bilingual professional portfolio built with **Next.js, TypeScript/TSX and Tailwind CSS**. Case studies connect the business problem, my contribution, engineering decisions, and experience gained.

[Português](https://brunodevoceanoazul.github.io/portfolio/pt/) · [English](https://brunodevoceanoazul.github.io/portfolio/en/) · [Case studies](https://brunodevoceanoazul.github.io/portfolio/en/projects/) · [Résumé](https://brunodevoceanoazul.github.io/portfolio/en/resume/)

## Development

Use Node.js 22 or later. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` and `npm run build` before publishing. The build exports a static site to `out/`; GitHub Actions publishes it to GitHub Pages with the repository base path.

`npm run format` formats the source. `npm run build` uses the supported webpack build to avoid local Turbopack process restrictions during CSS processing.

## Content

- `app/portfolio.ts`: typed case studies, navigation, bilingual copy and institution references.
- `app/history.ts`: résumé and sourced press timeline.
- `app/[[...route]]/page.tsx`: pages and localized case routes.
- `app/controls.tsx`: accessible case filters, printing and opt-in video.
- `app/site.css`: Tailwind theme, reusable components, mobile and print styles.
- `public/cv/`: downloadable Portuguese and English résumés.

The case selection distinguishes historical professional work from evolving products. Team awards are attributed to teams. Private source code and client data are not included. Illustrations are conceptual, not product screenshots or measured business results.

## Assets and references

Institution logos identify the specific relationship described alongside each: education, employment or program selection. They do not imply endorsement.

- Professional portrait: public GitHub avatar of [brunodevoceanoazul](https://github.com/brunodevoceanoazul).
- Rocketseat logo: official [Rocketseat website](https://www.rocketseat.com.br/) and its Sanity CDN asset.
- Founder Institute logo: official [Founder Institute website](https://fi.co/).
- wtime logo: official [wtime website](https://wtime.com.br/).
- Sebrae for Startups logo: official [Sebrae for Startups website](https://sebraeforstartups.sebraesp.com.br/); HIVIUM selection links to the official program list.
- Manrope: [Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope), distributed under the SIL Open Font License included in `public/fonts/OFL.txt`.

No analytics or tracking cookies are included. External video loads only after a visitor chooses to open it.

## December 2026 revision

Technical leadership/full stack positioning, résumé PDFs in Portuguese and English, updated authentication and SQL case evidence, a historical Like a Bus prototype case, and a bilingual `/pt/links/` / `/en/links/` contact hub.
