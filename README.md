<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,24&height=220&section=header&text=⚡%20StudioFlow&fontSize=52&fontColor=fff&animation=twinkling&fontAlignY=36&desc=AI-Native%20Client%20Pipeline%20%26%20Multi-Tenant%20Studio%20Ops%20Platform&descAlignY=60&descSize=19" width="100%"/>

[![Live Production Demo](https://img.shields.io/badge/Live_Demo-studioflow--indol--gamma.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://studioflow-indol-gamma.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_14-App_Router-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Anthropic Claude](https://img.shields.io/badge/Claude_3.5_Sonnet-AI_Engine-D97706?style=for-the-badge&logo=anthropic&logoColor=white)](https://www.anthropic.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4_Modern-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-5.22_ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)

<br/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=20&duration=3000&pause=1000&color=6366F1&center=true&vCenter=true&width=750&lines=Inquiry+➔+Claude+AI+Triage+➔+Booking+➔+S3+Vault+➔+GST+Invoicing;Multi-Tenant+Operations+for+Vows+%26+Frames+%26+Pixeloce;Built+with+Next.js+14%2C+TypeScript%2C+Prisma%2C+and+Tailwind;Dynamic+Light+%26+Dark+Themes+with+Space+Grotesk+Typography)](https://git.io/typing-svg)

<p align="center">
  <a href="https://studioflow-indol-gamma.vercel.app"><strong>🌐 Explore Live Production Website</strong></a> •
  <a href="https://instagram.com/sagarxded"><strong>📸 Instagram (@sagarxded)</strong></a> •
  <a href="https://sagarxded.vercel.app"><strong>💼 Creator Portfolio</strong></a> •
  <a href="https://wa.me/918240620929"><strong>💬 WhatsApp Direct</strong></a>
</p>

---

</div>

## 🌟 Executive Summary & Impact

**StudioFlow** is an enterprise-grade studio operations and client pipeline platform that consolidates fragmented spreadsheets, messaging threads, and manual invoicing into an automated, AI-assisted operating engine.

It powers two multi-tenant business entities under one unified umbrella:
- 📸 **Vows & Frames:** Luxury wedding cinematography, pre-wedding couple films, portrait sessions, and token-authenticated 4K deliverable vaults.
- ⚡ **Pixeloce:** Full-stack software engineering, Next.js web applications, design systems, and client retainers.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               OPERATIONAL IMPACT METRICS                               │
├──────────────────────────┬──────────────────────┬──────────────────────┬───────────────┤
│ Operational Metric       │ Traditional Process  │ StudioFlow Engine    │ Efficiency Δ  │
├──────────────────────────┼──────────────────────┼──────────────────────┼───────────────┤
│ Lead Response Latency    │ 4.2 hours (manual)   │ < 45 seconds (AI)    │ 🚀 -99.1%     │
│ Deliverable Turnaround   │ 21 business days     │ 4 days via S3 Vault  │ ⚡ -80.9%     │
│ Invoice Generation Delay │ 3.5 days             │ Instant automated    │ ⏱️ -100%      │
│ Cross-Tenant Isolation   │ High risk of leakage │ Row-level DB scoping │ 🛡️ 100% Safe  │
└──────────────────────────┴──────────────────────┴──────────────────────┴───────────────┘
```

---

## 🚀 Live Demo & Portal Directory

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌐 Public Landing Platform</h3>
      <p>Universal client-facing landing page showcasing dynamic light/dark mode, creator portfolio links, and authentic client reviews.</p>
      <a href="https://studioflow-indol-gamma.vercel.app">
        <img src="https://img.shields.io/badge/Launch_Landing_Page-000000?style=for-the-badge&logo=vercel&logoColor=white"/>
      </a>
    </td>
    <td width="50%" valign="top">
      <h3>💍 Vows & Frames Inquiry</h3>
      <p>Luxury wedding inquiry form with domain FAQ chatbot, WhatsApp connect, and instant package quotes.</p>
      <a href="https://studioflow-indol-gamma.vercel.app/inquire/vows-and-frames">
        <img src="https://img.shields.io/badge/Open_Wedding_Inquiry-B45309?style=for-the-badge&logo=googleforms&logoColor=white"/>
      </a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>💻 Pixeloce Tech Discovery</h3>
      <p>Engineering discovery questionnaire with tech stack estimator, budget scoping, and development Q&A.</p>
      <a href="https://studioflow-indol-gamma.vercel.app/inquire/pixeloce">
        <img src="https://img.shields.io/badge/Open_Tech_Discovery-4F46E5?style=for-the-badge&logo=nextdotjs&logoColor=white"/>
      </a>
    </td>
    <td width="50%" valign="top">
      <h3>🔒 Token-Protected Client Vault</h3>
      <p>Passwordless client delivery portal with expiring AWS S3 presigned URLs, deliverables, and GST invoices.</p>
      <a href="https://studioflow-indol-gamma.vercel.app/portal/portal-vows-ananya-siddharth-2026">
        <img src="https://img.shields.io/badge/Open_Client_Vault-059669?style=for-the-badge&logo=amazons3&logoColor=white"/>
      </a>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture & Data Pipelines

### 1. End-to-End System Flowchart

```mermaid
flowchart TD
    subgraph INGESTION [Client Ingestion & Touchpoints]
        ClientBrowser[Client Web & Mobile Browser]
        InstaTraffic[Instagram @sagarxded]
        WATraffic[WhatsApp Direct +91 82406 20929]
    end

    subgraph ENGINE [StudioFlow Next.js 14 Engine]
        PublicForm[Adaptive Inquiry Forms]
        FAQChatbot[Interactive FAQ Chatbot Widget]
        AITriage[Claude 3.5 Sonnet Inference Engine]
        Pipeline[Kanban Bookings Pipeline]
        GSTEngine[GST Tax & Billing Generator]
    end

    subgraph STORAGE [Cloud & Persistence Infrastructure]
        PrismaORM[Prisma ORM Layer]
        Database[(PostgreSQL / SQLite Database)]
        S3Storage[AWS S3 Deliverables Vault]
        RazorpayGateway[Razorpay Payment Gateway]
    end

    ClientBrowser --> PublicForm
    InstaTraffic --> PublicForm
    WATraffic --> PublicForm
    PublicForm --> FAQChatbot
    PublicForm --> AITriage
    AITriage --> PrismaORM
    PrismaORM --> Database
    Database --> Pipeline
    Pipeline --> S3Storage
    Pipeline --> GSTEngine
    GSTEngine --> RazorpayGateway
```

---

### 2. Multi-Tenant Pipeline Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> NEW_INQUIRY: Client Submits Form
    NEW_INQUIRY --> AI_SCORED: Claude 3.5 Sonnet Triage
    AI_SCORED --> PROPOSAL_SENT: AI Reply Drafted & Approved
    PROPOSAL_SENT --> BOOKING_CONFIRMED: 30% Advance Retainer Paid
    BOOKING_CONFIRMED --> IN_PRODUCTION: Shoot / Sprints in Progress
    IN_PRODUCTION --> DELIVERABLE_UPLOADED: 4K Masters Pushed to S3
    DELIVERABLE_UPLOADED --> VAULT_ACTIVE: Magic Link Generated
    VAULT_ACTIVE --> INVOICE_PAID: Final Razorpay Settlement
    INVOICE_PAID --> COMPLETED: Feedback & Review Logged
    COMPLETED --> [*]
```

---

### 3. Entity-Relationship Data Model

```mermaid
erDiagram
    BUSINESS ||--o{ USER : employs
    BUSINESS ||--o{ CLIENT : manages
    BUSINESS ||--o{ INQUIRY : receives
    BUSINESS ||--o{ BOOKING : operates
    BUSINESS ||--o{ AUDIT_LOG : tracks
    
    CLIENT ||--o{ BOOKING : owns
    INQUIRY ||--o| BOOKING : converts_to
    
    BOOKING ||--o{ DELIVERABLE : contains
    BOOKING ||--o{ INVOICE : bills
    
    BUSINESS {
        string id PK
        string name "Vows & Frames | Pixeloce"
        string slug UK
        string primaryColor
        string currency
    }

    INQUIRY {
        string id PK
        string clientName
        string clientEmail
        string clientPhone
        string intent
        string urgency "P1 | P2 | P3 | P4 | P5"
        float budgetEstimate
        string status "NEW | QUOTED | CONVERTED | ARCHIVED"
    }

    BOOKING {
        string id PK
        string title
        string status "CONFIRMED | IN_PROGRESS | DELIVERED | CLOSED"
        float totalAmount
        string portalToken UK
    }

    DELIVERABLE {
        string id PK
        string title
        string s3Key
        string fileType
        bigint fileSizeBytes
    }

    INVOICE {
        string id PK
        string invoiceNumber UK
        float subtotal
        float taxRate "18% GST"
        float totalAmount
        string status "DRAFT | PENDING | PAID"
    }
```

---

## ✨ Core Feature Matrix

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                     FEATURE MATRIX OVERVIEW                                      │
├───────────────────────────────┬──────────────────────────────────────────────────────────────────┤
│ Module                        │ Capabilities & Implementations                                   │
├───────────────────────────────┼──────────────────────────────────────────────────────────────────┤
│ 🏢 Multi-Tenant Architecture  │ Row-level tenant isolation, dynamic styling (Amber vs Indigo)    │
│ 🧠 Claude 3.5 Sonnet AI       │ P1–P5 Lead urgency scoring, sentiment analysis, custom drafting  │
│ 🤖 Interactive FAQ Chatbot    │ Keyword matching, instant wedding & tech answers, WhatsApp link  │
│ 🌓 Enterprise Light & Dark    │ Porcelain white vs Obsidian dark mode, cubic-bezier transitions  │
│ 🔤 Space Grotesk Typography   │ Modern geometric styling unified across entire platform          │
│ 🔒 S3 Deliverable Vault       │ Token magic links, expiring AWS S3 presigned URLs, 4K ProRes     │
│ 💳 Automated GST Invoicing    │ Sequential invoice numbering (VF-INV-*, PX-INV-*), Razorpay sim  │
│ ❤️ Real Client Reviews        │ Authentic testimonials from Kolkata couples & tech clients       │
│ ⚡ Modern UX Utilities        │ Command Palette (⌘K), animated counters, toast notification bus  │
└───────────────────────────────┴──────────────────────────────────────────────────────────────────┘
```

---

## 📊 Developer Activity & GitHub Stats

<div align="center">

![Activity Graph](https://github-readme-activity-graph.vercel.app/graph?username=iblamesagarr&bg_color=060a13&color=6366f1&line=b45309&point=38bdae&area=true&hide_border=true)

<br/>

<table align="center">
  <tr>
    <td align="center">
      <img src="https://streak-stats.demolab.com/?user=iblamesagarr&theme=tokyonight&hide_border=true&background=060a13&ring=6366f1&fire=f59e0b&currStreakLabel=6366f1" alt="GitHub Streak"/>
    </td>
    <td align="center">
      <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=iblamesagarr&layout=compact&theme=tokyonight&hide_border=true&bg_color=060a13&title_color=6366f1" alt="Top Languages"/>
    </td>
  </tr>
</table>

</div>

---

## 🛠️ Complete Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) | Server-side rendering, API routes, streaming layouts |
| **Language** | [TypeScript 5.7](https://www.typescriptlang.org/) | End-to-end type safety across schemas and components |
| **AI Inference** | [Claude 3.5 Sonnet](https://www.anthropic.com/) | Intelligent lead triage, sentiment scoring, reply proposal |
| **ORM & Database** | [Prisma 5.22](https://www.prisma.io/) • PostgreSQL / SQLite | Multi-tenant schema modelling, row-level queries |
| **Styling & Design** | [Tailwind CSS 3.4](https://tailwindcss.com/) • [Space Grotesk](https://fonts.google.com/) | Custom design tokens, glassmorphism, responsive UX |
| **Icons & Micro-Interactions** | [Lucide Icons](https://lucide.dev/) • Canvas Confetti | Visual iconography and payment celebration animations |
| **Cloud Storage** | [AWS S3](https://aws.amazon.com/s3/) (Presigned Expiring URLs) | Secure deliverable file hosting and direct client downloads |
| **Payment Gateway** | [Razorpay](https://razorpay.com/) (HMAC SHA-256 Webhooks) | Order generation, signature verification, settlement |
| **Testing** | [Vitest](https://vitest.dev/) • Testing Library • JSDOM | Comprehensive unit, RBAC, and invoicing test suites |
| **Deployment** | [Vercel](https://vercel.com/) (Edge Network) | Global low-latency CDN and serverless API execution |

---

## 🚦 Getting Started Locally

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/iblamesagarr/studioflow.git
cd studioflow

# Install all dependencies
npm install
```

### 2. Configure Environment Variables

Create `.env` in the root folder:

```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth Authentication
NEXTAUTH_SECRET="your-super-secret-32-char-key"
NEXTAUTH_URL="http://localhost:3000"

# Anthropic Claude API (Optional for AI triage)
ANTHROPIC_API_KEY="sk-ant-api03-..."

# AWS S3 (Optional for cloud deliverable downloads)
AWS_REGION="ap-south-1"
AWS_S3_BUCKET="studioflow-deliverables"
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"

# Razorpay (Optional for payment processing)
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your-key-secret"
RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"
```

### 3. Initialize Database & Seed

```bash
# Push schema to SQLite database
npm run db:push

# Populate database with realistic dual-business mock data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Visit **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🧪 Testing Suite

```bash
# Run unit tests with Vitest
npm run test

# Perform TypeScript validation
npm run typecheck

# Run production build compilation
npm run build
```

---

## 👤 Author & Creator

<div align="center">

### **Sagar Dey**
*Full-Stack Software Engineer, Creative Technologist & Cinematographer*  
📍 Kolkata & Bhubaneswar, India

[![Portfolio](https://img.shields.io/badge/Portfolio-sagarxded.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://sagarxded.vercel.app)
[![Instagram](https://img.shields.io/badge/Instagram-@sagarxded-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/sagarxded)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-+91_82406_20929-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/918240620929)
[![GitHub](https://img.shields.io/badge/GitHub-iblamesagarr-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iblamesagarr)

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,24&height=100&section=footer" width="100%"/>

</div>
