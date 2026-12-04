# Mubhuku AI — Your AI Accounting Clerk

Built for Econet / Cassava CAIMEX Hackathon 2026.

Photo or voice → double-entry books. No typing. No accounting knowledge needed. $1/month via EcoCash.

## Run locally
npm install
cp .env.example .env
npm run dev

Paste your CAIMEX key into .env as VITE_CAIMEX_API_KEY. Mock mode works without it.

## Mock mode
If no VITE_CAIMEX_API_KEY is set, the app runs fully in mock mode with the demo data. The demo never fails.

## Stack
React + Vite + Tailwind + CAIMEX (OpenAI-compatible) + Web Speech API + LocalStorage.