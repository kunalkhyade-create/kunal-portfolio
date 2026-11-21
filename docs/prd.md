# Kunal Khyade — Developer Portfolio
## Product Requirements Document (PRD)

- **Document Version:** 1.0.0
- **Status:** APPROVED & ACTIVE
- **Target Audience:** Technical Recruiters, Engineering Hiring Managers, Developers, Kunal Khyade
- **Product Owner:** Kunal Khyade

---

## 1. Product Vision & Value Proposition

### 1.1 Product Vision
To build an authoritative, modern, high-converting digital presence for Kunal Khyade that communicates engineering competency, software craftsmanship, and academic depth. The platform bridges the gap between traditional static student resumes and real-world full-stack web applications by functioning as a live, recruiter-optimized showcase with built-in content management, verified credentials, and high-performance WebGL aesthetics.

### 1.2 Core Value Proposition
- **For Recruiters:** Rapid 10-second candidate evaluation with immediate access to verified technical skills, live code repositories, active resume downloads, and direct communication channels.
- **For Hiring Managers:** Concrete evidence of full-stack engineering proficiency (MERN stack, TypeScript, REST API architecture, security practices, and clean responsive design).
- **For Kunal Khyade (Owner):** A centralized personal branding hub that can be maintained effortlessly via a secure admin CMS without redeploying code.

---

## 2. Product Goals & Key Success Metrics (KPIs)

| Objective | Target KPI | Method of Measurement |
| :--- | :--- | :--- |
| **Recruiter Conversion** | > 85% of visiting recruiters view a project or download the resume | In-app analytics & Cloudinary asset request logs |
| **Performance** | Lighthouse Performance Score ≥ 95 on Desktop, ≥ 90 on Mobile | Google Lighthouse Audits |
| **Speed to Interactive** | LCP < 1.5s; FID / TBT < 100ms | Web Vitals Telemetry |
| **Zero Fabrication** | 100% verified entries; 0 fake metrics or progress bars | Code review & data audit |
| **Content Autonomy** | New project or resume updated in < 60 seconds | Admin CMS workflow verification |
| **Security Posture** | Zero unauthorized access to administrative routes; 100% token validation | Security penetration testing |

---

## 3. User Personas

### Persona 1: Rita — Technical Recruiter
- **Demographics:** Senior Technical Sourcer / Recruiter at high-growth tech companies and IT consulting firms.
- **Motivations:** Needs to screen 50+ candidates daily; seeks candidates with genuine Computer Engineering degrees, clean communication, and demonstrable full-stack skills.
- **Frustrations:** Static templates with broken links; unformatted resumes; misleading progress bars ("99% Python"); inability to see live demos.
- **Jobs to be Done:**
  - Verify Kunal's degree from Dr. D. Y. Patil College of Engineering & Innovation, Pune.
  - Download the official active PDF resume with one click.
  - Review technical competencies (React, Node, Express, MongoDB, C++, Python).
  - Reach out via the contact form or LinkedIn.

### Persona 2: Tom — Engineering Team Lead / Technical Interviewer
- **Demographics:** Senior Software Engineer / Full-Stack Architect conducting technical interviews.
- **Motivations:** Seeks genuine engineering aptitude, clean code structure, architectural awareness, and realistic problem-solving projects.
- **Frustrations:** Portfolios consisting of identical tutorial clones (e.g., standard to-do apps); exaggerated claims of production experience; codebases lacking security or validation.
- **Jobs to be Done:**
  - Inspect project architectures (*CityPulse AI*, *Personal Finance Advisor Bot*, *8086 Microprocessor Architecture*).
  - Open GitHub repository links directly to evaluate Git commit history, TypeScript usage, and code modularity.
  - Test responsiveness, interactive smoothness, and API latency.

### Persona 3: Kunal Khyade — Portfolio Owner & Administrator
- **Demographics:** Computer Engineering Student and Aspiring Full-Stack Developer.
- **Motivations:** Wants a polished, recruiter-ready platform that represents his real skills; wants to update projects, certifications, and resume versions instantly.
- **Frustrations:** Having to rewrite code and trigger rebuilds whenever a certificate is earned or a project status shifts from *In Progress* to *Completed*.
- **Jobs to be Done:**
  - Log in securely via Google OAuth or Mobile OTP (+91).
  - Access a private admin dashboard.
  - Upload project screenshots and publish new projects.
  - Upload new resume versions and set the active resume.
  - Read incoming recruiter inquiries.

---

## 4. User Stories & Acceptance Criteria

### Epic 1: Public Discovery & Exploration
- **US-1.1:** *As a visitor, I want to see a clear headline and role title so that I immediately understand who Kunal is and what he specializes in.*
  - **Acceptance:** Hero renders headline *"Hello, I'm Kunal Khyade"*, title *"Computer Engineering Student | Aspiring Full-Stack Developer"*, and tagline *"Building Ideas Into Real-World Solutions."*
- **US-1.2:** *As a recruiter, I want to download Kunal's active resume with a single click from the Hero or Navbar so that I can store his profile in our ATS.*
  - **Acceptance:** Clicking "Download Resume" serves the current active Cloudinary PDF without broken links or redirects.
- **US-1.3:** *As a hiring manager, I want to review Kunal's skills grouped logically into categories without misleading percentages so that I can gauge his actual toolkit.*
  - **Acceptance:** Skills rendered under *Programming Languages, Frontend, Backend, Databases, Tools* with clean icons/tags and zero numerical percentage bars.

### Epic 2: Project Investigation & Code Verification
- **US-2.1:** *As a technical reviewer, I want to see detailed project cards with problem statements and verified statuses so that I can assess his problem-solving skills.*
  - **Acceptance:** Projects display clear problem statements, architecture tags, verified status badges (*Completed, In Progress, Planned*), and direct GitHub/demo links.
- **US-2.2:** *As a reviewer, I want to inspect genuine GitHub repositories (e.g., CityPulse AI, Personal Finance Advisor Bot, 8086 Architecture) so that I can review real code.*
  - **Acceptance:** GitHub buttons open correct repository URLs in a new secure tab (`rel="noopener noreferrer"`).

### Epic 3: Communication & Inquiries
- **US-3.1:** *As a recruiter, I want to send a message directly through the website so that I can invite Kunal for an interview.*
  - **Acceptance:** Form accepts Name, Email, Subject, Message; validates client-side and server-side; persists message to MongoDB; displays positive confirmation toast.
- **US-3.2:** *As an applicant, I want to prevent contact form abuse and spam so that the database is not flooded.*
  - **Acceptance:** API rate limits submissions to 5 per 15 minutes per IP address.

### Epic 4: Authentication & Security
- **US-4.1:** *As Kunal, I want to log in using my Google account or my Indian mobile number (+91 OTP) so that I have seamless and secure access to my admin panel.*
  - **Acceptance:** Google OAuth 2.0 and Firebase Phone OTP verify server-side tokens and issue secure HTTP-only cookies.
- **US-4.2:** *As a system administrator, I want to ensure public users cannot self-escalate to admin status during login so that portfolio content remains tamper-proof.*
  - **Acceptance:** Standard logins default strictly to role `USER`. Only pre-configured admin credentials (`ADMIN_EMAIL`, `ADMIN_PHONE`) or CLI seed commands can elevate a user to `ADMIN`.

### Epic 5: Administrative Content Management (CMS)
- **US-5.1:** *As an admin, I want to add or edit project records with Cloudinary screenshot uploads so that my portfolio is always current.*
  - **Acceptance:** Admin CMS provides forms for all project attributes; uploads screenshots; updates MongoDB.
- **US-5.2:** *As an admin, I want to upload a new resume PDF and mark it as active so that visitors always download my latest credentials.*
  - **Acceptance:** Uploading a PDF marks previous resumes as inactive and activates the new file instantly.
- **US-5.3:** *As an admin, I want to review incoming messages and mark them as read or deleted so that I can keep track of recruiter outreach.*
  - **Acceptance:** Message inbox displays list, unread indicators, and delete actions.

---

## 5. Feature Prioritization (MoSCoW Matrix)

```mermaid
quadrantChart
    title Feature Priority & Impact Matrix
    x-axis Low Complexity --> High Complexity
    y-axis Low Value --> High Value
    quadrant-1 Must Have / High Priority
    quadrant-2 Should Have / Core Differentiator
    quadrant-3 Won't Have (v1)
    quadrant-4 Could Have / Polish
    "Responsive Dark Portfolio UI": [0.3, 0.95]
    "Categorized Skills (No Fake %)": [0.2, 0.9]
    "Verified Projects Showcase": [0.4, 0.95]
    "Resume Download Flow": [0.25, 0.92]
    "Contact Form & Rate Limiter": [0.35, 0.85]
    "Admin CMS & Mongoose Models": [0.65, 0.9]
    "Google OAuth & Firebase OTP": [0.75, 0.88]
    "Interactive 3D WebGL Canvas": [0.55, 0.75]
    "Cloudinary Asset Pipelines": [0.6, 0.8]
    "Framer Motion Transitions": [0.45, 0.7]
    "Blog / Articles Engine": [0.8, 0.2]
    "Public User Comments": [0.7, 0.1]
```

### Must Have (P0 - MVP Core)
- High-contrast premium dark theme (`#08090D`, `#11131B`, `#171A24`, `#8B5CF6`).
- Full public portfolio: Hero, About, Skills, Projects, Experience, Education, Certifications, Contact, Footer.
- Verified project cards with GitHub and demo links.
- Interactive contact form with MongoDB persistence and rate limiting.
- Dual authentication: Google OAuth 2.0 and Firebase Phone OTP with backend token verification.
- Complete Admin Dashboard (`/admin`) with CRUD operations for all entities.
- Cloudinary integration for screenshots and resume PDFs.
- Strict RBAC (`USER` vs `ADMIN`).

### Should Have (P1 - Polish & Interactivity)
- Interactive 3D WebGL developer node mesh in Hero with static fallback.
- Framer Motion page reveal and scroll animations.
- Dynamic resume versioning and active switch.
- Admin dashboard metrics overview with real database stats.

### Could Have (P2 - Future Enhancements)
- Activity audit logging for admin actions.
- Dark/Light mode toggle (future toggle, dark mode primary).
- Automated email notification to Kunal when a recruiter submits the contact form.

### Won't Have (Out of Scope for v1)
- Public user commenting or guestbook.
- Payment gateway integrations.
- Fabricated metrics, fake testimonials, or misleading progress bars.

---

## 6. End-to-End User Journeys

### 6.1 Recruiter Journey (Rita)
1. **Entry:** Rita clicks Kunal's portfolio link from an internship application or LinkedIn profile.
2. **Hero Evaluation (0–5s):** Rita reads: *"Kunal Khyade — Computer Engineering Student | Aspiring Full-Stack Developer"*. She notices the subtle 3D interactive mesh and sees his status indicator: *"Available for Internships & Full-Stack Roles"*.
3. **Resume Acquisition (5–10s):** She clicks "Download Resume" in the Hero. The PDF downloads or opens in a clean viewer tab.
4. **Skills & Projects Deep Dive (10–60s):** She scrolls to Projects, filters by tech stack, inspects *CityPulse AI* and *Personal Finance Advisor Bot*, and reviews the verified problem-solving details and GitHub repository links.
5. **Contact Initiation (60–90s):** She scrolls to Contact, submits an interview inquiry with her corporate email, and receives an instant confirmation toast.

### 6.2 Admin Journey (Kunal)
1. **Access:** Kunal navigates to `/login`.
2. **Authentication:** He signs in with his authorized Google account or his mobile number via SMS OTP.
3. **Dashboard:** He is redirected to `/admin` where he views real-time counts (Projects, Skills, Unread Messages).
4. **Content Update:** He adds a newly completed project with a Cloudinary screenshot and updates the status to *Completed*.
5. **Resume Refresh:** He uploads his latest revised resume PDF and sets it active.
6. **Inquiry Review:** He reviews Rita's message in the inbox, marks it as read, and replies via email.
7. **Logout:** He clicks "Sign Out", which clears the HTTP-only session cookie and redirects him home.
