# Kunal Khyade — Developer Portfolio
## System Brain & Application Logic Specification

- **Document Version:** 1.0.0
- **Status:** APPROVED & ACTIVE
- **Target Architecture:** MERN with Server-Verified Authentication and Distributed Cloud Storage

---

## 1. Application Logic Overview

The application operates as an event-driven, decoupled client-server architecture. The frontend React application manages presentation state, optimistic UI transitions, and form validation, while the backend Node/Express server serves as the authoritative boundary for business logic, token verification, role enforcement, and MongoDB persistence.

```mermaid
flowchart TD
    Client[React Client Vite/Tailwind]
    PublicAPI[Public REST Endpoints /api/*]
    ProtectedAPI[Protected REST Endpoints /api/admin/*]
    AuthEngine[Auth Engine: Google OAuth & Firebase OTP]
    DB[(MongoDB Atlas)]
    Cloudinary[(Cloudinary Media CDN)]

    Client -->|Public Queries: Projects, Skills, Profile| PublicAPI
    Client -->|Visitor Inquiries| PublicAPI
    PublicAPI --> DB
    
    Client -->|ID Tokens: Google/Firebase| AuthEngine
    AuthEngine -->|Verify Signatures & Elevate Roles| DB
    AuthEngine -->|Issue HTTP-only JWT Cookie| Client

    Client -->|Admin Mutations & Management| ProtectedAPI
    ProtectedAPI -->|Verify Session & RBAC| DB
    ProtectedAPI -->|Upload Media & Resumes| Cloudinary
```

---

## 2. Public Website Logic & Workflows

### 2.1 Initial Load & Data Hydration Workflow
1. When a visitor hits `/`, the React Single Page Application (SPA) mounts.
2. A centralized data provider (`PortfolioDataContext`) initiates parallel requests to public endpoints:
   - `GET /api/profile`
   - `GET /api/projects?published=true`
   - `GET /api/skills?published=true`
   - `GET /api/experience`
   - `GET /api/education`
   - `GET /api/certifications`
   - `GET /api/achievements`
   - `GET /api/resume/active`
   - `GET /api/settings`
3. If the backend is loading or unavailable, graceful skeleton loaders render with cached fallback data to ensure zero layout shift.
4. Active section tracking uses `IntersectionObserver` observing each section ID (`#about`, `#skills`, `#projects`, etc.), updating navigation state dynamically without URL hash clutter.

```mermaid
sequenceDiagram
    autonumber
    actor Visitor
    participant Browser as React SPA
    participant Server as Express REST API
    participant DB as MongoDB Atlas

    Visitor->>Browser: Enters portfolio URL
    Browser->>Server: Parallel GET /api/profile, /api/projects, /api/skills
    Server->>DB: Query { isPublished: true } sorted by order
    DB-->>Server: Return active portfolio documents
    Server-->>Browser: JSON 200 OK
    Browser->>Visitor: Smooth render with Framer Motion reveals & 3D canvas
```

---

## 3. Authentication & Authorization Workflows

The system strictly enforces dual authentication methods: **Google OAuth 2.0** and **Firebase Phone OTP**.

### 3.1 Google Authentication Workflow
1. Visitor/Admin navigates to `/login` and clicks "Sign in with Google".
2. Google Identity Services modal opens; user authenticates with Google.
3. Google client returns a signed Google ID Token (JWT).
4. Client sends token via `POST /api/auth/google` with `{ credential: idToken }`.
5. Backend verifies the token using Google's public keys via `google-auth-library` (`OAuth2Client.verifyIdToken`):
   - Validates audience matches `GOOGLE_CLIENT_ID`.
   - Validates issuer (`accounts.google.com`).
   - Validates expiration time.
6. Backend extracts verified email, name, and picture.
7. Backend checks `User` collection:
   - If user exists, retrieves record.
   - If user does not exist, creates user with role `USER`.
   - Checks if email matches configured `ADMIN_EMAIL`. If matched and user role is not yet `ADMIN`, upgrades user to `ADMIN`.
8. Backend generates an application JWT containing `{ userId, role, email }`.
9. Backend sends HTTP-only, `SameSite=Strict`, `Secure` cookie `portfolio_session` with standard JSON payload `{ success: true, user: { name, email, role } }`.

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Admin / User
    participant Client as React Client (/login)
    participant Google as Google Identity Services
    participant API as Backend Auth Controller
    participant GAuth as Google Auth Library
    participant DB as MongoDB Atlas

    Admin->>Client: Clicks "Sign in with Google"
    Client->>Google: Requests OAuth consent
    Google-->>Client: Returns Google ID Token (credential)
    Client->>API: POST /api/auth/google { credential }
    API->>GAuth: verifyIdToken({ idToken, audience })
    GAuth-->>API: Returns verified payload (email, name, sub)
    API->>DB: Find user by email or googleId
    alt User is configured ADMIN_EMAIL
        API->>DB: Set role = 'ADMIN'
    else Standard user
        API->>DB: Set role = 'USER'
    end
    API-->>Client: Set-Cookie: portfolio_session=JWT; HttpOnly; SameSite=Strict
    Client->>Client: Redirect to /admin (if ADMIN) or show profile badge
```

### 3.2 Firebase Phone OTP Authentication Workflow
1. User enters mobile number in `/login` (with country code, default `+91`).
2. Client triggers Firebase Phone Auth (`signInWithPhoneNumber`) with invisible reCAPTCHA verifier.
3. Firebase sends SMS with 6-digit OTP code to the device.
4. User inputs the 6-digit OTP; client calls `confirmationResult.confirm(otp)`.
5. Firebase returns a Firebase `UserCredential` containing a Firebase ID Token.
6. Client dispatches `POST /api/auth/mobile/verify` with `{ idToken }`.
7. Backend verifies the token using `firebase-admin` (`auth().verifyIdToken(idToken)`):
   - Validates phone number and UID.
8. Backend checks `User` collection by `phoneNumber` or `firebaseUid`:
   - Checks if phone matches configured `ADMIN_PHONE`. If matched, assigns `ADMIN` role; otherwise assigns `USER`.
9. Backend sets HTTP-only session cookie with application JWT and returns user object.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Client as React Client (/login)
    participant FB as Firebase Phone Auth
    participant API as Backend Auth Controller
    participant FBA as Firebase Admin SDK
    participant DB as MongoDB Atlas

    User->>Client: Enters mobile number (+91 XXXXX XXXXX)
    Client->>FB: signInWithPhoneNumber(number, recaptcha)
    FB-->>User: Sends 6-digit SMS OTP
    User->>Client: Enters 6-digit OTP
    Client->>FB: confirmationResult.confirm(otp)
    FB-->>Client: Returns Firebase ID Token
    Client->>API: POST /api/auth/mobile/verify { idToken }
    API->>FBA: auth().verifyIdToken(idToken)
    FBA-->>API: Verified phone_number & uid
    API->>DB: Upsert User by phone number
    API-->>Client: Set-Cookie: portfolio_session=JWT; HttpOnly; SameSite=Strict
    Client->>Client: If role === 'ADMIN' redirect to /admin
```

### 3.3 Role-Based Authorization & Protected Route Logic
1. Every admin mutation route is wrapped with `authMiddleware` and `adminMiddleware`:
   ```typescript
   export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
     if (!req.user || req.user.role !== 'ADMIN') {
       return res.status(403).json({ success: false, message: 'Access denied: Administrator privileges required.' });
     }
     next();
   };
   ```
2. Frontend route guard (`AdminRoute.tsx`):
   - Verifies session state by calling `GET /api/auth/me`.
   - If unauthenticated, redirects to `/login?redirect=/admin`.
   - If authenticated as `USER` (non-admin), displays an access denied barrier with option to return home.
   - If authenticated as `ADMIN`, renders the full CMS layout.

---

## 4. Admin Content Management Workflows

### 4.1 Project CRUD & Screenshot Upload Logic
1. Admin opens `/admin/projects` and clicks "Create Project".
2. Admin enters project title, description, problem statement, key features, and tech stack tags.
3. Admin selects screenshot file (PNG, JPG, WebP up to 5MB).
4. The client dispatches a `multipart/form-data` request to `POST /api/projects`.
5. Express Multer middleware intercepts file into memory buffer.
6. Service layer streams the buffer directly to Cloudinary folder `kunal-portfolio/projects/`.
7. Cloudinary returns secure asset URL and `public_id`.
8. Backend creates a new `Project` record in MongoDB with status (`Completed`, `In Progress`, `Planned`), repo URL, live URL, and Cloudinary metadata.
9. Cache or context is invalidated; the new project instantly reflects on both the admin table and the public `#projects` grid.

```mermaid
flowchart TD
    A[Admin submits Project Form with Image] --> B[POST /api/projects multipart/form-data]
    B --> C{Verify Admin Role}
    C -->|Unauthorized| D[Return 403 Forbidden]
    C -->|Authorized| E[Multer Buffer in Memory]
    E --> F[Cloudinary Uploader Stream]
    F --> G[Obtain secure_url & public_id]
    G --> H[Mongoose Project.create(...)]
    H --> I[MongoDB Atlas Persist]
    I --> J[Return 201 Created JSON]
    J --> K[Frontend Updates Cache & Re-renders Grid]
```

### 4.2 Resume Upload & Active Switch Logic
1. Admin navigates to `/admin/resume`.
2. Admin uploads a revised PDF resume (e.g., `Kunal_Khyade_Resume_2026.pdf`).
3. Backend validates MIME type `application/pdf` and file size (< 10MB).
4. Backend streams file to Cloudinary with `resource_type: 'raw'` in folder `kunal-portfolio/resumes/`.
5. Backend updates MongoDB:
   - Sets `isActive: false` on all previously existing resumes.
   - Creates new `Resume` document with `isActive: true`.
6. Public visitors clicking "Download Resume" in the Hero or Navbar are immediately served the latest active Cloudinary URL.

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant Client as Admin Panel
    participant Server as Express Resume API
    participant Cloud as Cloudinary Storage
    participant DB as MongoDB Atlas

    Admin->>Client: Selects Kunal_Resume.pdf
    Client->>Server: POST /api/resume (multipart/form-data)
    Server->>Server: Validate PDF MIME & Size
    Server->>Cloud: upload_stream(resource_type: "raw")
    Cloud-->>Server: Returns secure_url and public_id
    Server->>DB: Resume.updateMany({}, { isActive: false })
    Server->>DB: Resume.create({ title, fileUrl, isActive: true })
    DB-->>Server: Confirmed saved
    Server-->>Client: 201 Created { activeResume }
    Client-->>Admin: Success Toast & Instant PDF Preview
```

---

## 5. Contact Inquiries & Anti-Abuse Workflow

1. A recruiter or visitor fills the public contact form:
   - Name, Email, Subject, Message.
2. React Hook Form + Zod validates constraints client-side (prevents empty submissions).
3. Client posts to `POST /api/contact`.
4. Express Rate Limiter checks IP submission count:
   - Threshold: Max 5 submissions per 15 minutes per IP address.
   - If exceeded, returns `429 Too Many Requests` with friendly retry-after notice.
5. Server validates payload via server-side Zod schema.
6. Backend persists message in `ContactMessage` collection with:
   - `isRead: false`
   - Client IP (hashed or anonymized for security) and User-Agent.
7. Backend sends `201 Created` with confirmation: "Thank you, Kunal will respond shortly."
8. Admin views unread count badge in dashboard; can filter, mark as read, or delete inquiries.

```mermaid
flowchart TD
    V[Visitor Fills Contact Form] --> ZClient[Zod Client Validation]
    ZClient -->|Invalid| EClient[Show Inline Form Errors]
    ZClient -->|Valid| API[POST /api/contact]
    API --> RL{Rate Limiter Check}
    RL -->|> 5 reqs / 15 min| E429[Return 429 Too Many Requests]
    RL -->|Passed| ZServer[Server Zod Schema & Sanitization]
    ZServer -->|Validation Failure| E400[Return 400 Bad Request]
    ZServer -->|Passed| SaveDB[ContactMessage.create: isRead=false]
    SaveDB --> Success[Return 201 Created]
    Success --> Toast[Visitor Sees Success Notification]
    SaveDB --> Badge[Admin Dashboard Unread Counter Increments]
```

---

## 6. Centralized Error Handling & Resilience

### 6.1 Custom Error Hierarchy (`AppError`)
```typescript
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}
```

### 6.2 Global Error Interceptor Middleware
- Catches uncaught async rejections cleanly.
- Mongoose CastError (invalid ObjectId) -> returns `400 Bad Request: Resource not found with specified ID`.
- Mongoose ValidationError -> returns `422 Unprocessable Entity` with field-level map.
- Mongoose Duplicate Key (code 11000) -> returns `409 Conflict`.
- JWT verification errors (`JsonWebTokenError`, `TokenExpiredError`) -> returns `401 Unauthorized: Session expired`.
- Never leaks internal stack traces in production (`NODE_ENV === 'production'`).
