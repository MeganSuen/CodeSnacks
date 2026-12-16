<h1><img src="public/icons/icon-192-v6.png" alt="" width="42" height="42" valign="middle"> CodeSnacks</h1>

<p>
  <img src="docs/assets/readme/feature-badges.png" height="34" alt="120 Python cards, offline-ready PWA, and local progress">
  <a href="https://github.com/MeganSuen/CodeSnacks/actions/workflows/ci.yml"><img src="docs/assets/readme/engineering-badges.png" height="34" alt="React, TypeScript, Vite, and GitHub Actions CI. View the CI runs."></a>
</p>

**Learn to read Python, one card at a time.**

CodeSnacks is a mobile-first flashcard app for beginners. Read short Python examples with line-by-line explanations, browse seven topics, and search by keyword or code symbol. Take quizzes of up to five questions and revisit missed answers. Favorites, study status, and quiz progress are stored on the device.

**[Try CodeSnacks](https://codesnacks.pages.dev)**

On iPhone, open the site in Safari and choose **Share → Add to Home Screen** to install it as a web app. The core features work offline after the first successful online load.

## Screenshots

The app interface is in Simplified Chinese. The screenshots show demo progress in a mobile viewport.

![Study cards, browse the card library, and search offline](docs/assets/readme/study-and-search.png)

![Choose a quiz scope, see answer feedback, and review learning records](docs/assets/readme/quiz-and-progress.png)

<details>
<summary>See line-by-line explanations, quiz results, and missed questions</summary>

![Expanded explanation, final quiz score and actions, and missed questions](docs/assets/readme/explanations-and-review.png)

</details>

## Run locally

Use Node.js 24 and Python 3.9 (available as `python3`) to match CI.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

GitHub Actions runs these checks on pull requests targeting `main` and on pushes to `main`. Cloudflare Pages provides branch previews and publishes `main` to the live site.

Card content lives in [`src/data/cards`](src/data/cards/). Keep existing card IDs stable so saved progress stays linked. When adding cards, update the [card count and category tests](tests/cards-quality.test.ts).

## License

CodeSnacks is available under the [MIT License](LICENSE). The bundled font is distributed under the [SIL Open Font License 1.1](public/fonts/OFL-NotoSansSC.txt).
