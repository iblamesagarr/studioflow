# StudioFlow

StudioFlow is a studio-operations web app for managing client inquiries, bookings, project work, deliverables, and invoices. It is built with Next.js, TypeScript, Prisma, and Tailwind CSS.

## Features

- Client inquiry forms and an operations pipeline
- Studio and client management
- Deliverables and client portal flows
- Invoice and payment workflows
- Optional AI-assisted inquiry triage

## Tech stack

- Next.js 14, React 18, TypeScript
- Prisma ORM
- Tailwind CSS
- Vitest and Testing Library
- Optional integrations: Anthropic, AWS S3, and Razorpay

## Run locally

Requirements: Node.js and npm, plus a database supported by the Prisma schema.

```bash
git clone https://github.com/iblamesagarr/studioflow.git
cd studioflow
npm install
cp .env.example .env
```

Review `.env` and configure a local database before continuing. Keep real API keys and credentials out of Git. Then initialize the database and start the app:

```bash
npm run db:push
npm run db:seed   # optional sample data
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm test
npm run build
```

The repository's project homepage links to the current deployment. External service integrations require credentials configured in your local environment.