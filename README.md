# [Brand name] website

Bilingual (ES/EN) one-page site: AI automation, web and design plans for businesses in Latin America.

Single file, no build step: `index.html` (HTML, CSS and JS inline, fonts from Google Fonts).

## Run locally

Open `index.html` in a browser.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to Settings, Pages.
3. Source: Deploy from a branch. Branch: `main`, folder `/ (root)`.
4. The site goes live at `https://<user>.github.io/<repo>/`.

## Before going live

- Replace every `[Nombre de la marca]` and `[Brand name]`, then remove the "Borrador" banner.
- Forms are not connected yet. They validate the fields and show "not connected". Pick a service later (Formspree, Web3Forms or similar) and send the data from the two submit handlers at the bottom of `index.html`.
- Case studies show results from the team's previous work, without client names. The 235 to 330 hours per year is a projection and is labeled that way.
- Add `og:image`, `og:url` and a canonical link once the domain is known.
