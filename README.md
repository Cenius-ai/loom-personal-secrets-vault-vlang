# Loom — Personal Secrets Vault — complete V web application example app

**Loom — Personal Secrets Vault** is a free, open-source web application written in V. A personal password/secret manager web application built with Next.js (App Router, TypeScript, Tailwind CSS). Every Loom — Personal Secrets Vault file — code, design, seeded demo data — ships in this repository under the Apache-2.0 license. Self-host it, or [remix Loom — Personal Secrets Vault on cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang) to get a custom build with full rebrand rights.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-V-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Loom — Personal Secrets Vault demo — web application built with V](.github/media/hero.gif)

📽 **[Demo video on cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang)** — the complete run-through · [MP4](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Loom — Personal Secrets Vault web application screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Loom — Personal Secrets Vault web application screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Loom — Personal Secrets Vault web application screenshot 3"/>

## Features

- Folder Management
- Secret CRUD
- Secret Detail & Copy
- Seeded Demo Data
- Light/Dark Mode
- Responsive Layout
- Master Password Lock
- Global Search

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Architecture

The repository contains 67 files of V source, organised under `app/`, `components/`, `data/`, `lib/`, `public/`, `scripts/`. `install.sh` provisions dependencies and seeds demo data so the app starts with something real to explore. Installation walkthrough: [`INSTALL.md`](INSTALL.md).

## Usage guide

### Overview

This is **loom** — an HTTP API + web UI. This document covers the surface area you can use, with copy-pasteable examples for each entry point. For setup, see `INSTALL.md`.

### Quickstart

After completing the install steps in `INSTALL.md`:

```bash
npm run dev    # start the server
## in another terminal:
curl http://localhost:8000/
```

### Endpoints

Every endpoint below was extracted from the source by the route scanner (Next.js / FastAPI / Flask / Django / Express).

| Method | Path | Source file |
|--------|------|-------------|
| `GET` | `/` | `app/page.tsx` |
| `GET` | `/about` | `app/about/page.tsx` |
| `GET` | `/folder/:id` | `app/folder/[id]/page.tsx` |
| `GET` | `/lock` | `app/lock/page.tsx` |
| `GET` | `/secret/:id` | `app/secret/[id]/page.tsx` |
| `GET` | `/settings` | `app/settings/page.tsx` |

#### curl examples

##### `GET /`

```bash
curl http://localhost:8000/
```

##### `GET /about`

```bash
curl http://localhost:8000/about
```

##### `GET /folder/:id`

```bash
curl http://localhost:8000/folder/1
```

##### `GET /lock`

```bash
curl http://localhost:8000/lock
```

##### `GET /secret/:id`

```bash
curl http://localhost:8000/secret/1
```

### Worked example

1. Boot the server (`npm run dev`).
2. Hit a smoke-test endpoint:

```bash
curl -sS http://localhost:8000/
```

3. If you get a JSON / HTML response, the server is healthy. Inspect `.env` if it errors with an auth/config failure.

### Reference

#### Entry points

_No explicit entry points declared in this project's manifests._

#### Surface index (auto-extracted)

_Full guide: [`USAGE.md`](USAGE.md)_

## FAQ

### Can I deploy Loom — Personal Secrets Vault on my own infrastructure?

Everything you need ships in this repo: clone it, run `./install.sh` to install dependencies and seed demo data, then follow [`INSTALL.md`](INSTALL.md) to start it. No external services required.

### Can I rebrand or white-label Loom — Personal Secrets Vault?

Absolutely. [Open it on cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang) and remix it there — platform modifications come with full rebrand and relicense rights over your derivative, so the result is entirely yours.

### Can I use Loom — Personal Secrets Vault in a commercial project?

It is. Apache-2.0 licensing means you can build a product on it, sell it, or use it inside a company with no fees. Details: [LICENSE](LICENSE).

### What is Loom — Personal Secrets Vault built with?

Powered by V. This repo is the real thing — full source, seed data, and all — ready to clone and start up. Highlights include secret CRUD.

### Is there a no-code way to modify Loom — Personal Secrets Vault?

Open it on [cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang) and describe the changes you want in plain English — the platform modifies the app and gives you a new, downloadable build.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Loom — Personal Secrets Vault on the marketplace](https://cenius.ai/marketplace/p/loom-personal-secrets-vault?ref=gh&utm_campaign=loom-personal-secrets-vault-vlang) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
