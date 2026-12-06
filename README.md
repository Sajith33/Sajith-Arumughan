# Sajith Arumughan — professional portfolio

Open the [redesigned portfolio on GitHub Pages](https://sajith33.github.io/Sajith-Arumughan/portfolio/). This branch holds the editable React and TypeScript project. The published files live in the `portfolio/` directory on `main`. The repository’s original homepage is available at its existing address.

## Download

- [Download the full editable project](https://github.com/Sajith33/Sajith-Arumughan/archive/refs/heads/portfolio-redesign.zip)
- [Download the built site for GitHub Pages](https://sajith33.github.io/Sajith-Arumughan/portfolio/downloads/Sajith-Arumughan-GitHub-Pages.zip)

The built ZIP contains a `docs/` folder for deployment to the root of this project’s Pages site. A site maintainer can upload that folder to the repository and choose **Settings → Pages → Deploy from a branch → main → /docs** to serve it at the main website address. The current public preview uses the existing branch publishing configuration.

## Develop locally

Use Node.js 22.12 or newer. Install the locked packages and start Vite from the directory containing `package.json`.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite at `/Sajith-Arumughan/`. Build and preview the static output with the following commands.

```sh
npm run build
npm run preview
```

The build type-checks the source, bundles assets, renders the homepage and article routes to HTML, and writes a sitemap, metadata and 404 page to `dist/`. Fonts and images are served locally. The website uses no backend or paid APIs.

## Edit the portfolio

| Content | File or collection |
| --- | --- |
| Identity, biography, opportunities, language and contact details | `person` in `src/data/portfolio.ts` |
| Positions, responsibilities and employer links | `positions`, current role first. Use `YYYY-MM` employment dates and `end: null` for the ongoing role. |
| Degrees, diplomas, internships and certifications | `education` |
| Technical expertise and laboratory galleries | `skills` and `instruments` |
| Research abstracts, methods, tools, outcomes, future experiments and optional photographs | `projects` |
| Development interests | `growth` |
| Résumé, original photographs and render sizes | `public/media/` |
| Layout, themes and typography | `src/style.css` |
| Site title and social sharing | `index.html` and `public/media/social.jpg` |

Experience is calculated from elapsed calendar months. Overlapping appointments are counted once. The diploma is identified as pursuing. Source photographs, the original PDF, employer dates and contact details come from the [previous portfolio](https://github.com/Sajith33/Sajith-Arumughan/blob/7e8d11c8d478caf6c09bbef8b6db80c9f57b2fa7/index.html). The snapshot contained six distinct photographs and the résumé. The molecular figure is conceptual artwork. Project summaries distinguish reported study results from proposed experiments.

## Publish writing

Add one JSON file per article to `content/articles/`. Each article has a unique hyphenated lowercase `slug`, a `title`, `summary`, `category`, an ISO publication `date`, a `status`, and a `sections` array. Each section has a `heading` and a `paragraphs` array of strings. Set the status to `published` to include an article in a build on or after its publication date. Keep unfinished records at `draft`. Files in a public Git repository are visible in the source, including drafts.

Restart the development server or rebuild after editing article files. Eligible articles are included in the search, category filters, reading-time calculation, static article pages, homepage writing section and sitemap.

## Deploy

For an update to the current live redesign under `/portfolio/`, build with its base path.

```sh
PORTFOLIO_BASE=/Sajith-Arumughan/portfolio/ npm run build
```

Copy the contents of `dist/` into `portfolio/` on the publishing branch, preserving the existing `downloads/` folder unless refreshing the ZIP. Commit and push the changed files. GitHub Pages serves them after its deployment finishes.

For a future release at the root address, the default build targets `/Sajith-Arumughan/`. The repository includes a manually triggered Pages workflow. To use it, merge the reviewed source into the default branch, switch the Pages source to GitHub Actions and run **Deploy tested portfolio to GitHub Pages**.

## Interaction and accessibility

The gallery and research dialogs support keyboard focus and Escape. The skill tabs support arrow keys. Scrolling remains native, and reduced-motion preferences disable decorative movement. A single viewport-sized wallpaper runs from the hero through the footer and across the knowledge hub, article and detail views. The default navy and optional pearl theme use the same refraction model. Add `data-widget` to a content panel to apply the glass material and register its lens. Use `data-glass-lens` on a separately styled control. An intersection observer selects visible surfaces, including dynamically inserted panels. WebGL samples the moving folds through each rounded edge. Canvas 2D supplies an alternative when WebGL is unavailable, and CSS supplies a static wallpaper before either renderer starts. The pause button in the floating navigation remembers the visitor’s choice across pages. The renderer stops animating in hidden tabs and under reduced-motion preferences. The supplied video served as a visual reference. The deployed artwork is original and ships as two local WebP files. Font licenses accompany the distribution under `public/licenses/`.
