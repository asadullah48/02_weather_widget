# 🌤️ Weather Widget

A clean, single-purpose weather lookup app built with Next.js 15 and TypeScript.
Search any city and get an instant, plain-English read on the conditions —
temperature, sky, and time-of-day — powered by a live weather API.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss)
![CI](https://github.com/asadullah48/02_weather_widget/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

## 📖 Overview

This is the second build in a numbered series of hands-on frontend exercises
(`02_`) — small, focused apps that each nail one interaction pattern before
moving to the next. This one is about **fetching, transforming, and presenting
external API data cleanly**: a shadcn/ui `Card`, a controlled search form, and
a set of pure functions that turn raw API numbers into human-readable copy.

That "fetch → interpret → render" shape is also the core loop behind any
AI agent that calls a tool: get structured data back, reason over it, and
hand the caller something useful. This widget is a small, dependency-light
place to practice that loop without an LLM in the way.

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router) + React 18
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + `tailwindcss-animate`
- **UI components:** shadcn/ui (`Card`, `Input`, `Button`) on Radix primitives
- **Icons:** lucide-react
- **Data:** [WeatherAPI.com](https://www.weatherapi.com/) current-conditions endpoint
- **Testing:** Vitest (unit tests for the message-formatting logic)
- **CI:** GitHub Actions (lint → test → build on every push/PR)

## ✨ Features

- 🔍 Search current weather by city name
- 🌡️ Contextual temperature messages (e.g. *"It's a pleasant 24°C. Enjoy the
  nice weather!"*) instead of a bare number
- ☁️ Friendly, plain-English readings for common conditions (sunny, rain,
  thunderstorm, snow, mist, fog, and more)
- 🌗 Day/night-aware location label based on the local hour
- ⏳ Loading and error states (empty input, city not found)
- ✅ Unit-tested formatting logic, decoupled from the UI (`lib/weather-utils.ts`)

## 🧭 Agentic AI Alignment

Small as it is, this project is a deliberate building block toward the
**Agentic AI ARA journey** (Autonomous, Resilient, Adaptive systems):

- **Autonomy** — the pure functions in `lib/weather-utils.ts` are decoupled
  from React and the network call, so they can be lifted directly into a
  tool an agent calls (e.g. an MCP `get_weather_summary` tool) without any
  UI code coming along for the ride.
- **Resilience** — explicit loading/error states and a validated CI pipeline
  (lint, test, build on every push) model the same guardrails an agent
  pipeline needs around a flaky external API call.
- **Adaptivity** — the API key is swappable via `.env` with no code changes,
  and the message-generation logic is unit tested, so extending it (new
  conditions, new units, a different provider) is a safe, isolated change.

## 🚀 Getting Started

1. **Clone and install**
   ```bash
   git clone https://github.com/asadullah48/02_weather_widget.git
   cd 02_weather_widget
   npm install
   ```

2. **Get a free API key** — copy `.env.example` to `.env.local` and fill in
   `NEXT_PUBLIC_WEATHER_API_KEY`:
   ```bash
   cp .env.example .env.local
   ```
   - Primary: [weatherapi.com](https://www.weatherapi.com/) — free tier, no
     credit card required.
   - Alternative: [apilayer.com/dashboard](https://app.apilayer.com/dashboard)
     (Weatherstack) also offers a free tier if you'd rather use that provider.

3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) and search a city.

## 🧪 Testing

The message-formatting logic lives in `lib/weather-utils.ts`, separate from
the component, specifically so it can be tested without mocking the network
or rendering React:

```bash
npm test     # run the Vitest suite (lib/weather-utils.test.ts)
npm run lint # ESLint
npm run build
```

All three are run automatically in CI on every push and pull request.

## 📁 Project Structure

```
app/                  Next.js App Router entry (layout, page)
components/
  ui/                 shadcn/ui primitives (Card, Input, Button)
  weather-widget.tsx  Search form + weather display (client component)
lib/
  weather-utils.ts       Pure message-formatting helpers
  weather-utils.test.ts  Unit tests for the above
.github/workflows/    CI pipeline
```

## 🗺 Roadmap

- [ ] Celsius/Fahrenheit unit toggle
- [ ] Multi-day forecast view
- [ ] Wrap `lib/weather-utils.ts` as an MCP tool so an AI agent can query it directly
- [ ] Geolocation-based "weather near me" default
- [ ] Response caching to reduce redundant API calls per city

## 🤝 Contributing

Contributions are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md) for setup
steps and the checks that run in CI.

## 📄 License

MIT — see [LICENSE](./LICENSE).

## 👨‍💻 Author

Built by Asadullah Shafique.

🔗 Explore my portfolio showcasing Agentic AI projects and real-world applications:
[asadullahshafique-devunity.vercel.app](https://asadullahshafique-devunity.vercel.app)
