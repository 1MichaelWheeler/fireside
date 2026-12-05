# Fireside

Live site: [https://1michaelwheeler.github.io/fireside/](https://1michaelwheeler.github.io/fireside/)

Fireside is a small, unofficial app for parents who want to teach the things school does not put on the test. Pick a category and a topic — money, character, friendship, work, safety, health, or this week’s [Come, Follow Me](https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026?lang=eng) reading — and it drafts a lesson short enough for a weeknight at the table.

A lesson has:

- a hook story or a real-life scene
- two to four principles
- discussion questions for young kids, teens, and adults
- a hands-on activity or a practice for the week
- a family commitment

Faith lessons can also include a scripture, a hymn or children’s song, and a short testimony prompt. Other categories are not written as religious lessons.

Lessons are drafted by [Grok](https://x.ai/) through the xAI API. You can open the app with no key and read two saved samples: one about needs and wants, and one Come, Follow Me fireside on Joseph (Genesis 37–41, the week of March 9–15, 2026).

Fireside is not affiliated with, endorsed by, or published by The Church of Jesus Christ of Latter-day Saints. The 2026 schedule is included so a family can study alongside the official manual. It is not a replacement for that manual or for your own reading.

![The Fireside home screen, with categories for faith, money, character, and the rest of family life](docs/screenshots/main.png)

![A sample money lesson: needs, wants, and the first ten dollars](docs/screenshots/sample-lesson.png)

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

```bash
npm test        # schedule, prompt, and API-shape checks
npm run build   # typecheck and static build into dist/
npm run preview # serve the built site
```

`dist/` is a static site. There is no server.

## GitHub Pages

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow installs dependencies, builds with `npm run build`, uploads `dist/` with `actions/upload-pages-artifact`, and publishes it with `actions/deploy-pages`. Vite’s `base` is `/fireside/`, so the site is served at [https://1michaelwheeler.github.io/fireside/](https://1michaelwheeler.github.io/fireside/). In the repository settings, Pages should use **GitHub Actions** as the source.

## How Grok is used

When you write a lesson, the browser sends one request:

`POST https://api.x.ai/v1/chat/completions`

The model is `grok-4.7`. The body is an OpenAI-style chat completion: a system prompt that describes the lesson shape, and a user message with the category, topic, ages, length (15, 30, or 45 minutes), and tone. Come, Follow Me lessons also include that week’s title, dates, and scripture block, and ask for a story from that reading. The reply is JSON. Fireside turns it into the page you can print or copy.

The request goes straight from your browser to `api.x.ai`. Fireside has no backend.

## Your API key

Paste a key from the [xAI console](https://console.x.ai/). It is saved only in this browser, under `localStorage` key `fireside.xaiApiKey`.

- It is sent only as the `Authorization: Bearer` header on that one request to `api.x.ai`.
- It is not written into a lesson, not stored with lesson history, and not sent anywhere else.
- Remove it with “Remove key from this browser,” or clear the site’s data in your browser.
- Nothing in this repository is an API key. Do not add one.

Without a key, use **View a sample lesson** or **Come, Follow Me sample**. Choosing “Show a sample instead” does the same thing.

## Lesson history

Lessons you open or generate are kept in `localStorage` on this device (`fireside.history`), so you can see what you have already taught. Clearing site data clears the history. It never leaves the browser.

## The 2026 Come, Follow Me schedule

The Faith category includes every week of *Come, Follow Me—For Home and Church: Old Testament 2026*, from December 29, 2025–January 4, 2026 through December 21–27, 2026. The app opens on the week that contains today, and says so when today falls outside that year.

Dates, scripture blocks, and lesson titles were checked against the Church’s manual, not filled in from memory:

- [Contents](https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/000-contents?lang=eng)
- [Manual PDF](https://assets.churchofjesuschrist.org/wd/xb/wdxbkqgag1jqmky1tsf3ptcjcgdil2x1hx906m21/2026_come_follow_me_for_home_and_church_old_testament.pdf)

Each week links to its lesson, `/01` through `/52`. A week that could not be confirmed would be flagged in the data (`verified: false`) and in the week card. Every week in this version is marked verified.

## Adding a category

Edit [`src/data/categories.ts`](src/data/categories.ts). Append a category with an `id`, `name`, `blurb`, `faith` (true only if scripture and a song belong in the lesson), and a list of topics. The last topic can use `id: "custom"` for a free-text topic. The home screen picks it up with no other wiring.

## License

[MIT](LICENSE).
