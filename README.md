# SpecZero — Pre-Owned Computer Hardware E-Commerce Storefront

[![Deploy SpecZero to GitHub Pages](https://github.com/ShashankJha-2003/SpecZero/actions/workflows/deploy.yml/badge.svg)](https://github.com/ShashankJha-2003/SpecZero/actions/workflows/deploy.yml)

**Live Demo (GitHub Pages):** https://shashankjha-2003.github.io/SpecZero/  
**Repository:** https://github.com/ShashankJha-2003/SpecZero

A modern, responsive customer-facing e-commerce web application built with **React**, **Vite**, and **Tailwind CSS** for selling bench-tested second-hand and refurbished computers, components, and accessories in India (`INR ₹`).

> **Deployment Mode Notice:** The current GitHub Pages deployment runs with `VITE_USE_MOCK_API=true` (isolated frontend demo mode) while the central Node.js + Express + MongoDB backend is hosted separately. See [Current Limitations](#14-current-limitations) and [Backend Integration Requirements](#13-backend-integration-requirements).

---

## 1. Project Introduction

This repository contains the **Customer Website & Frontend Module (Member 1)** of the **Second-Hand Computer Products E-Commerce & CRM System** — a six-member collaborative full-stack project composed of:

- **Customer Website (this repository):** Public storefront for browsing hardware, comparing physical condition grades, managing cart/wishlist, customer authentication, profile/address management, and checkout.
- **Central Backend & Admin CRM Dashboard (separate team modules):** Shared Node.js + Express + MongoDB REST APIs, inventory management, order fulfillment, and CRM workflows.

The frontend is architected to run standalone in **Demo/Preview Mode** on static hosting (GitHub Pages) and switch seamlessly to live REST APIs once the central backend is deployed.

---

## 2. About SpecZero

**SpecZero** is a pre-owned computer hardware storefront designed around trust, clarity, and honest physical grading. Every listed unit — from business laptops and workstations to monitors, graphics cards, RAM, SSDs, and peripherals — clearly surfaces:

- Full brand, model, and category-specific technical specifications
- Transparent physical condition labels (**Excellent · Grade A**, **Good · Grade B**, **Fair · Grade C**) with visual badges and detailed component-level inspection reports
- Clear Indian Rupee (`₹` / `en-IN`) pricing and live stock availability indicators

---

## 3. Project Objectives

- Deliver a fast, accessible, mobile-first shopping experience tailored to pre-owned computer hardware.
- Make physical condition grading and technical specifications unmistakably clear on every product card and product detail view.
- Maintain a clean, modular React service layer (`src/services/`) ready to connect to the shared `/api/v1` Express + MongoDB backend without rewriting UI components.
- Support reliable zero-config automated deployment to **GitHub Pages** with full single-page application (SPA) deep-link routing.

---

## 4. Key Features

### Deployed Frontend Capabilities
- **Homepage & Interactive Navigation:** Full-page scroll-responsive navy-violet gradient system, animated SpecZero video emblem, interactive desktop navigation bar with active-route indicators, responsive mobile drawer, hero showcase, category browsing, featured/recently added hardware, buying guide, and newsletter form.
- **Product Catalogue & Category Browsing (`/products`, `/categories`):** 7 hardware categories with subcategories, debounced multi-field search, dynamic category-specific specification filters (CPU, RAM, Storage, GPU, Panel, DDR, Interface), price range slider, brand/condition/availability filters, sorting, pagination, and shareable URL query state.
- **Product Details (`/products/:id`):** Multi-angle image gallery with zoom and fullscreen lightbox, dynamic category-specific specification table, itemized physical condition report, stock-validated purchase controls, related items, and recently viewed history.
- **Shopping Cart & Wishlist (`/cart`, `/wishlist`):** Centralized Context state persisted in `localStorage`, stock-limit enforcement, Save for Later / Move to Cart flows, dynamic INR Order Summary, and live navbar count badges.
- **Customer Auth & Account Dashboard (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/account`, `/profile`, `/orders`):** Form validation with password strength indicator, protected/guest route guards, guest-to-account cart & wishlist merging, editable profile, saved shipping addresses, order history, and security controls.
- **Checkout & Information Pages (`/checkout`, `/about`, `/contact`):** Multi-step address validation (Indian 6-digit PIN code), order review, confirmation receipt screen, About Us overview, and Contact/Enquiry form.
- **Accessibility & Performance:** Route-level code splitting (`React.lazy`), immutable vendor chunking, `WebP` studio imagery, keyboard navigation, semantic landmarks, and full `prefers-reduced-motion` support.

### Demo Mode vs. Live Backend Status
- **Active in static GitHub Pages builds (`VITE_USE_MOCK_API=true`):** Isolated frontend mock adapters allow testing the complete browse → filter → cart → wishlist → login → account → checkout user journey without a live server.
- **Demo Credentials:** `demo@speczero.in` / `SpecZero#2026` (one-click **Fill Demo Login** on `/login`). Demo credentials are checked in volatile browser memory via Web Crypto SHA-256 and never stored in `localStorage`.
- **Requires Live Backend (`VITE_USE_MOCK_API=false`):** Persistent multi-device accounts, real server-side JWT/cookie authorization, live inventory synchronization, real order creation/tracking, email password reset delivery, and real payment gateway processing.

---

## 5. Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 (JavaScript ES6+) |
| **Build Tool** | Vite 6 (`@vitejs/plugin-react`, route-level code splitting) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens |
| **Routing** | React Router DOM v7 (`BrowserRouter` + GitHub Pages SPA fallback) |
| **HTTP Client** | Axios (`src/services/apiClient.js` with interceptors & timeout handling) |
| **Icons & Feedback** | Lucide React, React Hot Toast |
| **Linting** | ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |
| **CI/CD & Hosting** | GitHub Actions (`actions/deploy-pages@v4`) → GitHub Pages |

---

## 6. Screenshots

### Desktop — Homepage (`1440 × 900`)
![SpecZero Desktop Homepage](./docs/screenshots/desktop-home.png)

### Desktop — Product Catalogue (`1440 × 900`)
![SpecZero Desktop Product Catalogue](./docs/screenshots/desktop-products.png)

### Mobile — Homepage (`390 × 844`)
<p align="left">
  <img src="./docs/screenshots/mobile-home.png" alt="SpecZero Mobile Homepage" width="320" />
</p>

---

## 7. Folder Structure

```text
second-hand-computer-store/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages CI/CD workflow
├── docs/
│   └── screenshots/                # Desktop & mobile UI screenshots for docs
├── public/
│   ├── 404.html                    # GitHub Pages SPA deep-link redirect handler
│   ├── robots.txt                  # Crawler rules
│   └── speczero-logo.png           # High-contrast SpecZero favicon
├── src/
│   ├── assets/                     # Optimized WebP cutouts, product photos & video logo
│   ├── components/
│   │   ├── auth/                   # AuthShell, PasswordStrengthMeter
│   │   ├── cart/                   # CartItemRow, OrderSummary, EmptyCartState, WishlistItemCard
│   │   ├── category/               # Reusable CategoryCard
│   │   ├── common/                 # Button, ConditionBadge, Logo, Modal, Reveal, AppleParallax
│   │   ├── feedback/               # ErrorBoundary, ToastProvider, Spinner, Skeletons, Empty/Error
│   │   ├── forms/                  # Text/Email/Password/Search inputs, Select, Checkbox, Radio
│   │   ├── layout/                 # PageContainer, ScrollGradientBackdrop, CustomCursor
│   │   ├── navigation/             # Navbar, NavLinks, SearchModal, Cart/Wishlist/Account controls, Footer
│   │   └── product/                # ProductCard, Gallery, SpecsTable, ConditionReport, Filters, Pagination
│   ├── constants/                  # Brand config, design tokens, env config, route constants
│   ├── context/                    # AuthContext, CartContext, WishlistContext
│   ├── hooks/                      # useInView, useScrollProgress, useDebounce, useRecentlyViewed
│   ├── layouts/                    # AppLayout (Navbar, scoped Suspense Outlet, Footer)
│   ├── mocks/                      # Isolated development datasets (catalogue & homepage data)
│   ├── pages/                      # Home, Products, ProductDetails, Categories, Cart, Wishlist,
│   │                               # Checkout, Login, Register, Auth, Account, About, Contact, NotFound
│   ├── routes/                     # AppRoutes (lazy routes), ProtectedRoute, GuestRoute
│   ├── services/                   # apiClient, auth, product, category, cart, wishlist, account, order, home
│   ├── utils/                      # INR currency formatting, auth validation, cart pricing, catalogue filters
│   ├── App.jsx                     # Root providers + BrowserRouter (basename-aware)
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Theme tokens, glass surfaces, typography, and motion system
├── .env.example                    # Safe environment variable template
├── .gitignore                      # Git exclusion rules
├── eslint.config.js                # ESLint configuration
├── index.html                      # HTML shell + GitHub Pages SPA route restore script
├── package.json                    # Dependencies and npm scripts
├── vite.config.js                  # Vite config with dynamic base path & 404.html segment sync
└── README.md                       # Project documentation
```

---

## 8. Installation Instructions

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

Create your local environment file from the template:
```bash
# macOS / Linux / Git Bash
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

---

## 9. Local Development Instructions

Start the Vite development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite dev server with Hot Module Replacement |
| `npm run lint` | Run ESLint static checks across all source files |
| `npm run build` | Build minified, code-split production assets into `dist/` |
| `npm run preview` | Preview the built `dist/` bundle locally |

---

## 10. Environment Configuration

All frontend environment variables use Vite's `VITE_` prefix (see [`.env.example`](./.env.example)):

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api/v1` | Central Express backend REST API base URL |
| `VITE_USE_MOCK_API` | `true` | `true` for standalone demo mode; `false` for live backend API calls |
| `VITE_API_WITH_CREDENTIALS` | `false` | Set `true` only if backend auth uses cross-origin HTTP-only cookies |
| `VITE_BASE_PATH` | `/` | Public base path (`/<repo-name>/` on GitHub Pages project sites) |
| `VITE_APP_NAME` | `SpecZero` | Brand display name |
| `VITE_APP_TAGLINE` | `Bench-Tested Computers & Components` | Brand tagline |
| `VITE_CURRENCY_CODE` | `INR` | Currency ISO code |
| `VITE_CURRENCY_LOCALE` | `en-IN` | Locale used by `Intl.NumberFormat` |
| `VITE_ESTIMATED_SHIPPING_INR` | `0` | Optional shipping estimate placeholder (`0` = calculated at checkout) |
| `VITE_ESTIMATED_TAX_RATE_PERCENT` | `0` | Optional tax estimate placeholder (`0` = calculated at checkout) |

> **Security Notice:** Never commit `.env` files, private API keys, JWT signing secrets, or database credentials. All `VITE_*` variables are embedded into public client-side JavaScript bundles.

---

## 11. Production Build Instructions

### Standard Root Build (`/`):
```bash
npm run lint
npm run build
npm run preview
```

### GitHub Pages Project Subpath Build (`/<repo-name>/`):
```powershell
# Windows PowerShell
$env:VITE_BASE_PATH = "/<your-repo-name>/"
npm run build
```
```bash
# macOS / Linux / Git Bash
VITE_BASE_PATH="/<your-repo-name>/" npm run build
```

During `npm run build`, `vite.config.js` automatically:
1. Prefixes all bundled JS, CSS, image, video, and favicon paths with `VITE_BASE_PATH`.
2. Syncs `pathSegmentsToKeep` inside `dist/404.html` to match the exact base path depth.
3. Generates `dist/.nojekyll` so GitHub Pages serves static assets verbatim.

---

## 12. GitHub Pages Deployment

This project includes an automated official GitHub Pages deployment workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

### One-Time Repository Setup on GitHub
1. Push this repository to GitHub with `main` as the primary branch.
2. Open your repository on GitHub and navigate to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. *(Optional — when connecting a live backend)* Navigate to **Settings → Secrets and variables → Actions → Variables** and add:
   - `VITE_API_BASE_URL` = `https://your-backend-api.com/api/v1`
   - `VITE_USE_MOCK_API` = `false`
   - `VITE_API_WITH_CREDENTIALS` = `true` *(only if using cookie sessions)*
   - `VITE_BASE_PATH` = `/` *(only if using a custom root domain)*
5. Push to `main` (or trigger **Actions → Deploy SpecZero to GitHub Pages → Run workflow**).
6. Once the workflow succeeds, GitHub Actions displays your live GitHub Pages URL under the `deploy` job.

### SPA Routing Compatibility
GitHub Pages serves static files and does not provide server-side rewrites. To preserve clean `BrowserRouter` URLs (`/products`, `/products/:id`, `/cart`, `/wishlist`, `/login`, `/register`, `/account`, `/checkout`):
- Direct hits or page refreshes on nested routes load `dist/404.html`, which preserves the route path, query parameters, and hash fragment and redirects to the app base.
- `index.html` restores the original URL via `window.history.replaceState` before React mounts `<BrowserRouter basename={import.meta.env.BASE_URL}>`.

---

## 13. Backend Integration Requirements

GitHub Pages hosts **static frontend assets only** and cannot execute Node.js, Express, or MongoDB. When the team's backend is deployed separately (e.g., Render, Railway, AWS, or VPS):

1. **Configure CORS on the Express backend** to allow the deployed GitHub Pages origin:
   - Origin: `https://<your-github-username>.github.io` (no trailing slash or subpath)
   - Allow required methods (`GET, POST, PUT, PATCH, DELETE, OPTIONS`) and headers (`Content-Type, Authorization`), plus `credentials: true` if using HTTP-only cookies.
2. **Expected REST API Contracts (`/api/v1`):**
   - **Authentication:** `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `POST /auth/forgot-password`, `GET /auth/reset-password/verify`, `POST /auth/reset-password`, `POST /auth/change-password`
   - **Products & Categories:** `GET /products`, `GET /products/:id`, `GET /categories`
   - **Customer Account & Cart:** `GET/PUT /customers/profile`, `GET/POST/PUT/DELETE /cart`
   - **Orders & Enquiries:** `POST/GET /orders`, `GET /orders/:id`, `POST /leads`
3. **Production Behavior:** When `VITE_USE_MOCK_API=false`, failed API requests surface clear error notifications and never silently fall back to mock data. Frontend route guards (`ProtectedRoute` / `GuestRoute`) are for UX only — the backend must enforce authentication and role-based access control on every protected endpoint.

---

## 14. Current Limitations

- **Static Hosting Only:** GitHub Pages serves static HTML/CSS/JS/media assets and cannot run Node.js, Express, or MongoDB server processes.
- **Mock API Mode Active (`VITE_USE_MOCK_API=true`):** Until the external backend API is deployed and linked via GitHub Actions repository variables (`VITE_API_BASE_URL` and `VITE_USE_MOCK_API=false`), catalogue data, demo sign-in (`demo@speczero.in`), cart/wishlist persistence, saved addresses, and preview orders run locally in the browser rather than synchronizing with a live database.
- **No Live Payment Gateway:** Online card/UPI payment processing is not connected; demo checkout records local preview orders only and does not process real financial transactions.
- **No Server-Side Email Delivery:** Password reset and contact/newsletter confirmations operate in preview mode until connected to live backend endpoints.
- **Admin CRM Out of Scope:** Inventory management, CRM lead tracking, and order fulfillment dashboards belong to separate team modules.

---

## 15. Contributors

This project is part of a six-member collaborative system:

- **Member 1 — Customer Website & Frontend Development:** SpecZero React/Vite storefront architecture, UI/UX design system, product catalogue, cart/wishlist, customer auth/account, checkout interface, and GitHub Pages deployment.
- **Members 2–6 — Backend API, Database & Admin CRM Modules:** Maintained in their respective project repositories/modules. *(Team member names and GitHub profiles can be added here by the project lead.)*

---

## 16. Future Scope

- Connect live production Express + MongoDB REST APIs (`VITE_USE_MOCK_API=false`) once backend hosting is provisioned.
- Integrate backend-verified online payment gateways (Razorpay / UPI / Cards) once payment endpoints and webhooks are implemented.
- Enable verified customer reviews and live courier shipment tracking on `/orders` and `/products/:id`.
- Add automated end-to-end Playwright/Vitest test suites in CI alongside ESLint and Vite build checks.
- Configure a custom production domain with HTTPS via GitHub Pages DNS settings.
