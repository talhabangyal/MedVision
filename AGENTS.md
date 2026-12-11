<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MedVision AI — Medical Image Analysis Platform
> **Architecture, Design System, & Engineering Standards Guide**  
> *MANDATORY FOR ALL AI AGENTS AND HUMAN DEVELOPERS*: Read this document completely before implementing any new feature, page, component, or backend service in this repository.

---

## 1. Project Overview & Core Constraints

- **Application Domain:** Medical Image Analysis Software (Clinical DICOM v3.0, 3D MRI, CT, and histological diagnostic workflows).
- **Frontend Stack:** Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React icons.
- **Backend Stack:** Python 3 (FastAPI, Pydantic, Uvicorn) deployed as serverless functions on Vercel Fluid Compute.
- **Strict Architectural Rule:** **NO ANGULAR**. The frontend is built strictly on React / Next.js.
- **Deployment Platform:** Zero-config Vercel deployment with serverless rewrites.

---

## 2. Brand Identity & Exact Color Scheme Structure

All UI elements, charts, buttons, highlights, borders, and ambient lighting **must strictly adhere** to the official color palette extracted directly from [`public/logo/logo.svg`](public/logo/logo.svg):

| Token Name | Hex Code | Visual Identity | Required Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand Emerald** | `#009966` | Medical Jade / Emerald Green | Primary buttons (`AuthButton`), active navigation pills, focus outlines, success states, key telemetry metrics, ambient glow orbs. |
| **Hover Emerald** | `#007A52` | Darker Emerald Tone | Hover & active states for primary buttons and interactive links. |
| **Luminous Emerald** | `#00A870` | Bright Emerald Highlight | Top gradient stop in specular liquid buttons and glowing status accents. |
| **Pulse Crimson Red** | `#ED3237` | Medical Heartbeat / Alert Red | Required asterisks (`*`), error feedback badges, heartbeat pulse indicators, decorative quotation marks in testimonials. |
| **Deep Medical Charcoal** | `#373435` | Clinical Slate Charcoal | Primary typography, headers, card titles, and high-contrast vector line-art outlines. |
| **Subtle Body Text** | `#64748B` / `#475569` | Muted Gray-Slate | Secondary subtitles, helper captions, placeholder copy. |
| **Glass Canvas Tint** | `rgba(255, 255, 255, 0.72)` | Frosted Milky Crystal | Master card shell and translucent glass panels with `backdrop-blur-[50px]`. |

### ⚠️ Critical Logo Transparency Rule
- **NEVER** wrap the logo (`public/logo/logo.svg`) in a white, gray, or colored background box, container, or pill badge.
- The logo is a pure vector designed to float transparently on any surface. Always render it using transparent parent wrappers:
  ```tsx
  <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
    <Image src="/logo/logo.svg" alt="MedVision Logo" width={160} height={42} priority className="h-8 w-auto object-contain" />
  </Link>
  ```

---

## 3. Apple Liquid Glass UI Design System

This project implements an **Apple Liquid Glass (visionOS / macOS Sequoia)** glassmorphic aesthetic. Every new screen, dialog, modal, and card must follow this structure:

### 3.1. Ambient Liquid Mesh Backdrop (Light Theme)
Glassmorphism requires a rich, colored backdrop to refract light. The light canvas provides an ultra-clean, clinical aesthetic:
- **Base Canvas:** Soft pearl jade-white fluid mesh (`#FFFFFF` via `#F1F6F3` to `#DFEBE4`).
- **Luminous Blurred Orbs:**
  - Emerald Orb: `bg-[#009966]/15 blur-[120px] mix-blend-multiply`
  - Pulse Crimson Glow: `bg-[#ED3237]/10 blur-[130px] mix-blend-multiply`
  - Secondary Emerald Orb: `bg-[#009966]/12 blur-[130px] mix-blend-multiply`
- **Subtle Glass Grain:** Fine overlay with `radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)` at 2.5% opacity.

### 3.2. Master Liquid Glass Shell
- **Classes:** `backdrop-blur-[50px] bg-white/[0.78] border border-white/90 shadow-[0_25px_80px_-15px_rgba(0,40,25,0.08),_0_10px_25px_-5px_rgba(0,0,0,0.03),_inset_0_1px_2px_rgba(255,255,255,1),_inset_0_-1px_1px_rgba(0,0,0,0.02)] rounded-[36px] sm:rounded-[44px]`
- **Internal Panels:** `bg-white/[0.55] backdrop-blur-[35px] border-slate-200/50`

### 3.3. Form Component Specifications
1. **Liquid Glass Inputs (`AuthInput`):**
   - Translucent glass pills: `bg-white/70 hover:bg-white/85 focus:bg-white/95 backdrop-blur-md border border-white/80 rounded-full py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.9)]`.
   - Focus ring: `focus:border-[#009966]/60 focus:ring-4 focus:ring-[#009966]/15`.
   - Error state: `border-[#ED3237] ring-2 ring-[#ED3237]/20 bg-rose-50/50`.
2. **Glossy Specular Buttons (`AuthButton`):**
   - Gradients: `from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559]`.
   - Specular Reflection Band: Glossy top highlight band (`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full`).
   - Shadows: `shadow-[0_12px_24px_-6px_rgba(0,153,102,0.45),_inset_0_1px_1px_rgba(255,255,255,0.45)]`.
3. **Segmented Liquid Role Capsules (`AuthRoleSelector`):**
   - Container: `bg-slate-900/[0.05] border border-white/70 backdrop-blur-md rounded-full p-1`.
   - Selected Tile: `bg-white/95 text-[#009966] shadow-[0_4px_12px_rgba(0,153,102,0.12),_inset_0_1px_1px_rgba(255,255,255,1)] border border-white/80 font-semibold`.
4. **Alphanumeric 6-Box Verification Tiles (`VerificationCodeInput`):**
   - Tiles: `bg-white/70 hover:bg-white/85 focus:bg-white/95 backdrop-blur-md border border-white/80 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.95)]`.
   - Supports: Both numbers (0-9) and characters (A-Z) with clipboard paste, backspace navigation, and auto-advance.

### 3.4. Prerendering & Next.js Hydration Rules
- **NEVER** evaluate `new Date()` directly in the JSX of any Client Component.
- Compute dynamic dates and years inside `useEffect`:
  ```tsx
  const [year, setYear] = useState<number | string>("");
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  // In JSX:
  <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
  ```

---

## 4. Current Implementation Ledger

### 4.1. Homepage Architecture (`src/app/page.tsx` & `src/components/home/`)
- Responsive medical imaging landing page inspired by modern visual motion design:
  - [`HomeNavbar.tsx`](src/components/home/HomeNavbar.tsx): Floating liquid glass pill navbar with transparent floating logo, quick links, "Launch Platform" CTA, and responsive mobile drawer.
  - [`HeroSection.tsx`](src/components/home/HeroSection.tsx): Asymmetrical curved hero container in `#373435` with ambient emerald glows, decorative squiggles, headline, social proof (10K+ clinicians, 4.9 stars), and specialist visual.
  - [`HospitalTicker.tsx`](src/components/home/HospitalTicker.tsx): Trust banner highlighting top health systems and research centers.
  - [`DiagnosticChallengeSection.tsx`](src/components/home/DiagnosticChallengeSection.tsx): Clinical challenge breakdown with dual overlapping rounded image cards.
  - [`ClinicalPartnerSection.tsx`](src/components/home/ClinicalPartnerSection.tsx): Feature spotlight on the clinical AI engine, credentials, and specialist profile card.
  - [`SolutionsAccordion.tsx`](src/components/home/SolutionsAccordion.tsx): 4 interactive rounded service/feature cards with icon badges and expandable descriptions.
  - [`ReviewsSection.tsx`](src/components/home/ReviewsSection.tsx): Stack of frosted glass clinical reviews and ratings.
  - [`PricingSection.tsx`](src/components/home/PricingSection.tsx): Transparent 2-card comparison (Clinical Department vs. Hospital Enterprise in deep charcoal with gold badge).
  - [`CtaBanner.tsx`](src/components/home/CtaBanner.tsx): Expansive curved banner card with constellations and demo launcher.
  - [`ResearchGrid.tsx`](src/components/home/ResearchGrid.tsx): 3 latest publication cards with tags, dates, and study links.
  - [`BookDemoModal.tsx`](src/components/home/BookDemoModal.tsx): Interactive multi-step clinical consultation & demo booking modal (Step 1: Contact info, doctor selection with specialties/fees, timing slot picker; Step 2: 6-box alphanumeric code verification; Step 3: Transparent pricing breakdown, Bank Transfer / PayPro / QR Code payment selector, and receipt upload; Step 4: Medical invoice generator with print/PDF download and email delivery).
  - [`HomeFooter.tsx`](src/components/home/HomeFooter.tsx): Deep charcoal master footer with newsletter subscribe, links, dynamic copyright, and giant background watermark typography.

### 4.2. Development Scripts (`package.json`)
```bash
npm run dev:all    # Launches Next.js frontend (3000) AND FastAPI backend (8000) concurrently
npm run dev        # Next.js standalone dev server
npm run next-dev   # Next.js standalone dev server
npm run fastapi-dev# Python FastAPI dev server via Uvicorn (reload mode)
npm run build      # Production Next.js build (Turbopack + TypeScript checks)
```

### 4.2. Authentication System (`src/app/auth/`)
1. **Login Page (`/auth/login`):**
   - Multi-role support: **Admin**, **Patient**, **Medical Officer** (defaults to `Admin`).
   - Social & Institutional SSO: Google Workspace & Hospital/Apple SSO buttons.
   - Email and Password with visibility toggle and "Forgot password?" right link.
2. **Sign Up Page (`/auth/signup`):**
   - Strict role constraint: **Admin option is hidden**; shows only **Patient** and **Medical Officer** (defaults to `Patient`).
   - Dynamic Medical Officer inputs: Selecting **Medical Officer** dynamically reveals **Specialization** and **Hospital Name** fields with clinical validation.
   - Inputs: Full Name, Specialization (Medical Officer only), Hospital Name (Medical Officer only), Institutional Email, Password (8+ character validation).
   - Medical Privacy & HIPAA Agreement checkbox.
3. **Forgot Password Page (`/auth/forgot-password`):**
   - **Step 1 (Email):** Takes registered email and requests a 6-character code.
   - **Step 2 (Alphanumeric Code):** 6-box input supporting digits and uppercase characters, auto-focus next box, paste handler, and a 30s countdown resend timer.
   - **Step 3 (Password Reset):** New Password and Confirm Password with validation.
   - **Step 4 (Completion):** Success confirmation with direct action to return to login.
4. **Auth Root (`/auth`):**
   - Redirects cleanly to `/auth/login`.

### 4.4. Role-Based Dashboards (`src/app/patient/`, `src/app/doctor/`, `src/app/admin/` & `src/components/dashboard/`)
- Modular clinical workspace dashboard adhering to the Apple Liquid Glass aesthetic:
  - **Floating Vertical Sidebar (`DashboardSidebar.tsx`):** Sticky desktop & responsive mobile drawer with transparent floating MedVision logo, active pill navigation, role-specific sections, and bottom utility links (`Settings`, `Policies & HIPAA`, `Support`, `Log out`).
  - **Search & Profile Topbar (`DashboardTopbar.tsx`):** Live search bar with `⌘ K` / `Ctrl+K` shortcut, clinical desk messages popover, notifications dropdown with crimson unread count badge, and profile menu with instant role-portal switcher.
  - **KPI Telemetry Row (`DashboardStatCards.tsx`):** 4 metric cards displaying headline telemetry values, week-over-week trends, and status/alert indicators.
  - **Tabbed Workspace & Hatched Progress Cards (`ClinicalDashboardView.tsx`, `DashboardItemCard.tsx`, `DashboardModals.tsx`, `types.ts`):** Segmented filter tabs (`All`, `Active`, `Paused`, `Completed`), primary `+` creation modal, detail/status switcher modal, and a 3×2 clinical card grid with diagonal-hatched progress tracks (`emerald`, `amber`, `crimson`), status pills, crimson warning icons, and circular `↗` actions.
  - **Patient Dashboard (`/patient/dashboard`):** Tailored for patients (Sarah Jenkins) tracking plain-language report clarity (96%), active scans on file, follow-up windows, pre-scan contrast fasting alerts, and imaging records.
  - **Doctor Dashboard (`/doctor/dashboard`):** Tailored for radiologists (Dr. Elena Vance) tracking Dice concordance (98.4%), DICOM reading queue (12), STAT emergency perfusion/CTA alerts, RECIST tumor kinetics, and report sign-offs.
  - **Admin Dashboard (`/admin/dashboard`):** Tailored for hospital systems administrators (Marcus Thorne) tracking Fluid Compute SLA (99.98%), active PACS WADO-RS gateways (42), KMS key rotations, and HIPAA Safe Harbor de-identification pipelines.
  - **Root Redirects:** `/patient` -> `/patient/dashboard`, `/doctor` -> `/doctor/dashboard`, `/admin` -> `/admin/dashboard`.

### 4.5. Policies & Legal System (`src/app/policies/` & `src/components/policies/`)
- Categorized left navigation sidebar based on reference layout:
  - **User Agreements:** Terms of Service (`/policies/terms`), Terms of Clinical Use (`/policies/clinical-terms`).
  - **Privacy and Data Protection:** Privacy Policy (`/policies/privacy`), Cookies Policy (`/policies/cookies`), HIPAA Privacy Standards (`/policies/hipaa`).
  - **Compliance & Security:** Security & Access Controls (`/policies/security`).
- `/policies`: Clean redirect to `/policies/privacy`.
- Direct links configured from Sign Up page checkbox:
  - "HIPAA Privacy Standards" -> [`/policies/hipaa`](/policies/hipaa)
  - "Terms of Clinical Use" -> [`/policies/clinical-terms`](/policies/clinical-terms)
- Components:
  - [`policyNavData.ts`](src/components/policies/policyNavData.ts): Single source of truth for categories, routes, titles, descriptions.
  - [`PolicySidebar.tsx`](src/components/policies/PolicySidebar.tsx): Sticky sidebar with dynamic active route indicator.
  - [`PolicyHeader.tsx`](src/components/policies/PolicyHeader.tsx): Top header with floating transparent logo, compliance telemetry pill, and mobile drawer.
  - [`PolicyDocument.tsx`](src/components/policies/PolicyDocument.tsx): Reusable document renderer with breadcrumbs (`Legal Notes > [Title]`), numbered sections, print, copy link, and dynamic copyright.
  - [`layout.tsx`](src/app/policies/layout.tsx): Shared Apple Liquid Glass layout with fluid mesh backdrop and responsive 12-column grid.

### 4.4. Reusable Component Library (`src/components/auth/`)
- [`AuthLayout.tsx`](src/components/auth/AuthLayout.tsx): Master Apple Liquid Glass split layout with live quote testimonial and auto-updating copyright footer.
- [`AuthInput.tsx`](src/components/auth/AuthInput.tsx): Translucent liquid glass input with left icon and password show/hide toggle.
- [`AuthButton.tsx`](src/components/auth/AuthButton.tsx): Specular emerald gradient action button with loading spinner.
- [`AuthRoleSelector.tsx`](src/components/auth/AuthRoleSelector.tsx): Segmented liquid glass pill switcher.
- [`SocialAuthButtons.tsx`](src/components/auth/SocialAuthButtons.tsx): Frosted glass SSO buttons.
- [`VerificationCodeInput.tsx`](src/components/auth/VerificationCodeInput.tsx): 6-box alphanumeric code component.
- [`AuthIllustration.tsx`](src/components/auth/AuthIllustration.tsx): Architectural and clinical imaging line-art vector using `#373435`, `#009966`, and `#ED3237`.
- [`index.ts`](src/components/auth/index.ts): Barrel export for easy imports.

### 4.4. Python FastAPI Backend (`api/index.py`)
- Automatic OpenAPI / Swagger UI at `/api/py/docs`.
- `GET /api/py/health`: System health and Python runtime info.
- `GET /api/py/hello`: Connection and framework verification.
- `POST /api/py/echo`: Pydantic payload transformation and verification endpoint.
- Dependencies: Listed in [`requirements.txt`](requirements.txt) (`fastapi>=0.115.0`, `uvicorn>=0.30.0`, `pydantic>=2.0.0`).

### 4.5. Vercel Deployment Architecture
- [`vercel.json`](vercel.json): Serverless rewrite mapping `/api/py/:path*` to `api/index.py`.
- [`next.config.ts`](next.config.ts): Rewrites proxying `/api/py/:path*` to `http://127.0.0.1:8000/api/py/:path*` in development, and `/api/index.py` in production.
- [`.vercelignore`](.vercelignore): Excludes virtual environments (`.venv`), Python cache, and logs from deployment bundles.
- [`public/logo/`](public/logo/): Contains `logo.svg` and `favicon.ico` configured in `src/app/layout.tsx`.

---

## 5. Developer & AI Agent Working Instructions

Whenever extending, modifying, or creating features in this project:
1. **Always read this file first** to maintain stylistic, architectural, and behavioral consistency.
2. **Never change the primary colors** away from `#009966`, `#ED3237`, and `#373435`.
3. **Never apply a background box to the logo**.
4. **Preserve the Apple Liquid Glass aesthetic** (frosted translucent backgrounds, specular top borders, soft colored shadows).
5. **Always test builds** using `npm run build` to verify TypeScript types, Next.js routing, and serverless compatibility before concluding work.
