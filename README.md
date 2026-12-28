# SpecZero v2.0 — Pre-Owned Computer Hardware E-Commerce Storefront

[![Deploy SpecZero to GitHub Pages](https://github.com/ShashankJha-2003/SpecZero/actions/workflows/deploy.yml/badge.svg)](https://github.com/ShashankJha-2003/SpecZero/actions/workflows/deploy.yml)

**Live Website (GitHub Pages):** https://shashankjha-2003.github.io/SpecZero/  
**Repository:** https://github.com/ShashankJha-2003/SpecZero

A modern, responsive customer-facing e-commerce web application built with **React 19**, **Vite 6**, **Tailwind CSS v4**, and **Three.js** for browsing and purchasing bench-tested second-hand and refurbished computers, components, and accessories in India (`INR ₹`).

> **Deployment Mode Notice:** The current GitHub Pages deployment operates with `VITE_USE_MOCK_API=true` (isolated frontend preview mode) while the centralized Node.js + Express + MongoDB backend is developed and hosted separately by the backend team. See [Current Limitations](#15-current-limitations) and [Backend Integration Readiness](#14-backend-integration-readiness).

---

## 1. Project Overview & System Scope

This repository contains the **Customer Website & Frontend Module (Member 1)** of the **Second-Hand Computer Products E-Commerce & CRM System** — a six-member collaborative full-stack project composed of:

- **Customer Website & Frontend (this repository — Member 1):** Customer-facing storefront featuring interactive 3D hardware galleries, category/catalogue browsing, specification & condition filtering, product detail reports, shopping cart, wishlist, customer authentication, account/profile/order management, and checkout UI.
- **Central Backend, Database & Admin CRM Dashboard (separate team modules — Members 2–6):** Shared Node.js + Express + MongoDB REST APIs, inventory management, lead/CRM workflows, order fulfillment, and administrative dashboards.

> **Important Scope Boundary:** This repository implements **only the customer-facing frontend**. It does not claim to implement the complete CRM platform, live inventory management system, server-side database, or real payment processing backend.

---

## 2. What's New in SpecZero v2.0

### Refined Visual Design System
- **Monochrome Industrial Dark Atmosphere:** Full-page scroll-responsive **Carbon Black (`#08090B`)** and **Dark Grey (`#24262B`)** gradient backdrop powered by passive rAF-throttled scroll progress without React state thrashing.
- **Finalized Typography & Zero-CLS Loading:** **Sora** (headings & product titles) paired with **Inter** (body copy, specifications, navigation, and controls), backed by calibrated fallback `@font-face` metrics (`Sora Fallback` / `Inter Fallback`) to ensure identical initial and refreshed layout proportions.
- **Refined Text & Hybrid Navbar Palette:** High-contrast typography hierarchy (`#F5F6FA`, `#E8ECF4`, `#B8C0CC`, `#929BAA`, `#737D8D`) with Electric Blue (`#3984FF`) and Cyan (`#20C5E8`) accents, Carbon Black glass navbar (`#303744` border), electric-blue gradient Sign In CTA, and scroll-aware hide-on-scroll-down / reveal-on-scroll-up behavior.
- **Unboxed Floating Product Showcases:** Removed boxed card clutter across `/products`, `/categories`, `/wishlist`, and product detail shelves using transparent studio hardware cutouts with ambient depth lighting.
- **Four Distinct Homepage Informational Sections (Zero Repetitive Cards):**
  1. **Tested Before Listing — Floating Feature Strip:** Open 4-column horizontal highlight strip with unboxed cyan-illuminated Lucide icons and thin vertical gradient separators.
  2. **Why Buy from SpecZero — Asymmetric Editorial Layout:** Sticky editorial left column with unboxed CTA paired against 5 numbered hairline-divided value rows (`01`–`05`).
  3. **How It Works — Animated Process Timeline:** Scroll-aware continuous horizontal timeline (vertical on mobile/tablet) with progressive blue-to-cyan rail illumination and sequential step node highlights.
  4. **Condition Grading & Buying Guide — Interactive Condition Spectrum:** Open 3-column **Grade A (Green) / Grade B (Blue) / Grade C (Amber)** comparison beneath a continuous spectrum rail with hover column illumination and a full-width horizontal compatibility support band.
- **Bidirectional Reversible Scroll-Reveal Motion:** Text sections, the process timeline, and all 3D hardware galleries reveal smoothly on downward scroll, cleanly reverse on upward scroll, and re-reveal smoothly when scrolling down again (while respecting `prefers-reduced-motion`).

---

## 3. Interactive 3D Hardware Galleries

All three homepage showcase sections (**Shop by Category**, **Featured Picks**, and **Just Added**) feature genuine **Three.js WebGL** interactive 3D hardware showcases (`src/components/three/CircularProductGallery3D.jsx`):

- **Circular 3D Product Rotation:** Hardware models orbit along a genuine 3D circular path with depth-proportional scaling, smooth atmospheric opacity falloff (active hero remains 100% opaque for crisp Z-buffer sorting), `ACESFilmicToneMapping`, `RoomEnvironment` studio reflections, restrained blue/cyan rim lighting, and soft contact shadows.
- **Automatic Rotation & Smart Pause/Resume:** Advances smoothly every **3.5 seconds** (`1.05s` cubic ease-in-out orbital transition), automatically pauses while a user interacts or drags a model, resumes cleanly `2.2s` after interaction ends, and pauses WebGL rendering automatically when off-screen (`IntersectionObserver`) or when the browser tab is hidden.
- **Individual 360° Product Inspection:** Supports smooth 360° mouse drag and mobile touch drag (`touch-action: pan-y`) with momentum inertia independently of carousel rotation, plus raycast click-to-focus on orbiting models and click-to-open on the active model.
- **Synchronized Product/Category Names:** Minimal uncluttered display showing only the 3D hardware object, synchronized directional sliding title, and minimal prev/next/dot controls.
- **Section-Specific Composition & Graceful Fallback:** Tailored camera, orbital radii, and scale curves per section (`categories` 7-item ring, `featured` 4 flagship systems, `recent` 4 compact items), async `three-vendor` code splitting, `prefers-reduced-motion` support, and a clean static preview fallback when WebGL is unavailable.

---

## 4. Customer-Facing Features

### Implemented Frontend Modules
- **Homepage (`/`):** Hero hardware composition with reversible CTA buttons, Floating Feature Strip, 3D Shop by Category, 3D Featured Picks, Asymmetric Editorial Why SpecZero, Promotional Banner, 3D Just Added, Animated Process Timeline, Interactive Condition Spectrum, Support Band, and Newsletter form.
- **Product Catalogue & Categories (`/products`, `/categories`):** 7 hardware categories with subcategories, debounced multi-field search (`?q=`), category-specific specification filters (CPU, RAM, Storage, GPU, Panel, DDR, Interface), price range slider, brand/condition/availability filters, sorting, pagination, and shareable URL query state.
- **Product Details (`/products/:id`):** Multi-angle image gallery with zoom and fullscreen lightbox, dynamic category-specific specification table, itemized Grade A/B/C physical condition report, stock-validated purchase controls, related products, and recently viewed items.
- **Shopping Cart & Wishlist (`/cart`, `/wishlist`):** Centralized React Context state persisted in `localStorage`, stock-limit validation, Save for Later / Move to Cart flows, dynamic INR Order Summary, and live navbar badge counts.
- **Customer Authentication & Account Dashboard (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/account`, `/profile`, `/orders`):** Client-side validation with password strength indicator, protected/guest route guards, guest-to-account cart & wishlist merging, editable profile, saved Indian shipping addresses, order history, and security controls.
- **Checkout & Store Info (`/checkout`, `/about`, `/contact`):** Multi-step Indian address validation (6-digit PIN code), Order Summary, demo order confirmation screen, About Us overview, and Contact/Enquiry form.

### Demo Mode vs. Backend-Dependent Features
- **Standalone Frontend Demo Mode (`VITE_USE_MOCK_API=true`):** Enables full end-to-end storefront walkthroughs on static GitHub Pages hosting using isolated mock adapters (`src/mocks/`).
  - **Demo Account:** `demo@speczero.in` / `SpecZero#2026` (one-click **Fill Demo Login** on `/login`; verified in volatile memory via Web Crypto SHA-256 and never persisted as plaintext in `localStorage`).
- **Requires Live Backend (`VITE_USE_MOCK_API=false`):** Multi-device persistent accounts, server-issued JWT/HTTP-only cookie sessions, real-time MongoDB inventory & stock locking, live order creation & courier tracking, email password-reset token delivery, and real online payment gateway processing.

---

## 5. Responsive Design

Verified read-only across **11 desktop, laptop, tablet, and mobile viewports** with `0px` horizontal overflow, accessible touch controls, and responsive 3D stage/orbit adaptation:

- **Desktop:** `1920 × 1080`, `1536 × 864`, `1440 × 900`, `1366 × 768`, `1280 × 720`
- **Tablet:** `1024 × 768`, `768 × 1024`
- **Mobile:** `430 × 932`, `390 × 844`, `375 × 812`, `360 × 800`

---

## 6. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **UI Framework** | React 19 (JavaScript ES6+) |
| **3D Graphics** | Three.js `0.188.0` (`WebGLRenderer`, PBR materials, `RoomEnvironment`, `GLTFLoader`) |
| **Build Tool** | Vite 6 (`@vitejs/plugin-react`, route-level lazy loading & `three-vendor` chunking) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + custom design tokens (`src/index.css`) |
| **Routing** | React Router DOM v7 (`BrowserRouter` + GitHub Pages SPA fallback) |
| **HTTP Client** | Axios (`src/services/apiClient.js` with interceptors & timeout handling) |
| **Icons & Notifications** | Lucide React (consistent `1.75` stroke weight), React Hot Toast |
| **Code Quality** | ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |
| **CI/CD & Hosting** | GitHub Actions (`actions/deploy-pages@v4`) → GitHub Pages |

---

## 7. Project Structure

```text
second-hand-computer-store/
├── .github/
│   └── workflows/
│       └── deploy.yml                   # Automated GitHub Pages CI/CD workflow
├── docs/
│   └── screenshots/                     # Reference UI screenshots
├── public/
│   ├── 404.html                         # GitHub Pages SPA deep-link redirect handler
│   ├── robots.txt                       # Crawler directives
│   └── speczero-logo.png                # High-contrast SpecZero favicon
├── src/
│   ├── assets/
│   │   ├── images/cutouts/              # Transparent WebP hardware cutouts for floating cards
│   │   └── images/photos/               # Studio hardware imagery & SpecZero logo video
│   ├── components/
│   │   ├── auth/                        # AuthShell, PasswordStrengthMeter
│   │   ├── cart/                        # CartItemCard, OrderSummaryCard, EmptyCartState, WishlistItemCard
│   │   ├── category/                    # CategoryCard, CategoryIcon, CategoryImage
│   │   ├── common/                      # Button, ConditionBadge, Modal, Pagination, Reveal, SectionHeading
│   │   ├── feedback/                    # ErrorBoundary, ToastProvider, Skeletons, Empty/Error states
│   │   ├── forms/                       # Input, PasswordInput, SearchInput, SelectDropdown, Checkbox
│   │   ├── layout/                      # ScrollBackdrop, Footer, CustomCursor
│   │   ├── navigation/                  # Navbar, NavLinks, Logo, MobileMenu, Search/Cart/Wishlist/Account
│   │   ├── product/                     # ProductCard, Gallery, TechnicalSpecsTable, ConditionReportCard, Filters
│   │   └── three/                       # Three.js 3D Showroom Engine
│   │       ├── CircularProductGallery3D.jsx  # Circular 3D orbit, 360° drag, reversible reveal, WebGL fallback
│   │       ├── hardwareModels.js             # Procedural PBR 3D hardware builders & GPU disposal
│   │       └── modelRegistry.js              # GLTFLoader cache, unit normalization, AUTHENTIC_GLB_MODELS
│   ├── constants/                       # Brand config, categories, conditions, design tokens, env, routes
│   ├── context/                         # AuthContext, CartContext, WishlistContext
│   ├── hooks/                           # useInView (reversible scroll), useScrollProgress, useReversibleButtonPair, etc.
│   ├── layouts/                         # AppLayout (Navbar, scoped Suspense Outlet, Footer)
│   ├── mocks/                           # Isolated frontend demo datasets (catalogue & homepage data)
│   ├── pages/                           # Home, Products, ProductDetails, Categories, Cart, Wishlist,
│   │                                    # Checkout, Login, Register, Auth, Account, About, Contact, NotFound
│   ├── routes/                          # AppRoutes (lazy routes), ProtectedRoute, GuestRoute
│   ├── services/                        # apiClient, auth, product, category, cart, wishlist, account, order, home
│   ├── utils/                           # INR formatting, auth validation, cart pricing, catalogue filters, floatingStageConfig
│   ├── App.jsx                          # Root providers + basename-aware BrowserRouter
│   ├── main.jsx                         # Application entry point
│   └── index.css                        # Theme tokens, typography, scroll-backdrop & motion system
├── .env.example                         # Environment variable template
├── .gitignore                           # Git exclusion rules
├── eslint.config.js                     # ESLint configuration
├── index.html                           # HTML shell + GitHub Pages SPA route restore script
├── package.json                         # Dependencies and npm scripts
├── vite.config.js                       # Vite config (dynamic base path, vendor chunks, 404.html sync)
└── README.md                            # Project documentation
```

---

## 8. Installation & Local Development

### Prerequisites
- **Node.js** `v18+` (recommended `v20 LTS`)
- **npm** `v9+`
- **Git**

### Setup
```bash
git clone https://github.com/ShashankJha-2003/SpecZero.git
cd SpecZero
npm install
```

Create your local environment file from the safe template:
```bash
# macOS / Linux / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Start the local development server:
```bash
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with Hot Module Replacement |
| `npm run lint` | Run ESLint static analysis across all source files |
| `npm run build` | Build minified, code-split production bundle into `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |

---

## 9. Environment Configuration

All frontend environment variables use Vite's `VITE_` prefix (see [`.env.example`](./.env.example)):

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api/v1` | Central Express backend REST API base URL |
| `VITE_USE_MOCK_API` | `true` | `true` for static demo mode; `false` for live backend REST API calls |
| `VITE_API_WITH_CREDENTIALS` | `false` | Set `true` only if backend auth uses cross-origin HTTP-only cookies |
| `VITE_BASE_PATH` | `/` | Public base path (`/SpecZero/` on GitHub Pages project site) |
| `VITE_APP_NAME` | `SpecZero` | Brand display name |
| `VITE_APP_TAGLINE` | `Bench-Tested Computers & Components` | Brand tagline |
| `VITE_CURRENCY_CODE` | `INR` | Currency ISO code |
| `VITE_CURRENCY_LOCALE` | `en-IN` | Locale used by `Intl.NumberFormat` |
| `VITE_ESTIMATED_SHIPPING_INR` | `0` | Optional shipping estimate placeholder (`0` = calculated at checkout) |
| `VITE_ESTIMATED_TAX_RATE_PERCENT` | `0` | Optional tax estimate placeholder (`0` = calculated at checkout) |

> **Security Notice:** Never commit `.env` files, private API keys, JWT secrets, or database credentials. All `VITE_*` variables are bundled into client-side JavaScript.

---

## 10. Production Build Verification

### Standard Root Build (`/`):
```bash
npm run lint
npm run build
npm run preview
```

### GitHub Pages Subpath Build (`/SpecZero/`):
```powershell
# Windows PowerShell
$env:VITE_BASE_PATH = "/SpecZero/"
npm run build
npx vite preview
```
```bash
# macOS / Linux / Git Bash
VITE_BASE_PATH="/SpecZero/" npm run build
VITE_BASE_PATH="/SpecZero/" npx vite preview
```

During `npm run build`, [vite.config.js](./vite.config.js) automatically:
1. Prefixes all bundled JS, CSS, image, video, and favicon paths with `VITE_BASE_PATH`.
2. Splits Three.js into a dedicated async `three-vendor` chunk so initial page load stays fast.
3. Syncs `pathSegmentsToKeep` in `dist/404.html` to match the base path segment depth.
4. Writes `dist/.nojekyll` so GitHub Pages serves static assets verbatim.

---

## 11. GitHub Pages Deployment Workflow

Automated deployment runs via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on every push to `main` (or manual `workflow_dispatch`):

1. Checks out `main` and installs dependencies via `npm ci` on Node.js 20.
2. Runs `npm run lint` to block builds with lint errors.
3. Resolves `VITE_BASE_PATH` automatically (`/SpecZero/` for the project Pages site).
4. Runs `npm run build` and verifies `dist/index.html`, `dist/404.html`, and `dist/.nojekyll`.
5. Uploads the Pages artifact (`actions/upload-pages-artifact@v3`) and deploys via `actions/deploy-pages@v4` to https://shashankjha-2003.github.io/SpecZero/.

### SPA Routing on GitHub Pages
Direct visits or refreshes on nested routes (`/products`, `/products/:id`, `/categories`, `/cart`, `/wishlist`, `/login`, `/register`, `/account`, `/checkout`, `/about`, `/contact`) hit `dist/404.html`, which encodes the path, query string, and hash back to the site base, where `index.html` restores the original URL via `window.history.replaceState` before React mounts `<BrowserRouter basename={import.meta.env.BASE_URL}>`.

---

## 12. 3D Asset Provenance, Credits & Licences

- **No External Third-Party 3D Models Bundled:** All 3D hardware models currently displayed in **Shop by Category**, **Featured Picks**, and **Just Added** are **original procedural Three.js PBR 3D models** authored directly in [`src/components/three/hardwareModels.js`](./src/components/three/hardwareModels.js) with procedurally generated `CanvasTexture` surfaces. Zero third-party `.glb`/`.gltf` files are redistributed, avoiding external model licensing restrictions.
- **Three.js Engine:** Powered by [`three`](https://threejs.org/) (`0.188.0`), distributed under the **MIT License**.
- **Drop-In OEM `.glb`/`.gltf` Support:** [`src/components/three/modelRegistry.js`](./src/components/three/modelRegistry.js) includes a lazy `GLTFLoader` with scene caching (`Map`) and automatic unit-scale normalization. When manufacturer-authentic `.glb` assets with redistribution rights are acquired, register their paths in `AUTHENTIC_GLB_MODELS` or return `product.modelUrl` from the backend API.

---

## 13. Screenshots (SpecZero v2.0)

### Desktop — Homepage Hero & Floating Feature Strip (`1440 × 900`)
![SpecZero v2.0 Desktop Homepage](./docs/screenshots/desktop-home.png)

### Desktop — Interactive 3D Floating Product Gallery (`1440 × 900`)
![SpecZero v2.0 Interactive 3D Hardware Gallery](./docs/screenshots/desktop-3d-gallery.png)

### Desktop — Interactive Condition Spectrum & Support Band (`1440 × 900`)
![SpecZero v2.0 Interactive Condition Spectrum](./docs/screenshots/desktop-condition-spectrum.png)

### Desktop — Product Catalogue & Unboxed Floating Showcases (`1440 × 900`)
![SpecZero v2.0 Desktop Product Catalogue](./docs/screenshots/desktop-products.png)

### Mobile — Homepage & 3D Category Gallery (`390 × 844`)
<p align="left">
  <img src="./docs/screenshots/mobile-home.png" alt="SpecZero v2.0 Mobile Homepage" width="320" />
  &nbsp;&nbsp;
  <img src="./docs/screenshots/mobile-3d-gallery.png" alt="SpecZero v2.0 Mobile 3D Category Gallery" width="320" />
</p>

---

## 14. Backend Integration Readiness

GitHub Pages serves static frontend assets only and cannot run Node.js, Express, or MongoDB. When the backend API is hosted separately (e.g., Render, Railway, AWS, or VPS):

1. Configure repository variables under **Settings → Secrets and variables → Actions → Variables**:
   - `VITE_API_BASE_URL` = `https://your-backend-api.com/api/v1`
   - `VITE_USE_MOCK_API` = `false`
   - `VITE_API_WITH_CREDENTIALS` = `true` *(only if using HTTP-only cookie sessions)*
2. Allow the GitHub Pages origin (`https://shashankjha-2003.github.io`) in Express CORS configuration (`GET, POST, PUT, PATCH, DELETE, OPTIONS`; headers `Content-Type, Authorization`).
3. Implement expected `/api/v1` REST endpoints consumed by `src/services/`:
   - **Auth:** `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `POST /auth/forgot-password`, `GET /auth/reset-password/verify`, `POST /auth/reset-password`, `POST /auth/change-password`
   - **Catalogue:** `GET /products`, `GET /products/:id`, `GET /categories`
   - **Account & Cart:** `GET/PUT /customers/profile`, `GET/POST/PUT/DELETE /cart`
   - **Orders & Leads:** `POST/GET /orders`, `GET /orders/:id`, `POST /leads`

---

## 15. Current Limitations

- **Procedural 3D Models (No OEM CAD Scans Yet):** All 15 homepage 3D showcase slots (7 categories + 4 Featured Picks + 4 Just Added) currently render original procedural PBR 3D representations (`isAuthenticGlb: false`) rather than manufacturer-exact CAD `.glb` scans.
- **Static Hosting & Demo Mode (`VITE_USE_MOCK_API=true`):** Catalogue inventory, demo login (`demo@speczero.in`), cart/wishlist persistence, saved addresses, and preview orders operate locally in the browser until linked to the external backend.
- **No Live Payment Gateway or Email Delivery:** Demo checkout records local preview orders only; real payments (Razorpay/UPI/cards) and server-side email notifications (password reset / order receipts) require the backend services.
- **Admin CRM & Inventory Modules Out of Scope:** Administrative CRM, inventory management, and fulfillment modules are built by separate team members outside this repository.

---

## 16. Contributors

- **Member 1 — Customer Website & Frontend Development:** SpecZero v2.0 storefront architecture, visual design system, Three.js interactive 3D hardware galleries, product catalogue, cart/wishlist, customer auth/account, checkout interface, and GitHub Pages CI/CD.
- **Members 2–6 — Backend API, Database & Admin CRM Modules:** Maintained in their respective project repositories/modules.
