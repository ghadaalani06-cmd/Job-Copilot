# Job Copilot

An AI-powered career workspace for discovering roles, tailoring applications, tracking progress, and preparing for interviews.

## Stack
- Next.js App Router + React + TypeScript
- Responsive dashboard UI
- Planned integrations: Supabase (auth and data), Vercel AI Gateway (AI features)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current status
The first commit includes the responsive dashboard foundation and interactive UI previews. Job listings and career metrics are sample data; AI chat, authentication, persistent storage, job-source integrations, and application submission are not connected yet.

Copy `.env.example` to `.env.local` when configuring integrations. Never commit secrets.

## Product principles
- User approval before any job application is submitted.
- Never invent qualifications or experience in generated application materials.
- Show the source and freshness of job listings.
- Keep user career data private and protected by row-level access controls.
