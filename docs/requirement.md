# Kunal Khyade — Developer Portfolio
## System Requirements Specification (SRS) & Requirements Document

- **Document Version:** 1.0.0
- **Status:** APPROVED & ACTIVE
- **Target System:** MERN (MongoDB, Express.js, React, Node.js) with TypeScript
- **Portfolio Owner:** Kunal Khyade (Computer Engineering Student | Aspiring Full-Stack Developer)
- **Document Author:** Antigravity Autonomous Engineering Team

---

## 1. Project Overview & Context

The **Kunal Khyade Developer Portfolio** is a production-grade, full-stack personal brand platform designed to showcase Kunal Khyade's technical proficiency, software projects, academic trajectory, certifications, and hands-on engineering capabilities. 

Unlike conventional, static portfolio templates or hardcoded single-page websites, this platform functions as an enterprise-grade web application with:
1. A **high-converting, recruiter-focused public interface** featuring modern typography, refined dark-mode aesthetics, subtle interactive 3D WebGL elements, and responsive layouts.
2. A **fully decoupled, secure REST API backend** powering dynamic content management.
3. A **multi-provider authentication system** supporting Google OAuth 2.0 and Firebase Phone Authentication (SMS OTP) with strict backend token verification.
4. A **centralized administrative CMS dashboard** (`/admin`) allowing authorized administration of all portfolio data (projects, skills, academic records, experiences, certifications, achievements, active resume PDFs, and visitor messages).
5. A **cloud-native media management pipeline** integrating Cloudinary for asset optimization, image delivery, and secure resume document storage.

---

## 2. Problem Statement

Modern software engineering candidates face high friction when communicating their value proposition to recruiters, hiring managers, and technical interviewers:
- **Generic Templates:** Pre-built student templates look cookie-cutter, convey low technical mastery, and rely on misleading static visual metrics (e.g., arbitrarily labeled "90% JavaScript" progress bars).
- **Static Content Friction:** Static sites require code commits and redeployments every time a project repository link changes, a certificate is earned, or an updated resume is generated.
- **Lack of Verified Real-World Implementation:** Hiring teams look for proof of actual full-stack competency: authentication flows, database schema modeling, role-based access control, secure cookie handling, and production deployment hygiene.
- **Inauthentic Portfolios:** Portfolios with fabricated experiences, fake metrics, or unverified claims damage candidate credibility during technical screening.

---

## 3. Project Objectives

1. **Recruiter-Ready Presentation:** Enable recruiters to quickly access Kunal's core qualifications, GitHub repositories, live application demos, and resume within 10 seconds of landing.
2. **Accurate & Verifiable Showcasing:** Showcase real academic background (Dr. D. Y. Patil College of Engineering & Innovation, Pune), genuine project repos (CityPulse AI, Personal Finance Advisor Bot, 8086 Microprocessor Architecture, etc.), and authentic learning tracks (IBM Collaboration, TATA CSR programs).
3. **Enterprise-Grade Architecture:** Deliver a clean MERN monorepo codebase adhering to SOLID principles, strict TypeScript typing, modular controllers/services, and automated validation.
4. **Zero-Code Content Management:** Empower Kunal to add, update, delete, reorder, publish, or unpublish portfolio records without redeploying code.
5. **Robust Security & Privacy:** Safeguard the administrative panel with server-verified OAuth/OTP tokens, role-based access control, HTTP-only session cookies, and rate-limiting.

---

## 4. Scope of the System

### 4.1 In-Scope Capabilities
- **Public Developer Experience:**
  - Sticky glassmorphic navigation bar with smooth scroll spy and active section indicator.
  - Hero section with developer narrative, primary CTA buttons ("View Projects", "Download Resume"), social links, and an interactive 3D WebGL developer visual.
  - About Me narrative describing Computer Engineering background, problem-solving passion, and career aspirations.
  - Dynamic Categorized Skills section (Programming Languages, Frontend, Backend, Databases, Tools) without fake percentage indicators.
  - Dynamic Projects showcase with rich metadata (problem statement, architecture, tech stack tags, verified status: *Completed*, *In Progress*, *Planned*, GitHub repo, live demo).
  - Chronological Experience & Activities timeline (internships, industrial programs, leadership).
  - Education history detailing degree, institution, and coursework.
  - Certifications & Achievements gallery with credential IDs and external verification links.
  - Interactive Contact Form with real-time Zod validation, rate limiting, and MongoDB message storage.
  - Dynamic Footer with auto-updating copyright and social redirects.
- **Authentication & Security:**
  - Dedicated `/login` portal with Google OAuth 2.0 (Google Identity Services) and Firebase Phone Auth (+91 India default OTP).
  - Backend validation of Google ID tokens via `google-auth-library` and Firebase tokens via `firebase-admin`.
  - HTTP-only, SameSite secure session cookies with JWT payload.
  - Strictly enforced Role-Based Access Control (`USER` vs `ADMIN`).
  - Isolated Admin Provisioning bootstrap to ensure public users cannot self-escalate to `ADMIN`.
- **Administrative CMS (`/admin`):**
  - Protected SaaS-style dashboard layout with collapsible navigation and quick metrics (total projects, skills, certifications, unread messages).
  - Full CRUD modules for Profile, Projects, Skills, Education, Experience, Certifications, Achievements, and Website Settings.
  - Resume Management: Upload, preview, replace, and activate PDF resumes via Cloudinary.
  - Contact Message Inbox: Search, filter, read/unread status toggling, and deletion.
- **Performance & SEO:**
  - Sub-1.5s initial contentful paint on high-speed networks.
  - Lazy-loading for 3D canvases with automatic 2D static fallback for reduced-motion or low-tier devices.
  - OpenGraph and Twitter card meta tags, semantic HTML5 structure, and clean sitemap generation.

### 4.2 Out-of-Scope (Non-Goals)
- Public user comment sections or unvetted community discussion forums.
- Multi-tenant blogging platform or commercial client payment gateways.
- Unverified, automated web scrapers pretending to show fake GitHub commit charts.

---

## 5. Target Stakeholders & Personas

| Persona | Primary Needs & Pain Points | Key Platform Features Used |
| :--- | :--- | :--- |
| **Technical Recruiter (Rita)** | Needs rapid evaluation of candidates: graduation year, degree, key competencies, clean resume download, and contact links. | Hero CTA buttons, Skills tags, Projects overview, Resume PDF viewer/download, Contact form. |
| **Engineering Manager / Lead (Tom)** | Evaluates technical depth, code cleanliness, architecture reasoning, GitHub repo links, and real project implementations. | Detailed Project cards, Tech Stack badges, Problem Solved breakdown, GitHub repo links, Architecture docs. |
| **Portfolio Owner / Admin (Kunal)** | Requires effortless updates to content, resume versioning, monitoring incoming recruiter messages, and maintaining a polished web presence. | Admin Dashboard (`/admin`), Profile/Project/Skill CRUD editors, Cloudinary media uploader, Message reader. |

---

## 6. Functional Requirements (FR)

### FR-1: Public Navigation & Shell
- **FR-1.1:** The system shall render a responsive, sticky navigation bar with links: *Home, About, Skills, Projects, Experience, Certifications, Education, Contact*.
- **FR-1.2:** The navbar shall highlight the active section based on the current scroll position using Intersection Observer.
- **FR-1.3:** The navbar shall provide a direct "Resume" CTA opening the active resume in a new tab or initiating a download.
- **FR-1.4:** The mobile viewport (< 768px) shall provide an accessible slide-over drawer menu.

### FR-2: Hero Section & 3D Interactive Element
- **FR-2.1:** The hero section shall display the verified headline: *"Hello, I'm Kunal Khyade"*, title *"Computer Engineering Student | Aspiring Full-Stack Developer"*, and tagline *"Building Ideas Into Real-World Solutions."*
- **FR-2.2:** The hero shall provide two prominent CTA buttons: "View My Projects" (smooth scrolls to `#projects`) and "Download Resume" (fetches active resume link).
- **FR-2.3:** The hero shall include direct links to Kunal's GitHub (`https://github.com/kunalkhyade-create`), LinkedIn, and primary email.
- **FR-2.4:** The hero shall incorporate a responsive Three.js / React Three Fiber interactive 3D composition (geometric floating developer mesh or interactive abstract tech object) optimized for 60fps.
- **FR-2.5:** The 3D element shall automatically fall back to an elegant static SVG/CSS gradient composition if WebGL is unsupported or if the client requests `prefers-reduced-motion`.

### FR-3: About Me Section
- **FR-3.1:** The section shall articulate Kunal's Computer Engineering academic journey at Dr. D. Y. Patil College of Engineering & Innovation, core passion for web engineering, problem-solving, and career trajectory.
- **FR-3.2:** All text content shall be dynamically sourced from the `Profile` model in MongoDB, editable via the Admin Dashboard.

### FR-4: Categorized Skills System
- **FR-4.1:** The system shall display technical competencies strictly grouped into standard categories:
  - *Programming Languages* (e.g., C, C++, Python, JavaScript, TypeScript)
  - *Frontend Development* (e.g., HTML, CSS, React, Tailwind CSS)
  - *Backend Development* (e.g., Node.js, Express.js, REST APIs)
  - *Database* (e.g., MongoDB, SQLite)
  - *Tools & Platforms* (e.g., Git, GitHub, VS Code, Google Antigravity)
- **FR-4.2:** The system shall **strictly prohibit** misleading numerical proficiency bars (e.g., "95% React").
- **FR-4.3:** Each skill badge shall render an icon/symbol, skill name, and category badge. Only published skills (`isPublished: true`) shall appear on the public interface.

### FR-5: Projects Showcase
- **FR-5.1:** The system shall render project cards containing: Title, Summary, Problem Solved, Key Features, Tech Stack tags, Verified Status (`Completed`, `In Progress`, `Planned`), GitHub Repository Link, Live Demo Link (if applicable), and Screenshot.
- **FR-5.2:** Initial draft entries shall include:
  1. *CITYPULSE AI* (Smart city exploration & route platform; React, TS, Node, Express, SQLite, Leaflet, AI/ML integrations).
  2. *Personal Finance Advisor Bot* (Income/expense budget manager; Python, Flask, SQLAlchemy, AI engine; Repo: `https://github.com/kunalkhyade-create/-New-Personal-Finnace-Advisor-Bot-`).
  3. *8086 Microprocessor Architecture* (Educational Intel 8086 architecture model; Repo: `https://github.com/kunalkhyade-create/8086-Microprocessor-Architecture`).
  4. *Shashikant General Stores E-Commerce Website* (Local general store e-commerce; MERN stack; Status: *In Progress* / *Planned*).
  5. *S8UL Esports Website* (Esports organization showcase; MERN stack; Status: *In Progress* / *Planned*).
- **FR-5.3:** The public cards shall support a "View Details" modal or drawer providing deep architectural context.
- **FR-5.4:** Admin shall be able to filter, add, edit, reorder, unpublish, and delete projects.

### FR-6: Experience & Education Timelines
- **FR-6.1:** Experience section shall display a chronological timeline supporting internships, industrial exposures (e.g., IBM Collaboration Industrial Exposure Program, TATA CSR Funding Course), and leadership activities.
- **FR-6.2:** Education section shall accurately display Kunal's degree: *B.Tech in Computer Engineering*, institution: *Dr. D. Y. Patil College of Engineering & Innovation, Varale, Pune, Maharashtra*, current academic status, and relevant achievements.
- **FR-6.3:** Both sections shall be fully manageable via the Admin Dashboard.

### FR-7: Certifications & Achievements
- **FR-7.1:** The system shall render verified certificate cards displaying Title, Issuing Authority, Issue Date, Credential ID, Verification URL, and preview thumbnail.
- **FR-7.2:** Unverified certificates or awards shall never be fabricated. Only admin-uploaded and verified credentials shall be displayed.

### FR-8: Contact System
- **FR-8.1:** The public contact form shall accept: Name (min 2 chars), Email (valid email format), Subject (min 3 chars), and Message (min 10 chars).
- **FR-8.2:** The frontend shall validate all fields using React Hook Form + Zod prior to dispatch.
- **FR-8.3:** The backend API (`POST /api/contact`) shall perform server-side Zod validation, sanitize against XSS/injection, capture IP/User-Agent, and persist the message to MongoDB.
- **FR-8.4:** The contact endpoint shall be protected by rate-limiting (maximum 5 submissions per 15 minutes per IP).

### FR-9: Authentication & Session Management
- **FR-9.1:** The system shall provide a dedicated `/login` page with:
  - Google Sign-In button invoking Google Identity Services.
  - Mobile Phone OTP login using Firebase Phone Auth with country code selector (default `+91`), phone number input, OTP input, and resend countdown.
- **FR-9.2:** The backend shall verify Google ID tokens using `google-auth-library` and Firebase ID tokens using `firebase-admin`.
- **FR-9.3:** Upon successful verification, the backend shall check whether the user has the `ADMIN` role. If valid, an HTTP-only, `SameSite=Strict`, `Secure` (in production) JWT cookie shall be issued.
- **FR-9.4:** The system shall provide a clean `POST /api/auth/logout` endpoint that clears the session cookie.

### FR-10: Role-Based Access Control (RBAC) & Admin Provisioning
- **FR-10.1:** The system shall support two roles: `USER` and `ADMIN`.
- **FR-10.2:** Standard public logins (Google or Mobile OTP) shall **never** automatically grant `ADMIN` status. New authentications default strictly to `USER`.
- **FR-10.3:** The system shall provide a secure, one-time bootstrap command (`npm run seed:admin`) and an environment-based admin whitelist check (`ADMIN_EMAIL`, `ADMIN_PHONE`) to provision the true administrator.
- **FR-10.4:** All `/api/admin/*` and mutation endpoints shall enforce an `adminMiddleware` check verifying `req.user.role === 'ADMIN'`.

### FR-11: Admin Dashboard (`/admin`)
- **FR-11.1:** The admin panel shall render a comprehensive metrics overview displaying actual database counts: Total Projects, Published Projects, Total Skills, Total Certificates, Total Experience Items, and Total Unread Messages.
- **FR-11.2:** The admin panel shall contain dedicated CRUD interfaces for:
  - Profile & Bio
  - Projects (with Cloudinary screenshot uploads, status selection, and tag management)
  - Skills (category classification, icon association)
  - Education & Experience
  - Certifications & Achievements
  - Resume Management (uploading new PDF, previewing, and activating a single current resume)
  - Message Inbox (viewing sender details, toggling read status, deleting messages)
  - Website Settings (SEO title, description, social links, footer text)

### FR-12: Cloudinary Asset Management
- **FR-12.1:** Upload endpoints shall support profile avatars, project screenshots, certificate images, and PDF resume documents.
- **FR-12.2:** Uploads shall enforce strict MIME-type validation (`image/jpeg`, `image/png`, `image/webp`, and `application/pdf` for resumes) and max file size limits (5MB for images, 10MB for resumes).

---

## 7. Non-Functional Requirements (NFR)

### NFR-1: Performance & Efficiency
- Initial page bundle size (gzip) < 250KB for core JS.
- Largest Contentful Paint (LCP) < 1.8 seconds on 4G connections.
- Cumulative Layout Shift (CLS) < 0.05.
- 3D WebGL scene must maintain 60 FPS on standard desktop/mobile GPUs without blocking UI interactions.

### NFR-2: Security & Privacy
- Zero hardcoded credentials or secret keys in client-side code.
- Strict Content Security Policy (CSP), HTTP Strict Transport Security (HSTS), X-Content-Type-Options: nosniff, and X-Frame-Options: DENY via `helmet`.
- CORS restricted strictly to the configured `CLIENT_URL`.
- Express rate-limiting applied across global APIs (`100 req / 15 min`) and sensitive endpoints (`5 req / 15 min` for contact and login).
- Sanitization of all incoming string inputs to prevent NoSQL injection and Cross-Site Scripting (XSS).

### NFR-3: Accessibility (a11y)
- WCAG 2.1 Level AA compliance.
- Color contrast ratio of at least 4.5:1 for all normal text against dark backgrounds (`#08090D`, `#11131B`, `#171A24`).
- All interactive controls (buttons, links, inputs) must have explicit focus-visible states and keyboard navigability (Tab, Shift+Tab, Enter, Space).
- Descriptive `alt` attributes on all meaningful images; `aria-hidden="true"` on purely decorative icons.

### NFR-4: Responsiveness & Cross-Browser Compatibility
- Seamless user experience across viewports: Mobile (320px–480px), Phablet/Tablet (481px–768px), Laptop (769px–1024px), Desktop (1025px–1440px), and Ultra-wide (> 1440px).
- Full compatibility with modern evergreen browsers: Chrome, Edge, Firefox, Safari (iOS & macOS).

### NFR-5: Maintainability & Code Quality
- Strict TypeScript configuration across both client and server (`noImplicitAny: true`, strict null checks).
- Clean monorepo structure with modular separation between routes, controllers, services, models, and validators.
- Reusable UI component library built on atomic design principles.

---

## 8. Acceptance Criteria Matrix

| ID | Requirement | Verification Method | Pass Criteria |
| :--- | :--- | :--- | :--- |
| **AC-1** | Public Page Loading | Automated Lighthouse & Manual Test | First paint in < 1.5s; all sections render without runtime errors; no broken asset links. |
| **AC-2** | 3D Hero Render | Browser inspection & Device testing | Renders 3D object smoothly; falls back to static visual when WebGL is absent or reduced-motion is active. |
| **AC-3** | Contact Form Flow | End-to-End Submission | Form validates input client-side; sends payload to `/api/contact`; stores record in MongoDB; returns visual success toast; enforces 5-submission limit. |
| **AC-4** | Google Login Flow | OAuth test with Google test account | Client receives Google token; backend validates with Google API; sets HTTP-only cookie; redirects user; verifies role. |
| **AC-5** | Mobile OTP Flow | Firebase Phone Auth test | Client sends SMS OTP; enters 6-digit code; backend verifies Firebase ID token; creates session. |
| **AC-6** | RBAC Enforcement | Security Probe | Non-admin user accessing `/admin` or calling `POST /api/projects` receives `403 Forbidden` response; route redirects to `/login`. |
| **AC-7** | Dynamic CMS Operations | Admin CRUD test | Admin creates a project or adds a skill; changes immediately appear on the public page without server restart or redeploy. |
| **AC-8** | Resume Management | PDF Upload & Switch | Admin uploads new PDF; old PDF is archived or replaced on Cloudinary; public "Download Resume" downloads the newly activated file. |
