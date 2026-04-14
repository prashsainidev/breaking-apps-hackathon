# Breaking Apps Hackathon

This repo contains a Passmark + Playwright starter for the Breaking Apps Hackathon by Bug0.

## What's in this repo

- `playwright.config.ts` loads `.env` and configures Passmark
- `tests/example.spec.ts` contains a starter Passmark test
- `.env.example` shows the expected environment variable format

## Setup

```bash
npm install
```

Create a `.env` file:

```env
OPENROUTER_API_KEY=sk-or-your-key-here
```

## Run the test

```bash
npm run test:chromium
```

Open the HTML report:

```bash
npm run report
```

## Planned Submission Structure

This starter uses the demo store only as a reference flow. For the final hackathon submission, replace the example test with a small test suite for a real app that does not block automation.

Suggested final structure:

- one happy-path flow
- one edge-case or validation flow
- one strong assertion-driven regression flow

## Current Blocker

The hackathon instructions currently point to an OpenRouter-based setup. If your test still asks for Google or Anthropic keys even after following those instructions, the issue is likely package or setup-version mismatch rather than a basic Playwright problem.

## Notes

- `.env` is ignored and should never be committed
- use `main` for the official hackathon submission
- use separate branches for temporary experiments if needed
