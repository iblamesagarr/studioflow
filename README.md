<div align="center">

# ⚡ StudioFlow

### AI-Native Client Pipeline & Studio Operations Platform

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel_Production-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://studioflow-indol-gamma.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_14-App_Router-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-5.22-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Claude 3.5 Sonnet](https://img.shields.io/badge/Anthropic_Claude-3.5_Sonnet-D97706?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.anthropic.com/)

<p align="center">
  <strong>Unifying Inquiry ➔ AI Lead Triage ➔ Booking Pipeline ➔ S3 Deliverables Vault ➔ GST Invoicing ➔ Client Portal</strong><br/>
  Multi-tenant operational engine built for <em>Vows & Frames</em> (Luxury Wedding & Cinema) and <em>Pixeloce</em> (Design & Web Engineering).
</p>

[🌐 Live Production Website](https://studioflow-indol-gamma.vercel.app) • [📸 Instagram (@sagarxded)](https://instagram.com/sagarxded) • [💼 Creator Portfolio](https://sagarxded.vercel.app) • [💬 WhatsApp Direct](https://wa.me/918240620929)

---

</div>

## 🌟 Overview

**StudioFlow** replaces fragmented spreadsheets, WhatsApp messages, and manual invoicing with a unified, enterprise-grade operations platform. It manages two multi-tenant creative businesses from a single codebase:

- **📸 Vows & Frames:** Wedding cinematography, pre-wedding sessions, traditional celebrations, and 4K deliverable vaults.
- **⚡ Pixeloce:** Full-stack web engineering, Next.js applications, design system tokens, and client retainers.

Built to demonstrate production-grade full-stack software engineering, distributed systems isolation, and AI-native workflow orchestration.

---

## 🚀 Live Demo & Portals

| Portal | Description | Live Link |
| :--- | :--- | :--- |
| **Landing Page** | Platform overview, creator portfolio links, and real client reviews | [studioflow-indol-gamma.vercel.app](https://studioflow-indol-gamma.vercel.app) |
| **Vows & Frames Inquiry** | Public client discovery form with wedding FAQ chatbot & WhatsApp | [/inquire/vows-and-frames](https://studioflow-indol-gamma.vercel.app/inquire/vows-and-frames) |
| **Pixeloce Discovery** | Tech project discovery form with development FAQ chatbot | [/inquire/pixeloce](https://studioflow-indol-gamma.vercel.app/inquire/pixeloce) |
| **Client Delivery Vault** | Token-protected client portal with expiring S3 downloads & invoices | [/portal/portal-vows-ananya-siddharth-2026](https://studioflow-indol-gamma.vercel.app/portal/portal-vows-ananya-siddharth-2026) |
| **Staff Dashboard** | Unified command center with Kanban pipeline, CRM, and AI triage | [/login](https://studioflow-indol-gamma.vercel.app/login) |

---

## ✨ Key Features

### 1. 🏢 Multi-Tenant Studio Isolation
- Dynamic tenant switching between **Vows & Frames** and **Pixeloce**.
- Strict database row-level scoping (`businessId`) preventing cross-tenant data leakage.
- Independent public inquiry endpoints and distinct tenant visual branding (Warm Amber vs. Electric Indigo).

### 2. 🧠 Claude 3.5 Sonnet AI Engine
- **Automated Lead Triage:** Inquiries are scored (P1–P5 urgency), classified by intent, and analyzed for estimated budget and key event dates.
- **Human-in-the-Loop Email Drafter:** Generates personalized response proposals matching the studio's tone.
- **Complete Audit Trail:** Every AI inference is logged with latency, token counts, and input/output payloads.

### 3. 🤖 Interactive Client FAQ Chatbot
- Embedded on all public inquiry forms, client portals, and the landing page.
- Domain-specific knowledge base for wedding photography packages, turnaround timelines, gear, and software services.
- Natural language keyword matching, 1-click prompt chips, and fallback to direct WhatsApp assistance.

### 4. 🌓 Enterprise Light & Dark Mode Engine
- Instant, zero-flicker theme switching with state persistence in `localStorage`.
- **Obsidian Dark Mode:** Deep `#060a13` background, glowing accents, and glassmorphism.
- **Porcelain Light Mode:** Clean `#f8fafc` background, `#0f172a` high-contrast typography, and crisp slate borders.
- Animated Sun/Moon toggle with smooth 500ms cubic-bezier transition curves.

### 5. 🔤 Space Grotesk Typography
- Modern geometric typeface applied across all components, headings, inputs, and badges.

### 6. 🔒 Deliverables & Master Vault
- Token-authenticated magic links for clients with zero-password barrier.
- Expiring AWS S3 presigned URLs for secure downloading of 4K video files, photo albums, and Figma design tokens.

### 7. 💳 GST Invoicing & Payment Simulator
- Sequential invoice numbering (e.g., `VF-INV-2026-0001`, `PX-INV-2026-0001`).
- Itemized billing with automated GST (18%) calculations.
- Integrated Razorpay webhook listener with HMAC SHA-256 signature verification and simulated gateway modal.

### 8. 💬 Direct Creator Channels
- Integrated Instagram (**[@sagarxded](https://instagram.com/sagarxded)**), live Portfolio (**[sagarxded.vercel.app](https://sagarxded.vercel.app)**), and WhatsApp (**[+91 82406 20929](https://wa.me/918240620929)**).

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Public_Traffic [Client Ingestion]
        WebClient[Web Browser / Mobile]
        Insta[Instagram @sagarxded]
        WA[WhatsApp Direct]
    end

    subgraph StudioFlow_Platform [StudioFlow Next.js 14 Engine]
        Landing[Landing & Inquiry Form]
        Chatbot[FAQ Chatbot Widget]
        Auth[NextAuth.js Session]
        API[App Router API Endpoints]
        TriageEngine[Claude 3.5 Sonnet AI Engine]
    end

    subgraph Operations_Vault [Data & Storage Layer]
        Prisma[Prisma ORM]
        DB[(PostgreSQL / SQLite)]
        S3[AWS S3 Deliverables Vault]
        Razorpay[Razorpay Payment Gateway]
    end

    WebClient --> Landing
    Insta --> Landing
    WA --> Landing
    Landing --> API
    Chatbot --> API
    API --> TriageEngine
    API --> Prisma
    Prisma --> DB
    API --> S3
    API --> Razorpay
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | [Next.js 14](https://nextjs.org/) (App Router), [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| **Styling & UI** | [Tailwind CSS](https://tailwindcss.com/), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Lucide Icons](https://lucide.dev/), Canvas Confetti |
| **State & Theme** | React Context, Custom `ThemeProvider`, `ToastProvider`, `CommandPalette` (⌘K) |
| **Backend & API** | Next.js Server Components, API Route Handlers, [Zod](https://zod.dev/) validation |
| **AI Engine** | [Anthropic Claude 3.5 Sonnet](https://www.anthropic.com/) (`@anthropic-ai/sdk`) |
| **Database & ORM** | [Prisma ORM](https://www.prisma.io/), SQLite (Development) / PostgreSQL (Production) |
| **Storage & Cloud** | [AWS S3](https://aws.amazon.com/s3/) (Presigned expiring URLs), [Vercel](https://vercel.com/) |
| **Payments** | [Razorpay](https://razorpay.com/) Orders & Webhooks (HMAC SHA-256 Verified) |
| **Testing** | [Vitest](https://vitest.dev/), React Testing Library, JSDOM |

---

## 📁 Repository Structure

```
studioflow/
├── prisma/
│   ├── schema.prisma          # Database schema (Business, User, Inquiry, Booking, Invoice, etc.)
│   ├── seed.ts                # Realistic seed data for Vows & Frames and Pixeloce
│   └── migrations/            # Database schema migrations
├── src/
│   ├── app/
│   │   ├── api/               # Serverless API routes (Inquiries, Bookings, Invoices, Webhooks)
│   │   ├── dashboard/         # Staff dashboard (Overview, Inquiries, Bookings, Invoices, Clients)
│   │   ├── inquire/[slug]/    # Public discovery forms with Chatbot & WhatsApp CTAs
│   │   ├── portal/[token]/    # Secure token-protected client delivery vault
│   │   ├── login/             # Staff authentication
│   │   ├── layout.tsx         # Root layout with Space Grotesk and ThemeProvider
│   │   ├── globals.css        # Enterprise light & dark mode design tokens and animations
│   │   └── page.tsx           # High-impact landing page
│   ├── components/
│   │   ├── layout/            # Header, Sidebar, Tenant Switcher
│   │   ├── theme/             # ThemeProvider, ThemeToggle (Sun/Moon animated button)
│   │   ├── ui/                # CommandPalette (⌘K), Toast, AnimatedCounter, Skeleton
│   │   ├── widgets/           # ChatbotWidget, WhatsAppButton, SocialBar, ClientReviews
│   │   └── modals/            # PaymentSimModal, DeliverableUploadModal
│   └── lib/                   # Prisma client, Auth options, Claude AI helper, Utils
├── vercel.json                # Vercel cloud deployment configuration
├── tailwind.config.ts         # Design tokens, color palettes, keyframes
├── package.json               # Dependencies and build scripts
└── README.md                  # Project documentation
```

---

## 🚦 Getting Started Locally

### 1. Prerequisites
- **Node.js:** `v18+` or `v20+`
- **npm** or **pnpm**

### 2. Clone and Install

```bash
# Clone the repository
git clone https://github.com/your-username/studioflow.git
cd studioflow

# Install dependencies
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="your-super-secret-key-32-chars-long"
NEXTAUTH_URL="http://localhost:3000"

# Anthropic Claude API (Optional for AI lead triage)
ANTHROPIC_API_KEY="sk-ant-api03-..."

# AWS S3 (Optional for cloud deliverable uploads)
AWS_REGION="ap-south-1"
AWS_S3_BUCKET="studioflow-deliverables"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"

# Razorpay (Optional for payment processing)
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your-key-secret"
RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"
```

### 4. Database Setup & Seed

```bash
# Generate Prisma Client & push schema
npm run db:push

# Seed with realistic mock data for both businesses
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🔑 Demo Staff Accounts

| Business | Email | Password | Role |
| :--- | :--- | :--- | :--- |
| **Vows & Frames** | `sagar@vowsandframes.in` | `password123` | Admin / Owner |
| **Pixeloce** | `sagar@pixeloce.com` | `password123` | Admin / Lead Engineer |

---

## 🧪 Testing

```bash
# Run unit and integration tests with Vitest
npm run test

# Type checking
npm run typecheck

# Production build verification
npm run build
```

---

## 👤 Author

**Sagar Dey**  
*Full-Stack Engineer, Creative Technologist & Cinematographer*  
Kolkata, West Bengal, India

- **🌐 Portfolio:** [sagarxded.vercel.app](https://sagarxded.vercel.app)
- **📸 Instagram:** [@sagarxded](https://instagram.com/sagarxded)
- **💬 WhatsApp:** [+91 82406 20929](https://wa.me/918240620929)
- **🐙 GitHub:** [github.com/iblamesagarr](https://github.com/iblamesagarr)

---

<div align="center">
  <p>Built with ❤️ by Sagar Dey • Licensed under the MIT License</p>
</div>
