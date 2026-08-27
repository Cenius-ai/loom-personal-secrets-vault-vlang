# Using loom

## Overview

This is **loom** — an HTTP API + web UI. This document covers the surface area you can use, with copy-pasteable examples for each entry point. For setup, see `INSTALL.md`.

## Quickstart

After completing the install steps in `INSTALL.md`:

```bash
npm run dev    # start the server
# in another terminal:
curl http://localhost:8000/
```

## Endpoints

Every endpoint below was extracted from the source by the route scanner (Next.js / FastAPI / Flask / Django / Express).

| Method | Path | Source file |
|--------|------|-------------|
| `GET` | `/` | `app/page.tsx` |
| `GET` | `/about` | `app/about/page.tsx` |
| `GET` | `/folder/:id` | `app/folder/[id]/page.tsx` |
| `GET` | `/lock` | `app/lock/page.tsx` |
| `GET` | `/secret/:id` | `app/secret/[id]/page.tsx` |
| `GET` | `/settings` | `app/settings/page.tsx` |

### curl examples

#### `GET /`

```bash
curl http://localhost:8000/
```

#### `GET /about`

```bash
curl http://localhost:8000/about
```

#### `GET /folder/:id`

```bash
curl http://localhost:8000/folder/1
```

#### `GET /lock`

```bash
curl http://localhost:8000/lock
```

#### `GET /secret/:id`

```bash
curl http://localhost:8000/secret/1
```

## Worked example

1. Boot the server (`npm run dev`).
2. Hit a smoke-test endpoint:

```bash
curl -sS http://localhost:8000/
```

3. If you get a JSON / HTML response, the server is healthy. Inspect `.env` if it errors with an auth/config failure.

## Reference

### Entry points

_No explicit entry points declared in this project's manifests._

### Surface index (auto-extracted)

| Kind | Title | Source file |
|------|-------|-------------|
| route | `/` | `app/page.tsx` |
| route | `/about` | `app/about/page.tsx` |
| route | `/folder/:id` | `app/folder/[id]/page.tsx` |
| route | `/lock` | `app/lock/page.tsx` |
| route | `/secret/:id` | `app/secret/[id]/page.tsx` |
| route | `/settings` | `app/settings/page.tsx` |

## Next steps

- Read [INSTALL.md](./INSTALL.md) if anything in the Quickstart didn't work.
- Inspect `.env.example` for the full list of environment variables this project understands.
- See [README.md](./README.md) for the architecture diagram + feature list.
