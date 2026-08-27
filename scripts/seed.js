#!/usr/bin/env node
/**
 * Standalone seed script for install.sh.
 * Creates the data/store.json with demo data if it doesn't exist.
 * Idempotent — skips if store already exists.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');

const STORE_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(STORE_DIR, 'store.json');

if (fs.existsSync(STORE_PATH)) {
  console.log('Seed: store already exists — skipping.');
  process.exit(0);
}

function uuid() {
  return crypto.randomUUID();
}

const now = new Date().toISOString();
const masterPasswordHash = bcrypt.hashSync('cenius', 10);

const folders = [
  { id: 'f-wrk-001', name: 'Work', createdAt: now, updatedAt: now },
  { id: 'f-per-001', name: 'Personal', createdAt: now, updatedAt: now },
  { id: 'f-fin-001', name: 'Finance', createdAt: now, updatedAt: now },
];

const secrets = [
  { id: 's-001', folderId: 'f-wrk-001', name: 'Company Email', username: 'alex.rivera@meridian.co', password: 'M3r1d14n!2025', url: 'https://mail.meridian.co', notes: 'Primary work inbox. OAuth via Google Workspace.', createdAt: now, updatedAt: now },
  { id: 's-002', folderId: 'f-wrk-001', name: 'Slack Workspace', username: 'alex.rivera', password='***REDACTED-SECRET***', url: 'https://meridian.slack.com', notes: null, createdAt: now, updatedAt: now },
  { id: 's-003', folderId: 'f-wrk-001', name: 'GitHub Enterprise', username: 'arivera-dev', password='***REDACTED-SECRET***', url: 'https://github.meridian.co', notes: 'SSO enforced. Use personal access token for CLI.', createdAt: now, updatedAt: now },
  { id: 's-004', folderId: 'f-wrk-001', name: 'AWS Console', username: 'arivera-admin', password: 'Aw5-C0ns0l3-!MFA', url: 'https://meridian.signin.aws.amazon.com/console', notes: 'Requires MFA via authenticator app. IAM user arivera-admin.', createdAt: now, updatedAt: now },
  { id: 's-005', folderId: 'f-wrk-001', name: 'Jira Cloud', username: 'alex.rivera@meridian.co', password='***REDACTED-SECRET***', url: 'https://meridian.atlassian.net', notes: null, createdAt: now, updatedAt: now },
  { id: 's-006', folderId: 'f-per-001', name: 'Personal Gmail', username: 'alex.rivera.personal@gmail.com', password='***REDACTED-SECRET***', url: 'https://mail.google.com', notes: 'Recovery phone: +1-555-0199', createdAt: now, updatedAt: now },
  { id: 's-007', folderId: 'f-per-001', name: 'Netflix', username: 'alex.rivera.personal@gmail.com', password='***REDACTED-SECRET***', url: 'https://netflix.com', notes: 'Premium plan, shared with family. Profile: Alex', createdAt: now, updatedAt: now },
  { id: 's-008', folderId: 'f-per-001', name: 'Twitter / X', username: '@arivera_dev', password='***REDACTED-SECRET***', url: 'https://x.com', notes: null, createdAt: now, updatedAt: now },
  { id: 's-009', folderId: 'f-per-001', name: 'Local Gym Portal', username: 'alex.rivera', password: 'gym-l0c4l-2025', url: null, notes: 'Membership #GM-88421. Renews annually in March.', createdAt: now, updatedAt: now },
  { id: 's-010', folderId: 'f-fin-001', name: 'Chase Checking', username: 'arivera', password='***REDACTED-SECRET***', url: 'https://chase.com', notes: 'Account ending in 4228. Enable alerts for withdrawals over $500.', createdAt: now, updatedAt: now },
  { id: 's-011', folderId: 'f-fin-001', name: 'Amex Platinum', username: 'arivera-card', password='***REDACTED-SECRET***', url: 'https://americanexpress.com', notes: 'Card ending 1002. Travel insurance active through Dec 2025.', createdAt: now, updatedAt: now },
  { id: 's-012', folderId: 'f-fin-001', name: 'Vanguard IRA', username: 'alexrivera', password='***REDACTED-SECRET***', url: 'https://investor.vanguard.com', notes: 'Roth IRA. Target Retirement 2055 fund.', createdAt: now, updatedAt: now },
  { id: 's-013', folderId: 'f-fin-001', name: 'IRS EFTPS', username: 'arivera-1040', password='***REDACTED-SECRET***', url: 'https://eftps.gov', notes: 'Quarterly estimated tax payments. EIN: redacted.', createdAt: now, updatedAt: now },
];

const tokenBytes = new Uint8Array(32);
crypto.getRandomValues(tokenBytes);
const token = Array.from(tokenBytes, (b) => b.toString(16).padStart(2, '0')).join('');

const store = {
  folders,
  secrets,
  auth: {
    masterPasswordHash,
    token,
  },
};

fs.mkdirSync(STORE_DIR, { recursive: true });
fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
console.log(`Seed: created store with ${folders.length} folders and ${secrets.length} secrets.`);
console.log('Demo master password: cenius');
