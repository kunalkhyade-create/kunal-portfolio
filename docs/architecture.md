# Kunal Khyade — Developer Portfolio
## System Architecture & Technical Design Document

- **Document Version:** 1.0.0
- **Status:** APPROVED & ACTIVE
- **Target Stack:** MERN (MongoDB, Express.js, React, Node.js) with TypeScript
- **Security Paradigm:** Server-Verified Identity, RBAC, HTTP-Only Cookies, Defense-in-Depth

---

## 1. High-Level Architecture Overview

The system follows a modern decoupled MERN architecture comprising a React Single Page Application (SPA) client, an Express.js REST API server, a MongoDB Atlas database, and integrated cloud services for authentication and asset hosting.

```mermaid
graph TB
    subgraph Client_Layer ["Client Layer (React + Vite + TypeScript)"]
        UI[Public Portfolio UI]
        AdminUI[Admin CMS Dashboard]
        AuthUI[Google & Phone OTP Login UI]
        R3F[React Three Fiber 3D Canvas]
        QueryClient[Axios API Client & Interceptors]
    end

    subgraph CDN_Gateway ["Cloud Gateways & Auth Providers"]
        GoogleAuth[Google OAuth 2.0 / GIS]
        Firebase[Firebase Phone Auth + reCAPTCHA]
        CloudinaryCDN[Cloudinary Media CDN]
    end

    subgraph Server_Layer ["Server Layer (Node.js + Express + TypeScript)"]
        Gateway[Helmet, CORS, RateLimiter, CookieParser]
        AuthVerify[Token Verifier: google-auth-library / firebase-admin]
        RBAC[RBAC Guard: authMiddleware & adminMiddleware]
        Controllers[API Controllers: Projects, Skills, Resume, etc.]
        Services[Business Logic & Cloudinary Streaming Services]
    end

    subgraph Data_Layer ["Data Persistence Layer"]
        MongooseODM[Mongoose ODM with Strict Validation]
        MongoAtlas[(MongoDB Atlas Database)]
    end

    UI --> QueryClient
    AdminUI --> QueryClient
    AuthUI --> GoogleAuth
    AuthUI --> Firebase
    QueryClient -->|REST Requests + Session Cookie| Gateway
    Gateway --> RBAC
    AuthVerify -->|Verify ID Tokens| RBAC
    RBAC --> Controllers
    Controllers --> Services
    Services -->|Stream Uploads| CloudinaryCDN
    Services --> MongooseODM
    MongooseODM --> MongoAtlas
```

---

## 2. Frontend Architecture

### 2.1 Technology Selection
- **Framework & Build:** React 18 / 19 with Vite for instant Hot Module Replacement (HMR) and optimized rollup production bundles.
- **Language:** TypeScript with strict type checking.
- **Styling:** Tailwind CSS with custom design tokens (`#08090D`, `#11131B`, `#171A24`, `#8B5CF6`, `#38BDF8`).
- **Icons:** Lucide React for consistent, lightweight SVG iconography.
- **Animations:** Framer Motion for spring physics and scroll-driven reveals.
- **3D Graphics:** Three.js, React Three Fiber (R3F), and `@react-three/drei` for declarative WebGL management with graceful fallbacks.
- **Form Management:** React Hook Form coupled with Zod schema resolvers for high-performance, type-safe validation.
- **HTTP Client:** Axios configured with base URL, credentials support (`withCredentials: true`), and global error handling interceptors.

### 2.2 Directory Structure
```
client/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/             # Static vectors, badges, logo marks
│   ├── components/         # Reusable atomic UI components (Button, Card, Input, Modal, etc.)
│   ├── sections/           # Public portfolio sections (Hero, About, Skills, Projects, etc.)
│   ├── pages/              # Top-level route pages (HomePage, LoginPage, NotFoundPage)
│   ├── layouts/            # PublicLayout, AdminLayout, AuthLayout
│   ├── admin/              # Admin CMS modules (Overview, Projects, Skills, Messages, etc.)
│   ├── three/              # 3D canvas, scene composition, shaders, fallbacks
│   ├── hooks/              # Custom React hooks (useAuth, usePortfolioData, useScrollSpy)
│   ├── context/            # AuthContext, PortfolioDataContext, ToastContext
│   ├── services/           # Typed API service functions (authService, projectService, etc.)
│   ├── types/              # Global TypeScript interfaces and schemas
│   ├── utils/              # Formatting helpers, classnames merger (clsx/tailwind-merge)
│   ├── styles/             # Global CSS and Tailwind directives
│   ├── App.tsx             # Root router configuration and layout boundaries
│   └── main.tsx            # Application entry point
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 3. Backend Architecture

### 3.1 Layered Architecture Pattern
The backend is organized into distinct functional layers:
1. **Routing Layer (`/routes`):** Express routers defining endpoint paths and mapping HTTP methods to middlewares and controllers.
2. **Middleware Layer (`/middleware`):** Cross-cutting concerns including security headers (`helmet`), cross-origin policies (`cors`), rate limiting, request validation (`validateRequest`), authentication (`requireAuth`), and admin authorization (`requireAdmin`).
3. **Controller Layer (`/controllers`):** Translates HTTP requests to service calls, extracts validated inputs, and serializes JSON responses.
4. **Service Layer (`/services`):** Encapsulates core business rules, Cloudinary buffer uploads, token verification, and database mutations.
5. **Data Access Layer (`/models`):** Mongoose schemas defining field constraints, indexing, validation hooks, and virtuals.

### 3.2 Directory Structure
```
server/
├── src/
│   ├── config/             # Environment, Database, Cloudinary, Firebase, Google configs
│   ├── controllers/        # Auth, Profile, Project, Skill, Experience, Resume, etc.
│   ├── middleware/         # authMiddleware, adminMiddleware, rateLimiter, errorHandler
│   ├── models/             # Mongoose schemas: User, Profile, Project, Skill, etc.
│   ├── routes/             # REST route modules matching /api/*
│   ├── services/           # CloudinaryService, AuthService, PortfolioService
│   ├── validators/         # Zod schemas for incoming payloads
│   ├── utils/              # AppError, asyncWrapper, logger, tokenHelpers
│   ├── app.ts              # Express application configuration and middleware assembly
│   └── server.ts           # Server bootstrap and MongoDB connection listener
├── package.json
├── tsconfig.json
└── .env.example
```

---

## 4. Database Schema Design (Mongoose)

### 4.1 User Model (`User.ts`)
```typescript
interface IUser {
  name: string;
  email?: string;
  phoneNumber?: string;
  role: 'USER' | 'ADMIN';
  authProvider: 'google' | 'phone';
  googleId?: string;
  firebaseUid?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
```
*Indexes:* `{ email: 1 }` (sparse, unique), `{ phoneNumber: 1 }` (sparse, unique), `{ role: 1 }`.

### 4.2 Profile Model (`Profile.ts`)
```typescript
interface IProfile {
  name: string;
  headline: string;
  title: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phoneNumber?: string;
  githubUrl: string;
  linkedinUrl: string;
  isAvailableForHire: boolean;
  availabilityMessage: string;
  avatarUrl?: string;
}
```

### 4.3 Project Model (`Project.ts`)
```typescript
interface IProject {
  title: string;
  slug: string;
  description: string;
  problemSolved: string;
  features: string[];
  techStack: string[];
  repoUrl: string;
  liveUrl?: string;
  thumbnailUrl: string;
  thumbnailPublicId?: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  order: number;
  isPublished: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```
*Indexes:* `{ isPublished: 1, order: 1 }`, `{ slug: 1 }` (unique).

### 4.4 Skill Model (`Skill.ts`)
```typescript
interface ISkill {
  name: string;
  category: 'Programming Languages' | 'Frontend Development' | 'Backend Development' | 'Database' | 'Tools and Platforms';
  iconName?: string;
  iconUrl?: string;
  order: number;
  isPublished: boolean;
}
```
*Indexes:* `{ category: 1, order: 1 }`.

### 4.5 Experience Model (`Experience.ts`)
```typescript
interface IExperience {
  title: string;
  organization: string;
  location?: string;
  type: 'Internship' | 'Industrial Program' | 'Leadership' | 'Extracurricular';
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  responsibilities: string[];
  certificateUrl?: string;
  order: number;
}
```

### 4.6 Education Model (`Education.ts`)
```typescript
interface IEducation {
  institution: string;
  degree: string;
  department: string;
  location: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  achievements: string[];
  order: number;
}
```

### 4.7 Certification Model (`Certification.ts`)
```typescript
interface ICertification {
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  imagePublicId?: string;
  order: number;
  isPublished: boolean;
}
```

### 4.8 Achievement Model (`Achievement.ts`)
```typescript
interface IAchievement {
  title: string;
  organization: string;
  date: string;
  description: string;
  supportingUrl?: string;
  imageUrl?: string;
  imagePublicId?: string;
  order: number;
}
```

### 4.9 Resume Model (`Resume.ts`)
```typescript
interface IResume {
  title: string;
  fileUrl: string;
  cloudinaryPublicId: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: Date;
  isActive: boolean;
}
```
*Indexes:* `{ isActive: 1 }`.

### 4.10 ContactMessage Model (`ContactMessage.ts`)
```typescript
interface IContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}
```
*Indexes:* `{ isRead: 1, createdAt: -1 }`.

### 4.11 WebsiteSettings Model (`WebsiteSettings.ts`)
```typescript
interface IWebsiteSettings {
  siteTitle: string;
  metaDescription: string;
  keywords: string[];
  ogImageUrl?: string;
  footerText: string;
  publishedSections: {
    hero: boolean;
    about: boolean;
    skills: boolean;
    projects: boolean;
    experience: boolean;
    education: boolean;
    certifications: boolean;
    contact: boolean;
  };
}
```

---

## 5. Authentication & RBAC Architecture

### 5.1 Defense-in-Depth Authentication Model
- **No Direct Credential Storage:** The system avoids storing raw passwords or managing vulnerable custom salt hashing by delegating primary identity assurance to Google OAuth 2.0 and Firebase Phone Authentication.
- **Server-Side Identity Verification:** The server never trusts client assertions. Google ID tokens are verified cryptographically via `google-auth-library`; Firebase tokens are verified cryptographically via `firebase-admin`.
- **Stateless Encrypted Sessions:** Upon verification, the server issues a JSON Web Token (JWT) signed with `JWT_SECRET` (HMAC SHA-256) containing:
  ```json
  {
    "userId": "664fa1...",
    "role": "ADMIN",
    "email": "kunal@example.com",
    "iat": 1716300000,
    "exp": 1716904800
  }
  ```
- **Cookie Security Attributes:**
  - `HttpOnly: true` (inaccessible to client JavaScript, mitigates XSS cookie theft).
  - `Secure: process.env.NODE_ENV === 'production'` (enforces HTTPS transport).
  - `SameSite: 'strict'` (blocks Cross-Site Request Forgery).
  - `MaxAge: 7 * 24 * 60 * 60 * 1000` (7-day duration).

### 5.2 Admin Provisioning Strategy
To eliminate privilege escalation vulnerabilities:
1. Public sign-ins always resolve to role `USER`.
2. Admin elevation occurs exclusively through:
   - **Environment Whitelist Match:** When `user.email === process.env.ADMIN_EMAIL` or `user.phoneNumber === process.env.ADMIN_PHONE`, the backend upgrades the user to `ADMIN`.
   - **Database Seed CLI:** A dedicated administrative bootstrap command (`npm run seed:admin`) run directly in the server environment.

---

## 6. REST API Design Specification

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/google` | Public | Verify Google ID token, issue session cookie |
| **POST** | `/api/auth/mobile/verify`| Public | Verify Firebase Phone ID token, issue session cookie |
| **POST** | `/api/auth/logout` | Public | Clear HTTP-only session cookie |
| **GET** | `/api/auth/me` | Authenticated | Return currently authenticated user info |
| **GET** | `/api/profile` | Public | Get public developer profile |
| **PUT** | `/api/profile` | Admin | Update developer profile details |
| **GET** | `/api/projects` | Public | Get published projects (or all projects if admin) |
| **GET** | `/api/projects/:id` | Public | Get single project detail |
| **POST** | `/api/projects` | Admin | Create project (with screenshot upload) |
| **PUT** | `/api/projects/:id` | Admin | Update project |
| **DELETE**| `/api/projects/:id` | Admin | Delete project and remove Cloudinary asset |
| **GET** | `/api/skills` | Public | Get categorized published skills |
| **POST** | `/api/skills` | Admin | Add a new skill |
| **PUT** | `/api/skills/:id` | Admin | Update skill |
| **DELETE**| `/api/skills/:id` | Admin | Delete skill |
| **GET** | `/api/experience` | Public | Get experience and activities timeline |
| **POST** | `/api/experience` | Admin | Add experience item |
| **PUT** | `/api/experience/:id`| Admin | Update experience item |
| **DELETE**| `/api/experience/:id`| Admin | Delete experience item |
| **GET** | `/api/education` | Public | Get education history |
| **POST** | `/api/education` | Admin | Add education item |
| **PUT** | `/api/education/:id` | Admin | Update education item |
| **DELETE**| `/api/education/:id` | Admin | Delete education item |
| **GET** | `/api/certifications`| Public | Get certifications and credentials |
| **POST** | `/api/certifications`| Admin | Add certification (with image upload) |
| **PUT** | `/api/certifications/:id`| Admin | Update certification |
| **DELETE**| `/api/certifications/:id`| Admin | Delete certification |
| **GET** | `/api/achievements` | Public | Get achievements |
| **POST** | `/api/achievements` | Admin | Add achievement |
| **PUT** | `/api/achievements/:id`| Admin | Update achievement |
| **DELETE**| `/api/achievements/:id`| Admin | Delete achievement |
| **POST** | `/api/contact` | Public (Rate-limited)| Submit inquiry message |
| **GET** | `/api/contact` | Admin | Fetch visitor inquiries |
| **PUT** | `/api/contact/:id` | Admin | Mark inquiry as read/unread |
| **DELETE**| `/api/contact/:id` | Admin | Delete inquiry |
| **GET** | `/api/resume/active`| Public | Get active resume download URL |
| **GET** | `/api/resume` | Admin | List all uploaded resume versions |
| **POST** | `/api/resume` | Admin | Upload new PDF resume and activate |
| **DELETE**| `/api/resume/:id` | Admin | Delete resume record from Cloudinary and DB |
| **GET** | `/api/settings` | Public | Get public website settings & SEO |
| **PUT** | `/api/settings` | Admin | Update website settings and SEO tags |
| **GET** | `/api/admin/stats` | Admin | Get real dashboard counts & metrics |

---

## 7. Cloudinary File Storage Architecture

```mermaid
flowchart LR
    A[Admin Client] -->|multipart/form-data| B[Express Multer MemoryStorage]
    B -->|Stream Buffer| C[Cloudinary SDK upload_stream]
    C -->|Asset Processed| D[Cloudinary Media CDN]
    D -->|secure_url & public_id| E[Mongoose Model Save]
    E -->|JSON Response| A
```

- **Folder Namespacing:**
  - Projects: `kunal-portfolio/projects/`
  - Resumes: `kunal-portfolio/resumes/`
  - Certifications: `kunal-portfolio/certifications/`
  - Profile: `kunal-portfolio/profile/`
- **MIME & Size Enforcement:**
  - Images: `image/jpeg`, `image/png`, `image/webp` (Max 5MB).
  - Resumes: `application/pdf` (Max 10MB).
- **Cleanup Strategy:** When an entity is deleted or updated with a new asset, `cloudinary.uploader.destroy(public_id)` is invoked to eliminate orphaned storage usage.

---

## 8. Security Architecture & Threat Modeling

| Threat Vector | Mitigation Strategy |
| :--- | :--- |
| **Cross-Site Scripting (XSS)** | React JSX auto-escaping, input sanitization via Zod, Helmet `X-Content-Type-Options: nosniff`, CSP directives. |
| **Cross-Site Request Forgery (CSRF)** | `SameSite=Strict` cookie policy on auth token; custom request headers on API calls. |
| **NoSQL Injection** | Mongoose schema type-casting and strict schema validation; disallowed query object operators (`$gt`, `$ne`, etc.) in parameter inputs. |
| **Brute Force / DoS** | Express Rate Limiting: 100 requests / 15 minutes globally; 5 requests / 15 minutes on `/api/contact` and `/api/auth/*`. |
| **Unauthorized Admin Actions** | Server-side `adminMiddleware` verifies valid JWT signature and `user.role === 'ADMIN'`. Frontend guards provide UI routing protection only. |
| **Credential Leakage** | All secrets loaded exclusively via server `.env`; `.gitignore` prevents secret check-ins; `.env.example` provides placeholders only. |

---

## 9. Deployment Architecture

```mermaid
graph LR
    Vercel[Vercel Edge Platform] -->|Serves Static SPA Assets| User((Public Visitor / Recruiter))
    User -->|API Requests & Admin Actions| Render[Render Web Service: Express API]
    Render --> MongoAtlas[(MongoDB Atlas Database)]
    Render --> Cloudinary[(Cloudinary Media CDN)]
    User -->|Fetches Optimized Images / PDFs| Cloudinary
```

- **Frontend Platform:** Vercel (Edge CDN, automatic Brotli/Gzip compression, instant SSL).
- **Backend Platform:** Render (Docker / Node LTS runtime, automatic deployment on main branch push).
- **Database:** MongoDB Atlas (M0/M10 cluster with automated backups and IP whitelist).
- **Media CDN:** Cloudinary (Dynamic image transformations, WebP delivery, secure PDF distribution).
