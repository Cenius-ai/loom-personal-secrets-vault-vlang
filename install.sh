#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo "==> Installing dependencies..."
npm install --no-audit --no-fund

echo "==> Seeding demo data..."
node scripts/seed.js

echo ""
echo "Setup complete."
echo "Run: npm run dev"
echo "Then open http://localhost:3000"
echo "Demo master password: cenius"
