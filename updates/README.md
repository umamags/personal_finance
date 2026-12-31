# Money by Life Stage — Personal Finance Website

Personal finance organised by life stage (teens, 20s, working ages,
preparing to retire, above 75), with **separate US and India sections**,
five calculators, and worked life-decision cases. Education, not advice.
The plan and build batches are in `PLAN.md`. Batch 0 (template sample)
plus Batch 1 chapters are built, on the history app's shape.

## What's built so far (Batch 0 + Batch 1)

- Site skeleton: home, all five stage paths, topic library, calculators
  hub, cases, US and India country sections, search, large-type toggle.
- One complete unit of each kind, as templates for the rest:
  - Stage path: **Young Adults** (all five paths are filled in data;
    Young Adults is the reference shape)
  - Topic chapter: **Asset vs Liability**
    (`backend/data/chapters/asset-vs-liability.json`)
  - Case: **Graduate With a Loan: Overpay It or Start Investing?**
    (`backend/data/cases/graduate-loan-vs-invest.json`), with separate
    US and India variants and hand-checked arithmetic
  - Calculators: **all five working** (investment, education, retirement,
    house purchase, car loan), country-aware currency/defaults, pure
    functions with unit tests
- Batch 1 full chapters: Foundations, Saving and the Safety Net, Debt and
  Credit, Investing Basics, Asset Classes Compared (6 of 16 topics full).
- House break-even includes buying/selling costs and deposit opportunity
  cost (year 6 US / year 7 India on defaults).
- Remaining topics/cases are outlined previews, queued in PLAN.md batches.

## Layout

```
personal-finance/
├── PLAN.md              plan, decisions, build batches
├── frontend/            React app (Vite)
│   └── src/
│       ├── App.jsx                  stages, topics, cases, country sections
│       ├── calculators.js           pure calculator functions
│       ├── calculators.test.js      node:test unit tests
│       ├── components/Calculators.jsx
│       └── api.js                   API client (VITE_API_BASE, defaults to /api)
└── backend/             PHP API (no dependencies)
    ├── public/index.php router + endpoints
    ├── src/DataStore.php
    └── data/            stages.json, topics.json, cases.json,
                         calculators.json, countries.json
                         chapters/<slug>.json, cases/<slug>.json  ← edit content here
```

## Run it

Terminal 1 — PHP API on port 8000:

```sh
php -S localhost:8000 -t backend/public backend/public/index.php
```

Terminal 2 — React dev server on port 5173 (proxies `/api` to PHP):

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

Calculator tests: `cd frontend && npm test`
Production build: `cd frontend && npm run build` → `frontend/dist/`.
Serve `dist/` from any static host and point `VITE_API_BASE` at the PHP API
origin if it lives elsewhere; under Apache, `backend/public/.htaccess`
routes API requests to `index.php`.

## API

| Endpoint | Returns |
|---|---|
| `GET /api/health` | status + endpoint list |
| `GET /api/site` | stages + topics + cases + calculators + countries |
| `GET /api/stages` / `/api/stages/{slug}` | life-stage paths |
| `GET /api/topics` / `/api/topics/{slug}` | topics, full chapter merged where present |
| `GET /api/cases` / `/api/cases/{slug}` | cases, full detail merged where present |
| `GET /api/calculators` | calculator metadata |
| `GET /api/countries` / `/api/countries/{us\|india}` | country sections |
| `GET /api/search?q=gold` | matches across stages, topics, cases, countries |

All responses are JSON: `{ "data": ... }` or `{ "error": "..." }`.

## Building out the detail

Content lives in `backend/data/*.json` — no code changes needed to deepen
a topic or case. A full topic chapter goes in
`backend/data/chapters/<topic-slug>.json` (copy `asset-vs-liability.json`'s
shape: big questions, sections, table, worked example, myth vs fact,
pitfalls, stage notes, US/India country notes, checklist, quiz) and set
the topic's `status` to `"full"` in `topics.json`. Cases work the same way
via `backend/data/cases/<case-slug>.json`, with US and India `variants`.
