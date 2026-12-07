# SevaManjari Labs - MP Board Multi-Tenant School Website Platform

> **A Production-Grade, Scalable, Reusable School Website Product Designed for Schools Affiliated with the Madhya Pradesh Board of Secondary Education (MPBSE).**  
> Developed by **SevaManjari Labs Private Limited**

---

## 🏛️ Platform Architecture Overview

The platform is engineered as a multi-tenant school CMS and statutory compliance engine. It enables SevaManjari Labs to onboard multiple educational institutions onto a single unified codebase, where each school enjoys:
- Independent subdomain or custom domain (`school.dewas.mpboard.school`)
- Independent theme colors, logo, and crest
- Independent faculty directory and admission inquiries
- Dedicated MP Board 14-Section Mandatory Public Disclosure module
- Independent role-based administrative accounts (`/admin`)

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend Framework** | **Next.js 14** (App Router) | Full-stack SSR, ISR, and API route architecture |
| **Language** | **TypeScript** | Strict typing for models, API payloads, and UI props |
| **Styling** | **Tailwind CSS** | Modern educational design system with customizable palettes |
| **Icons** | **Lucide React** | Consistent, lightweight vector iconography |
| **Database & ORM** | **PostgreSQL / SQLite via Prisma** | Zero-config SQLite for local dev; full PostgreSQL for production |
| **Authentication** | **Session / JWT with HTTP-only Cookies** | Password hashing via `bcryptjs`, RBAC authorization |
| **Validation** | **Zod** | Client-side and server-side schema verification |
| **Deployment** | **Ubuntu 22.04/24.04 LTS, Nginx, PM2** | Production reverse proxy, SSL termination, and rate limiting |

---

## 📋 MP Board Mandatory Public Disclosure Module (14 Sections)

Complies with the official disclosure guidelines issued by the **Madhya Pradesh Board of Secondary Education (MPBSE), Bhopal**:

1. **General Information:** School Name, MPBSE Affiliation No., School Code, U-DISE+ Code, Address, Principal particulars.
2. **Documents & Information:** Affiliation Certificate, Society/Trust Deed, State NOC, Building Safety Certificate (PWD), Fire Safety NOC, and Safe Drinking Water & Sanitation Certificate (PHED).
3. **Fee Structure:** Itemized fee particulars (tuition, development, science practical caution deposits).
4. **Academic Results:** 3-year performance review for Class 10th and Class 12th Board examinations.
5. **Staff (Teaching & Non-Teaching):** Principal, PGTs, TGTs, PTI, Librarian, Teacher-Student ratio (1:28).
6. **Staff Qualifications & Pay Scale Declarations.**
7. **Quarterly Staff Changes Tracker:** Tracks recruitment and transfers during the previous 3 months.
8. **Enrolment & Student Demographics:** Class-wise student strength and stream capacity.
9. **Infrastructure Details:** Total campus area (4.0 Acres), built-up area, playground, 36 classrooms, 6 labs.
10. **Library Specifications:** Book counts (8,500+ volumes), reading room capacity, and subscribed periodicals.
11. **Atal Tinkering Lab (ATL) & STEM Upgrades.**
12. **Recognition Application & Verification Records.**
13. **MP Education Portal Directives:** Direct integrations to MP Shiksha Portal, Vimarsh, and Samagra ID.
14. **Departmental Circulars & Statutory Compliance.**

---

## 🚀 Quick Start Guide (Local Development)

### 1. Prerequisites
- **Node.js** v18+ (Tested on Node v20/v26)
- **npm** or **pnpm**

### 2. Installation & Setup
```bash
# Navigate to the project directory
cd demo-school-website

# Dependencies are already installed via package.json
# Generate the Prisma Client
npm run prisma:generate

# Synchronize database schema (creates local dev.db)
npm run prisma:push

# Seed realistic MP Board Demo School data
npm run prisma:seed
```

### 3. Launch Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** to view the live public school portal.

---

## 🔐 Demo Credentials

| Role | Email | Password | Permissions |
|---|---|---|---|
| **School Administrator** | `admin@excellencedewas.mp.gov.in` | `Admin@MPBoard#2026` | Full Control (Admissions, Notices, Disclosures, Settings) |
| **Content Editor** | `editor@excellencedewas.mp.gov.in` | `Admin@MPBoard#2026` | Manage Pages, Notices, and Media |
| **Compliance Officer** | `compliance@excellencedewas.mp.gov.in` | `Admin@MPBoard#2026` | Manage 14 MP Board Mandatory Disclosures |

- **Admin Login Portal:** `http://localhost:3000/admin/login`
- **Admin Dashboard:** `http://localhost:3000/admin`

---

## 🌐 Public Website Routes

- `/` — Homepage (Hero banner, Principal's message, Highlights, Notice ticker, Facility preview)
- `/about` — About Us, Vision, Mission, and Institutional History
- `/principal-desk` — Principal Profile, Qualifications, and Official Message
- `/academics` — Class 9th to 12th Streams, MPBSE Curriculum, and Subject lists
- `/admissions` — Admission Procedure, Guidelines, and **Interactive Admission Enquiry Form**
- `/infrastructure` — Atal Tinkering Lab, Science Labs, Library, Computer Center, Sports Grounds
- `/faculty` — Teaching & Non-teaching Staff directory with designations and subjects
- `/achievements` — State Merit rankers and Board exam toppers
- `/gallery` — Campus Photo Albums & Event Moments
- `/notices` — Official circulars and PDF downloads
- `/calendar` — Academic session 2026-27 schedules, holidays, and board exam dates
- `/results` — Three-year MP Board performance analytics and pass percentages
- `/mandatory-disclosure` — Dedicated 14-section MP Board statutory compliance portal
- `/contact` — Contact details, office hours, inquiry form, and Google Maps embed

---

## 📦 Production Deployment (Ubuntu VPS + Nginx + PM2)

### 1. Server Preparation
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nodejs npm nginx git certbot python3-certbot-nginx
sudo npm install -g pm2
```

### 2. Configure PostgreSQL (Production)
```bash
sudo apt install -y postgresql postgresql-contrib
sudo -u postgres psql
CREATE DATABASE mp_schools_db;
CREATE USER school_admin WITH ENCRYPTED PASSWORD 'YourStrongPassword123';
GRANT ALL PRIVILEGES ON DATABASE mp_schools_db TO school_admin;
\q
```

Update `.env` in production:
```env
DATABASE_URL="postgresql://school_admin:YourStrongPassword123@localhost:5432/mp_schools_db?schema=public"
NODE_ENV="production"
```

### 3. Build & Run Application
```bash
# Build production bundle
npm run build

# Start with PM2 Process Manager
pm2 start npm --name "school-platform" -- start
pm2 save
pm2 startup
```

### 4. Deploy Nginx Configuration
```bash
sudo cp nginx-school.conf /etc/nginx/sites-available/school.conf
sudo ln -s /etc/nginx/sites-available/school.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Obtain Free Let's Encrypt SSL
sudo certbot --nginx -d excellencedewas.mpboard.school
```

---

## 🛡️ License & Commercial Ownership
© 2026 **SevaManjari Labs Private Limited**. All Rights Reserved. Proprietary software platform designed for multi-school enterprise deployments.

