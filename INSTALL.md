# Loom — Installation Guide

## System Requirements

- Node.js 20+
- npm

## Step-by-Step Setup

### 1. Install dependencies and seed demo data

```bash
sh install.sh
```

This will:
- Install all npm dependencies
- Create the `data/store.json` file with 3 folders and 13 demo secrets
- Pre-set the master password to `cenius`

### 2. Start the development server

```bash
npm run dev
```

The server binds to `0.0.0.0:3000` by default. Set the `PORT` environment variable to use a different port.

### 3. Open the app

Navigate to [http://localhost:3000](http://localhost:3000). You'll be redirected to the lock screen. Enter `cenius` as the master password to unlock the vault.

## Production Build

```bash
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env` and customize:

- `AUTH_TOKEN_SECRET` — Optional token secret (not used in dev; the demo token is stored in the JSON data file)

The app works out of the box with no `.env` file — all secrets have safe dev defaults.

## Troubleshooting

- **Port already in use:** Set `PORT=3001 npm run dev`
- **Data reset:** Delete `data/store.json` and restart — the app will re-seed automatically
- **Login rejected:** The demo master password is `cenius`. If you changed it, check `data/store.json` or delete it to reset.
