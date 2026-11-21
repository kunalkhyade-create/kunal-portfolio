# Kunal Khyade — Professional 3D Developer Portfolio

[![Node.js](https://img.shields.io/badge/Node.js-v24+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js&logoColor=white)](https://threejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A production-grade personal brand platform and full-stack personal portfolio website designed for **Kunal Khyade** (Computer Engineering Student at Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune, Maharashtra).

This platform combines recruiter-optimized presentation, subtle interactive 3D WebGL graphics, full database-driven dynamic content management, dual authentication (Google OAuth 2.0 & Firebase Phone OTP), and an enterprise-grade administrative CMS.

---

## 1. Technical Documentation Suite

Before implementation, a complete engineering specification was established inside the `docs/` folder:

- 📘 [requirement.md](docs/requirement.md) — System Requirements Specification (SRS), 12 functional requirements, performance/security NFRs, and acceptance criteria matrix.
- 🎨 [design.md](docs/design.md) — UI/UX design tokens (`#08090D`, `#11131B`, `#171A24`, `#8B5CF6`, `#38BDF8`), typography, component wireframes, Framer Motion transitions, and Three.js performance guidelines.
- 🧠 [brain.md](docs/brain.md) — Full application logic, token verification pipelines, session handling, Cloudinary streaming, and 6 Mermaid workflow diagrams.
- 📊 [prd.md](docs/prd.md) — Product vision, personas (Recruiter Rita, Tech Lead Tom, Admin Kunal), MoSCoW prioritization, and conversion metrics.
- 🏛️ [architecture.md](docs/architecture.md) — Decoupled MERN monorepo technical blueprint, all 11 Mongoose schemas, 35+ REST endpoints, and security model.

---

## 2. Core Capabilities & Architecture

### Public Portfolio Experience
- **Hero Section:** High-impact introduction, verified availability badge (*"Available for Internships & Full-Stack Developer Roles"*), primary CTAs (*"View My Projects"*, *"Download Resume"*), and an interactive Three.js / React Three Fiber developer node mesh with automatic 2D fallback for low-GPU or reduced-motion environments.
- **About Section:** Narrative of Kunal's Computer Engineering foundation at Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune, systems thinking (C++, Python), and transition to modern MERN engineering.
- **Categorized Skills:** Organized under *Programming Languages, Frontend Development, Backend Development, Database, and Tools & Platforms*. **Strictly adheres to the zero fabrication rule — no misleading percentage bars**.
- **Verified Projects:** Showcase of practical applications with architecture tags, verified status (*Completed*, *In Progress*, *Planned*), and GitHub links:
  1. **CITYPULSE AI** (Smart city exploration, Leaflet route recommendations, React, TypeScript, Node.js).
  2. **Personal Finance Advisor Bot** (Python, Flask, SQLAlchemy, AI rules engine; [GitHub Repo](https://github.com/kunalkhyade-create/-New-Personal-Finnace-Advisor-Bot-)).
  3. **8086 Microprocessor Architecture** (Educational Intel 8086 architecture simulation; [GitHub Repo](https://github.com/kunalkhyade-create/8086-Microprocessor-Architecture)).
  4. **Shashikant General Stores E-Commerce Platform** (Local retail storefront; MERN stack).
  5. **S8UL Esports Web Experience** (High-energy esports digital hub; MERN stack).
- **Experience & Activities:** Chronological timeline detailing genuine industrial exposure (IBM Collaboration Industrial Exposure Program, TATA CSR Funding Course).
- **Education:** Academic milestones at Dr. D. Y. Patil College of Engineering & Innovation, Pune.
- **Certifications & Achievements:** Verified credentials with issuing organization badges and verification URLs.
- **Contact Inquiries:** Fully validated form (React Hook Form + Zod) protected by IP rate limiting (5 req / 15 min) and stored in MongoDB.

### Security & Authentication
- **Dual Authentication Modes:**
  1. **Google OAuth 2.0:** Verified server-side via `google-auth-library`.
  2. **Mobile Phone OTP (+91):** Verified server-side via `firebase-admin`.
- **Stateless HTTP-Only Cookies:** `portfolio_session` cookie with `SameSite=Strict` and `HttpOnly` protection prevents XSS cookie theft and CSRF attacks.
- **Role-Based Access Control (RBAC):** Public logins default strictly to `USER`. Admin privileges are assigned only to verified addresses (`ADMIN_EMAIL` / `ADMIN_PHONE`) or via the secure CLI bootstrap command.

### Admin CMS Dashboard (`/admin`)
- **Real-Time Database Statistics:** Real metrics for projects, published count, skills, certifications, and unread inquiries.
- **Full CRUD Modules:** Add, update, delete, reorder, and publish projects, skills, education, experience, and certificates.
- **Cloudinary Media Pipeline:** Direct streaming of screenshots, credentials, and profile avatars.
- **Resume PDF Management:** Upload new PDF resumes, version history, and one-click active download switching.
- **Inquiry Inbox:** Search, filter, mark read/unread, and delete incoming messages.

---

## 3. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js, React Three Fiber, Drei, Lucide React, Axios, React Hook Form, Zod |
| **Backend** | Node.js, Express.js, TypeScript, Mongoose ODM, JWT, Helmet, CORS, Express Rate Limit, Multer |
| **Database** | MongoDB Atlas (with in-memory MongoDB fallback for offline local dev) |
| **Authentication** | Google Identity Services (OAuth 2.0) & Firebase Phone Authentication (OTP) |
| **File Storage** | Cloudinary (CDN delivery, image optimization, raw PDF storage) |
| **Testing** | Vitest, React Testing Library, Supertest, JSDOM |

---

## 4. Getting Started Locally

### Prerequisites
- Node.js v18+ (tested on Node v24)
- npm v9+

### Step 1: Clone Repository & Install Dependencies
```bash
# Clone the repository
git clone https://github.com/kunalkhyade-create/kunal-portfolio.git
cd kunal-portfolio

# Install root, client, and server dependencies
npm run install:all
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env` in the root (and inside `server/`):
```bash
cp .env.example .env
```
*(The backend is built with resilient local development fallbacks, allowing you to start and test immediately even before setting up external cloud accounts).*

### Step 3: Run Database Auto-Seed
Populate your database with Kunal's authentic verified baseline projects, skills, education, and credentials:
```bash
npm run seed
```

### Step 4: Start Development Servers
Run both client and backend concurrently:
```bash
npm run dev
```
- **Public Portfolio:** [http://localhost:5173](http://localhost:5173)
- **Backend REST API:** [http://localhost:5000/api](http://localhost:5000/api)
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)
- **Admin & Login Portal:** [http://localhost:5173/login](http://localhost:5173/login)

---

## 5. Admin Provisioning

To grant administrative access to a specific email or phone number:

```bash
# Provision default admin (configured in .env)
npm run seed:admin

# Or provision a custom admin
npm run seed:admin -- kunalkhyade@gmail.com +919876543210
```

---

## 6. Running Tests & Quality Verification

```bash
# Run backend API integration tests (Supertest + Vitest)
npm run test --prefix server

# Run client component tests (React Testing Library + Vitest)
npm run test --prefix client

# Run all test suites
npm run test
```

---

## 7. Production Build & Deployment

### Build Commands
```bash
# Build both frontend and backend for production
npm run build
```

### Recommended Hosting Topology
1. **Frontend (`client/`):** Deploy to [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/). Set Root Directory to `client`, Build Command to `npm run build`, and Output Directory to `dist`.
2. **Backend (`server/`):** Deploy to [Render](https://render.com/) or [Railway](https://railway.app/). Set Build Command to `npm run build` and Start Command to `node dist/server.js`.
3. **Database:** [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) M0/M10 Cluster. Add connection string to `MONGODB_URI`.
4. **Media CDN:** [Cloudinary](https://cloudinary.com/). Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.

---

## 8. External Credentials Configuration Guide

When ready for full production external cloud integrations:

1. **Google OAuth 2.0:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
   - Create an OAuth 2.0 Client ID (Web Application).
   - Add Authorized JavaScript Origins: `http://localhost:5173` and your production URL.
   - Set `GOOGLE_CLIENT_ID` in `.env`.

2. **Firebase Phone OTP:**
   - Go to [Firebase Console](https://console.firebase.google.com/) -> Authentication -> Sign-in Method -> Phone -> Enable.
   - Project Settings -> Service Accounts -> Generate New Private Key.
   - Set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` in `.env`.

3. **Cloudinary:**
   - Go to [Cloudinary Console](https://cloudinary.com/console).
   - Copy Cloud Name, API Key, and API Secret into `.env`.

---

## 9. Contact & Social Coordinates

- **Portfolio Owner:** Kunal Khyade
- **Email:** [kunalkhyade@gmail.com](mailto:kunalkhyade@gmail.com)
- **GitHub:** [https://github.com/kunalkhyade-create](https://github.com/kunalkhyade-create)
- **LinkedIn:** [https://linkedin.com/in/kunal-khyade](https://linkedin.com/in/kunal-khyade)
- **Institution:** Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune, Maharashtra

---

*(C) 2026 Kunal Khyade. Designed and engineered with the MERN stack, TypeScript, and Three.js.*
