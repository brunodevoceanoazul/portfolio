# Bruno Bisogni · Portfolio

Bilingual professional portfolio built with **Next.js, TypeScript/TSX and Tailwind CSS**. Case studies connect the business problem, my contribution, engineering decisions, and experience gained.

[Português](https://brunodevoceanoazul.github.io/portfolio/pt/) · [English](https://brunodevoceanoazul.github.io/portfolio/en/) · [Case studies](https://brunodevoceanoazul.github.io/portfolio/en/projects/) · [Résumé](https://brunodevoceanoazul.github.io/portfolio/en/resume/)

## Development

Use Node.js 22 or later. Run `npm ci`, then `npm run dev`. Run `npm run typecheck` and `npm run build` before publishing. The build exports a static site to `out/`; GitHub Actions publishes it to GitHub Pages with the repository base path.

`npm run format` formats the source. `npm run build` uses the supported webpack build to avoid local Turbopack process restrictions during CSS processing.

## Content

- `app/portfolio.ts`: typed case studies, navigation, bilingual copy and institution references.
- `app/history.ts`: complete résumé and sourced press timeline.
- `app/narrative.ts`: career chapters, education tracks, awards and project identities.
- `app/demos.tsx`: independent interactive product showcases using synthetic data.
- `app/[[...route]]/page.tsx`: pages and localized case routes.
- `app/controls.tsx`: accessible case filters, printing and opt-in video.
- `app/site.css`: Tailwind theme, reusable components, mobile and print styles.
- `public/cv/`: downloadable Portuguese and English résumés.

The case selection distinguishes historical professional work from evolving products. Team awards are attributed to teams. Private source code and client data are not included. The Periscópio, ÍRIS and Radar showcases are independent portfolio implementations with synthetic records and local state. They do not call product APIs, send messages, use geolocation or persist visitor input, and are not evidence of production behavior.

## Assets and references

Institution logos identify the specific relationship described alongside each: education, employment or program selection. They do not imply endorsement.

- Speaking photograph and HIVIUM, Sócio do Tabuleiro, Periscópio and ÍRIS assets: supplied by Bruno for this portfolio. Radar mark: project brand asset provided through the authorized repository review. Product brands identify the corresponding case; they do not imply third-party endorsement.
- Personal monogram: original Bruno Bisogni identity from the earlier portfolio.
- Rocketseat logo: official [Rocketseat website](https://www.rocketseat.com.br/) and its Sanity CDN asset.
- Founder Institute logo: official [Founder Institute website](https://fi.co/).
- wtime logo: official [wtime website](https://wtime.com.br/).
- Sebrae for Startups logo: official [Sebrae for Startups website](https://sebraeforstartups.sebraesp.com.br/); HIVIUM selection links to the official program list.
- Manrope: [Google Fonts](https://github.com/google/fonts/tree/main/ofl/manrope), distributed under the SIL Open Font License included in `public/fonts/OFL.txt`.

No analytics or tracking cookies are included. External video loads only after a visitor chooses to open it.

## December 2026 revision

Dark green identity, original product marks and speaking photograph; career narrative from bilingual support in 2010 through consulting, leadership, business, data and product engineering; eight case studies; three bilingual interactive demonstrations; applied education and ongoing Estudos Teóricos Psicanalíticos e Sociais studies; public award references; concise and complete résumé PDFs; bilingual contact hub. Work with teams and delivery partners is attributed explicitly.

Metadata includes localized canonical and alternate URLs, a sitemap and visible-content-aligned structured data. `llms.txt` is an optional reading summary, not a claim of AI search ranking.
