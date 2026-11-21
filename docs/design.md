# Kunal Khyade — Developer Portfolio
## UI/UX Design System Specification & Visual Guidelines

- **Document Version:** 1.0.0
- **Status:** APPROVED & ACTIVE
- **Design Philosophy:** Premium Dark Theme, High-Contrast Typography, Intentional Whitespace, Recruiter-First Information Architecture, Subtle 3D WebGL Interactions.

---

## 1. Overall UI/UX Design Direction

The design of the Kunal Khyade portfolio reflects the poise, polish, and meticulous attention to detail of a seasoned software engineer. It avoids the cluttered, neon-soaked tropes of amateur portfolios in favor of:
- **Architectural Elegance:** Crisp geometric alignments, subtle 1px border definitions, and deep, obsidian layered surfaces.
- **Micro-Interactions Over Gimmicks:** Purposeful state transitions, gentle hover lifts, and smooth spring physics using Framer Motion.
- **Subtle 3D Integration:** A restrained, lightweight Three.js / React Three Fiber interactive scene in the Hero section that complements rather than competes with the core introductory copy.
- **Cognitive Clarity:** High visual hierarchy ensuring hiring managers can evaluate qualifications, read project problem-solving breakdowns, and access the resume within seconds.

---

## 2. Color Palette & Surface Tokens

The color architecture is built around deep, high-contrast slate-blacks with jewel-toned violet and cyan accents for interactive highlights and status signaling.

| Token Name | Hex Code | Functional Role & Usage |
| :--- | :--- | :--- |
| **Main Background** | `#08090D` | Base page canvas, deep obsidian tone providing maximum contrast. |
| **Section Background** | `#11131B` | Alternating section background and elevated container fill. |
| **Card / Surface Background** | `#171A24` | Primary card surfaces, modal dialogs, and navigation pill backgrounds. |
| **Primary Accent** | `#8B5CF6` | Primary brand accent (Violet-500); used for primary CTAs, active pills, and glows. |
| **Secondary Accent** | `#38BDF8` | Supporting accent (Sky-400); used for technology badges, gradients, and secondary links. |
| **Main Text** | `#F8FAFC` | Primary headings, prominent body text, high legibility (Slate-50). |
| **Muted Text** | `#94A3B8` | Secondary labels, timestamps, body paragraphs, and placeholders (Slate-400). |
| **Borders & Dividers** | `#272B38` | Structural 1px outlines on cards, inputs, and section dividers. |
| **Success Accent** | `#10B981` | Positive statuses, active project indicator, successful form submission (Emerald-500). |
| **Warning Accent** | `#F59E0B` | In-progress tags, pending actions (Amber-500). |
| **Danger Accent** | `#EF4444` | Form validation errors, destructive admin buttons (Red-500). |

---

## 3. Typography System

The typography uses **Plus Jakarta Sans** (with fallback to **Inter** and system sans-serif fonts) for geometric precision, open counters, and high screen legibility.

```
Font Family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Type Scale

| Scale Role | Font Size | Line Height | Font Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 2XL** | `3.75rem` (60px) | `1.1` | 800 (Extrabold) | `-0.03em` | Hero Primary Headline (Desktop) |
| **Display XL** | `3.00rem` (48px) | `1.15` | 700 (Bold) | `-0.025em` | Hero Headline (Mobile) / Major Sections |
| **Heading 1** | `2.25rem` (36px) | `1.2` | 700 (Bold) | `-0.02em` | Section Titles (`Projects`, `About`) |
| **Heading 2** | `1.50rem` (24px) | `1.3` | 600 (Semibold) | `-0.015em` | Card Titles, Modal Headers |
| **Heading 3** | `1.25rem` (20px) | `1.4` | 600 (Semibold) | `-0.01em` | Subsection Headers, Admin widget titles |
| **Body Large** | `1.125rem` (18px)| `1.6` | 400 (Regular) | `0` | Hero intro narrative, lead paragraphs |
| **Body Base** | `1.00rem` (16px) | `1.5` | 400 (Regular) | `0` | Standard body copy, descriptions |
| **Body Small** | `0.875rem` (14px)| `1.4` | 500 (Medium) | `+0.01em` | Meta tags, form inputs, table cells |
| **Caption / Tiny**| `0.75rem` (12px)| `1.3` | 600 (Semibold) | `+0.03em` | Status badges, category pills, timestamps |

---

## 4. Spacing, Grid & Layout System

- **Base Unit:** 4px grid system (`0.25rem`).
- **Standard Spacing Scale:**
  - `p-2` / `m-2`: 8px (dense chips, icon padding)
  - `p-4` / `m-4`: 16px (standard card interior padding on mobile)
  - `p-6` / `m-6`: 24px (card interior padding on desktop, modal bodies)
  - `gap-6` / `gap-8`: 24px–32px (grid gaps between project and skill cards)
  - `py-20` / `py-28`: 80px–112px (major section vertical breathing room)
- **Container Max-Widths:**
  - Standard Content: `max-w-7xl` (`1280px`) centered with `mx-auto px-4 sm:px-6 lg:px-8`.
  - Focused Content (About, Contact Form): `max-w-4xl` (`896px`).
  - Admin Content Area: Fluid `w-full max-w-7xl` with 240px fixed collapsible sidebar.

---

## 5. Component Design Specifications

### 5.1 Buttons & Interactive Controls
- **Primary Button:** Gradient background from `#8B5CF6` to `#7C3AED`, `#F8FAFC` text, subtle ring highlight (`ring-1 ring-white/20`), rounded-xl (`12px`), smooth hover lift (`translate-y-[-2px]`), shadow glow `shadow-lg shadow-violet-500/20`.
- **Secondary / Outline Button:** Background `#171A24`, border `1px solid #272B38`, text `#F8FAFC`, hover border `#8B5CF6`, hover background `#1F2332`.
- **Ghost / Icon Button:** Transparent background, text `#94A3B8`, hover text `#F8FAFC`, hover background `#171A24` with rounded-lg.

### 5.2 Cards & Surface Panels
- Border: `1px solid #272B38` with subtle top gradient highlight (`border-t-[#38BDF8]/20`).
- Background: `#171A24` with subtle gradient overlay (`bg-gradient-to-b from-[#171A24] to-[#11131B]`).
- Radius: `rounded-2xl` (`16px`).
- Hover Behavior: Border transitions to `#8B5CF6/50`, scale factor `1.01`, box shadow `0 12px 30px -10px rgba(139, 92, 246, 0.15)`.

### 5.3 Badges & Status Indicators
- **Completed:** Emerald text `#10B981`, background `#10B981/10`, border `#10B981/20`.
- **In Progress:** Amber text `#F59E0B`, background `#F59E0B/10`, border `#F59E0B/20`.
- **Planned:** Sky text `#38BDF8`, background `#38BDF8/10`, border `#38BDF8/20`.
- **Tech Stack Pill:** Background `#11131B`, text `#94A3B8`, border `#272B38`, font size `12px`, padding `py-1 px-2.5`, rounded-full.

### 5.4 Form Inputs
- Background: `#11131B`.
- Border: `1px solid #272B38`.
- Focus State: Border `#8B5CF6`, ring `2px solid rgba(139, 92, 246, 0.2)`, text `#F8FAFC`.
- Error State: Border `#EF4444`, helper text `#EF4444`.

---

## 6. Public Website Wireframes & Section Breakdown

```
+-----------------------------------------------------------------------------------+
|  [Logo: KUNAL KHYADE]     [Home  About  Skills  Projects  Exp  Cert  Contact] [Resume]  |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [Hero Section]                                                                   |
|  * Status: [Available for Internships & Full-Stack Roles]                         |
|  * Headline: Hello, I'm Kunal Khyade                                              |
|  * Subhead: Computer Engineering Student | Aspiring Full-Stack Developer          |
|  * Tagline: Building Ideas Into Real-World Solutions.                            |
|  * Bio Snippet: Passionate about MERN, scalable backends, clean UI, & AI tools.  |
|  * Actions: [View My Projects]  [Download Resume]                                 |
|  * Socials: [GitHub] [LinkedIn] [Email]                                           |
|                                                     [ 3D WebGL Canvas ]           |
|                                                     (Interactive Low-Poly Sphere/ |
|                                                      Floating Developer Node Mesh)|
|                                                                                   |
+-----------------------------------------------------------------------------------+
|  [About Section]                                                                  |
|  * Academic Journey at Dr. D. Y. Patil College of Engineering & Innovation, Pune   |
|  * Problem-solving foundation in C++, Python, Data Structures & Algorithms        |
|  * Transition to modern full-stack engineering (React, Node, Express, MongoDB)    |
+-----------------------------------------------------------------------------------+
|  [Skills Section]                                                                 |
|  * Filter/Category Tabs: [All] [Languages] [Frontend] [Backend] [Database] [Tools]|
|  * Clean Categorized Cards (No fake % bars; genuine tags & verified tools)       |
+-----------------------------------------------------------------------------------+
|  [Projects Section]                                                               |
|  * Grid of 6 High-Impact Cards:                                                   |
|    - CITYPULSE AI (React, TS, Node, Leaflet, AI Route Engine)                     |
|    - Personal Finance Advisor Bot (Python, Flask, AI)                            |
|    - 8086 Microprocessor Architecture (Educational Intel 8086 Simulation)         |
|    - Shashikant General Stores (E-Commerce Platform - In Progress)                |
|    - S8UL Esports Platform (Esports Web Experience - Planned)                     |
|  * Cards feature: Thumbnail, Problem Solved, Tech Tags, [Code] [Demo] [Details]   |
+-----------------------------------------------------------------------------------+
|  [Experience & Activities Timeline]                                               |
|  * IBM Collaboration Industrial Exposure Program                                  |
|  * TATA CSR Funding Course                                                        |
+-----------------------------------------------------------------------------------+
|  [Education Section]                                                              |
|  * B.Tech in Computer Engineering | Dr. D. Y. Patil College of Engineering & Inn. |
+-----------------------------------------------------------------------------------+
|  [Certifications & Achievements]                                                  |
|  * Verified credentials with ID, Issuer badge, and direct verification link       |
+-----------------------------------------------------------------------------------+
|  [Contact Section]                                                                |
|  * Left: Direct coordinates (Pune, Maharashtra, India / Email / LinkedIn / GitHub)|
|  * Right: Verified Form (Name, Email, Subject, Message, [Send Message Button])   |
+-----------------------------------------------------------------------------------+
|  [Footer]                                                                         |
|  * Quick Links | Social Icons | (C) 2026 Kunal Khyade. Built with MERN Stack.     |
+-----------------------------------------------------------------------------------+
```

---

## 7. 3D WebGL & Animation Guidelines

### 7.1 Three.js / React Three Fiber Architecture
- **Location:** Mounted exclusively in the Hero section within a designated responsive container.
- **Composition:** An interactive, abstract developer node mesh (a 3D wireframe geometric dodecahedron with glowing vertices and orbital particle rings, reacting gently to pointer movement).
- **Shader / Materials:** Lightweight `MeshStandardMaterial` or `PointsMaterial` utilizing additive blending with primary violet `#8B5CF6` and secondary sky `#38BDF8` vertex colors.
- **Performance Budget:**
  - Triangle count: strictly < 5,000 vertices.
  - Draw calls: < 10 per frame.
  - No heavy shadow calculations; use ambient lighting with directional point lights.
  - Framerate: Locked to 60 FPS via `useFrame` delta interpolation.

### 7.2 Accessibility & Fallbacks
- **Reduced Motion:** If `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true, or if WebGL context creation fails:
  - Do not initialize the R3F Canvas.
  - Render a pure CSS glowing abstract orbital SVG illustration with zero rotational CPU overhead.
- **Mobile Optimization:** On screens < 768px, disable pointer drag orbit controls and scale down vertex count by 50% to preserve mobile battery and prevent scrolling interference.

### 7.3 Framer Motion Transition Specifications
- **Page & Section Reveals:**
  ```typescript
  export const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
    }
  };
  ```
- **Staggered Lists (Skills & Projects):**
  ```typescript
  export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };
  ```

---

## 8. Authentication & Admin Dashboard UI Design

### 8.1 Dedicated Login Portal (`/login`)
- Dedicated, centered auth card against the deep obsidian canvas.
- Tabbed authentication selector:
  1. **Google OAuth:** Branded Google Sign-In button invoking official Google Identity Services button with clean brand guidelines.
  2. **Mobile OTP Login:** International country code picker (pre-selected to India `+91`), phone number field, "Send OTP" button, followed by 6-digit individual numeric input boxes with a 60-second cooldown timer for resend.
- Security badge: "Protected with end-to-end server verification and HTTP-only session tokens."

### 8.2 Admin Dashboard Layout (`/admin`)
- **Sidebar (Left, 240px width):**
  - Brand header: "Kunal Khyade | Admin CMS"
  - Navigation items: Overview, Profile, Projects, Skills, Education, Experience, Certifications, Achievements, Resume, Messages, Settings.
  - Quick action: "View Live Site" external link.
  - User footer with avatar, name, and "Sign Out" button.
- **Top Bar:** Breadcrumbs, notifications pill (unread message counter), mobile hamburger toggle.
- **Overview Dashboard:**
  - 6 metric cards: Total Projects, Published Projects, Total Skills, Total Certificates, Total Experiences, Unread Messages.
  - Quick Table of recent contact messages.
- **CRUD Views:**
  - Clear "Add New [Entity]" primary action button in top right.
  - Search input and category filter dropdown.
  - Data table with sorting, thumbnail previews, publish status toggles, edit modal triggers, and destructive delete confirmations.

---

## 9. Accessibility (a11y) & Usability Checklist

1. **Color Contrast:** All body text `#F8FAFC` and muted labels `#94A3B8` tested against `#08090D` and `#171A24` meet or exceed WCAG AA ratio (minimum 4.5:1).
2. **Focus Indicators:** Explicit `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]` on all focusable elements.
3. **Screen Readers:** ARIA landmarks (`<header>`, `<main>`, `<nav>`, `<section aria-labelledby="...">`, `<footer>`), explicit aria-labels on icon-only buttons (GitHub, LinkedIn, Close Modal).
4. **Form Labels:** Every input has a visible `<label>` bound via `htmlFor` and `id`, accompanied by inline `aria-invalid` and `aria-describedby` error strings.
