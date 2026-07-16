# Offline CRM

A test project I built to play around with local-first, offline-first sync using [Verdant](https://verdant.dev/). It's a tiny CRM (contacts, companies, notes) where all data lives in the browser and keeps working with no network, then syncs back to a server once you're online again.

Nothing here is meant for production. It's a hackday playground to get a feel for how Verdant handles local storage, migrations and realtime sync, wrapped in a React + TypeScript + shadcn/ui UI.

## Getting started

You need [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/).

Install the dependencies:

```bash
pnpm install
```

The sync server needs a token secret. Copy the example env file and generate one:

```bash
cp .env.example .env
openssl rand -hex 32   # paste the result as TOKEN_SECRET in .env
```

Start the Verdant sync server (listens on port `3000`):

```bash
pnpm run:server
```

In another terminal, start the app:

```bash
pnpm dev
```

The app is then available at `http://localhost:5173`. Open it in two browsers (or two tabs) to watch changes sync in realtime, or go offline and see everything keep working locally.
