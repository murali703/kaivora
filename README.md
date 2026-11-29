# KAIVORA — Home Services Marketplace

> **Every Service. One Connection.**
>
> On-demand home services marketplace for Coimbatore, Tamil Nadu, India.

---

## 🏗️ Project Architecture

```
kaivora/                        # Monorepo root (Turborepo + pnpm)
├── apps/
│   └── web/                    # Next.js 16 Web App (Phase 1)
│       ├── app/
│       │   ├── (customer)/     # Customer-facing pages (route group)
│       │   ├── (worker)/       # Worker portal pages (route group)
│       │   ├── admin/          # Admin dashboard pages
│       │   ├── login/          # Customer login
│       │   ├── verify-otp/     # OTP verification
│       │   ├── onboarding/     # First-time setup
│       │   └── worker/         # Worker public pages (login, register)
│       ├── components/
│       │   ├── ui/             # Shared UI components
│       │   ├── layout/         # Navbar, Footer, AdminSidebar
│       │   ├── booking/        # BookingCard
│       │   └── worker/         # WorkerCard
│       └── lib/
│           ├── mock-data.ts    # Coimbatore-based realistic mock data
│           └── utils.ts        # Formatters, helpers
└── packages/
    └── shared-types/           # Shared TypeScript types
```

---

## 🎨 Brand Design System

| Token | Value | Usage |
|---|---|---|
| Primary | `#173B35` | Deep Forest Green — headers, buttons, sidebar |
| Accent | `#E9A34A` | Warm Orange — CTAs, highlights, badges |
| Background | `#F4F5F2` | Light Grey — page background |
| Success | `#2E7D52` | Green — completed status |
| Error | `#D94040` | Red — cancelled, errors |

**Font:** Inter (Google Fonts)

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 20
- pnpm ≥ 9

### Install & Run

```bash
# Install dependencies
pnpm install

# Start the web app dev server
cd apps/web
pnpm dev
```

The app will be available at **http://localhost:3000**

---

## 📱 Route Map

### Public Routes
| Route | Description |
|---|---|
| `/` | Landing / Marketing page |
| `/login` | Customer login (OTP) |
| `/verify-otp` | OTP verification |
| `/onboarding` | First-time profile setup |

### Customer Routes (`/home`, `/services`, etc.)
| Route | Description |
|---|---|
| `/home` | Customer dashboard |
| `/services` | Service catalog |
| `/services/[slug]` | Category detail (e.g. `/services/electrician`) |
| `/workers/[id]` | Worker profile |
| `/bookings` | Booking history |
| `/bookings/[id]` | Booking detail |
| `/bookings/[id]/track` | Live GPS tracking |
| `/bookings/[id]/payment` | Payment checkout |
| `/bookings/[id]/invoice` | Digital GST invoice |
| `/bookings/[id]/review` | Rate & review |
| `/book/instant` | Instant booking flow (Step 1) |
| `/book/scheduled` | Scheduled booking (Step 2) |
| `/book/describe` | Problem description (Step 2/5) |
| `/book/estimate` | Price estimate (Step 3/5) |
| `/book/confirm` | Booking confirmation (Step 4/5) |
| `/profile` | Customer profile |
| `/profile/addresses` | Saved addresses |
| `/notifications` | Notification center |
| `/search` | Search services |
| `/support` | Help & support |
| `/support/complaints` | Complaints |

### Worker Portal Routes
| Route | Description |
|---|---|
| `/worker/login` | Worker login |
| `/worker/register` | Worker registration (6-step) |
| `/worker/dashboard` | Worker dashboard |
| `/worker/bookings` | Incoming & active bookings |
| `/worker/bookings/[id]` | Booking detail with OTP verification |
| `/worker/earnings` | Earnings & payouts |
| `/worker/profile` | Worker profile management |
| `/worker/reviews` | Reviews & ratings |
| `/worker/verification-status` | KYC status tracker |

### Admin Dashboard Routes
| Route | Description |
|---|---|
| `/admin/login` | Admin authentication |
| `/admin` | Dashboard overview + KPIs |
| `/admin/customers` | Customer CRM |
| `/admin/workers` | Worker management |
| `/admin/verifications` | KYC document review |
| `/admin/bookings` | Live booking operations |
| `/admin/payments` | Financial ledger |
| `/admin/services` | Service catalog management |
| `/admin/settings` | Platform configuration |

---

## 🗺️ Domain Context

**Launch city:** Coimbatore, Tamil Nadu, India  
**Key localities:** RS Puram · Saibaba Colony · Peelamedu · Gandhipuram · Race Course · Avinashi Road

**Service Categories:**
1. ⚡ Electrician
2. 🔧 Plumber
3. ❄️ AC Technician
4. 🪚 Carpenter
5. 🎨 Painter
6. 📺 Appliance Repair
7. ✨ Cleaning
8. 💧 RO Technician

---

## 📊 Phase Roadmap

| Phase | Status | Description |
|---|---|---|
| **Phase 1** | ✅ Done | Frontend web screens with mock data (Next.js) |
| **Phase 2** | 🔜 Planned | FastAPI backend + PostgreSQL + Redis |
| **Phase 3** | 🔜 Planned | React Native mobile apps (Customer + Worker) |
| **Phase 4** | 🔜 Planned | Real-time tracking, Razorpay, SMS OTP |

---

## 💡 Tech Stack

| Layer | Technology |
|---|---|
| **Web Framework** | Next.js 16 (App Router, Turbopack) |
| **Styling** | Tailwind CSS v4 |
| **Language** | TypeScript 5.7 |
| **Icons** | Lucide React |
| **Monorepo** | Turborepo + pnpm workspaces |
| **Backend (Planned)** | FastAPI (Python) |
| **Database (Planned)** | PostgreSQL + Redis |
| **Payments (Planned)** | Razorpay |
| **OTP (Planned)** | MSG91 / Fast2SMS |
| **Maps (Planned)** | Google Maps API |

---

*Built for Coimbatore. Scaling for India.* 🇮🇳
