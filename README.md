# Season — Recruiting CRM

A full-stack recruiting season tracker built to solve a real problem: managing 10+ concurrent application pipelines without losing track of deadlines, follow-ups, or which version of your resume you sent where.

Most candidates track applications in spreadsheets. This replaces that with a proper CRM — and adds two AI features that a spreadsheet can't do.

---

## What makes this non-trivial

### AI Email Parser
Paste a raw recruiter email. The app sends it to **Groq (Llama 3.1)** with a structured extraction prompt, parses the JSON response, validates it with Zod, and saves the event directly to the right company's timeline. No manual data entry.

### Resume → Job Match Scoring
Paste or upload your resume as text. The app generates a **768-dimensional vector embedding** using Ollama's `nomic-embed-text` model, stores it, then runs a **cosine similarity query** against every job description in your pipeline using **pgvector** in PostgreSQL. Companies are ranked 0–100% by semantic alignment — not keyword matching.

---

## Tech stack

### Monorepo
```
Turborepo — apps/web, apps/api, packages/types all in one repo
packages/types — shared Zod schemas, TypeScript types (single source of truth)
```

### Frontend (`apps/web`)
```
Next.js 16 (App Router)
React Query — data fetching, caching, optimistic updates
shadcn/ui + Tailwind v4
@dnd-kit — drag-and-drop Kanban board
date-fns — deadline formatting
```

### Backend (`apps/api`)
```
Express + TypeScript
Prisma ORM
PostgreSQL + pgvector extension
Groq SDK (Llama 3.1 8B) — email parsing
Ollama (nomic-embed-text) — local vector embeddings
Zod — request validation
```

---

## Architecture

```
┌─────────────────────────────────┐
│   Next.js (apps/web)            │
│   React Query → api-client.ts   │
└────────────┬────────────────────┘
             │ HTTP (localhost:8080)
             │ typed via @interview/types
┌────────────▼────────────────────┐
│   Express (apps/api)            │
│   Route → Controller → Service  │
└────────┬──────────┬─────────────┘
         │          │
    ┌────▼────┐  ┌──▼──────────────┐
    │ Prisma  │  │ Groq API        │
    │   +     │  │ (email parsing) │
    │pgvector │  └─────────────────┘
    └────┬────┘
         │         ┌───────────────┐
         │         │ Ollama        │
         └────────►│ (embeddings)  │
                   └───────────────┘
```

### Key design decisions

- **Route → Controller → Service layering** — routes handle HTTP, controllers shape request/response, services contain pure business logic. Services are independently testable.
- **Shared `packages/types`** — both apps import from the same Zod schemas. Frontend and backend can never drift out of sync on request/response shapes.
- **Zod-validated env vars** — the API crashes at startup with a clear error if any environment variable is missing, not silently at runtime.
- **Optimistic UI on Kanban** — stage updates apply instantly in the UI, then persist to the DB. On failure, the UI rolls back.
- **pgvector cosine similarity** — resume matching runs as a single SQL query directly in Postgres using the `<=>` operator, no external vector DB needed.

---

## Features

- **Dashboard** — "What needs you today": overdue deadlines, events due this week, follow-ups awaiting response
- **Pipeline** — Kanban board with drag-and-drop between stages (Applied → OA → Phone Screen → Technical → Final Round → Offer)
- **Companies** — Add companies with job descriptions (auto-embedded for resume matching), track stage, priority, location
- **Company timeline** — Chronological event log per company with status indicators, mark-complete, and prep notes
- **AI Email Parser** — Paste recruiter email → Groq extracts company, event type, deadline, recruiter, platform → one click to save
- **Resume Match** — Upload `.txt` resume → Ollama embeds it → pgvector ranks all companies by semantic similarity

---

## Local setup

### Prerequisites

- Node.js v20+
- PostgreSQL 15+ with pgvector extension
- Ollama running locally with `nomic-embed-text` pulled
- Groq API key 

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/Interview.git
cd Interview
npm install
```

### 2. Set up PostgreSQL with pgvector

```bash

brew install postgresql@15 pgvector
brew services start postgresql@15

psql -U $(whoami) -d postgres -c "CREATE DATABASE interview;"
psql -U $(whoami) -d interview -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

### 3. Set up Ollama

```bash
brew install ollama
ollama serve &
ollama pull nomic-embed-text
```

### 4. Environment variables

```bash
# apps/api/.env
DATABASE_URL="postgresql://YOUR_MAC_USERNAME@localhost:5432/interview"
GROQ_API_KEY="gsk_..."
PORT=8080
```

```bash
# apps/web/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

### 5. Run database migrations

```bash
cd apps/api
npx prisma migrate dev
npx prisma generate
cd ../..
```

### 6. Start both apps

```bash
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:8080
- Prisma Studio: `cd apps/api && npx prisma studio`

---

---

## API endpoints

```
GET    /api/companies                    List all companies
POST   /api/companies                    Create company (auto-embeds JD)
GET    /api/companies/:id                Get company with events + contacts
PATCH  /api/companies/:id                Update company / move stage
DELETE /api/companies/:id                Delete company

GET    /api/companies/dashboard          Overdue, upcoming, awaiting response

GET    /api/events/company/:companyId    Events for a company
POST   /api/events                       Create event
PATCH  /api/events/:id                   Update event
PATCH  /api/events/:id/complete          Mark event complete
DELETE /api/events/:id                   Delete event

GET    /api/contacts/company/:companyId  Contacts for a company
POST   /api/contacts                     Add contact
PATCH  /api/contacts/:id                 Update contact

POST   /api/parse-email                  Parse recruiter email with Groq
POST   /api/resume-match/embed           Embed + store resume
GET    /api/resume-match/match/:id       Score resume against all companies
```