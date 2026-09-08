# Contributing to Weather Widget

Thanks for your interest in improving this project! It's a small, learning-oriented
Next.js app, so contributions of any size — a typo fix, a new weather condition
message, a whole forecast feature — are welcome.

## Getting set up

1. Fork and clone the repo.
2. `npm install`
3. Copy `.env.example` to `.env.local` and add a free API key from
   [weatherapi.com](https://www.weatherapi.com/) (or
   [apilayer.com](https://app.apilayer.com/dashboard) as an alternative).
4. `npm run dev` and open [http://localhost:3000](http://localhost:3000).

## Before opening a PR

```bash
npm run lint   # code style
npm test       # unit tests for lib/weather-utils.ts
npm run build  # production build must succeed
```

All three run in CI on every push and pull request (see `.github/workflows/ci.yml`).

## Code style

- Pure, presentation-independent logic (formatting messages, unit conversions,
  etc.) belongs in `lib/`, not inside components — see `lib/weather-utils.ts`
  for the pattern, and add a matching test in `lib/weather-utils.test.ts`.
- Keep components focused on rendering and state; delegate calculations to
  `lib/` helpers so they stay easy to unit test.

## Reporting bugs / suggesting features

Open a GitHub issue with steps to reproduce (for bugs) or the use case you have
in mind (for features). Screenshots are always appreciated for UI issues.
