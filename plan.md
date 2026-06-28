# Plan: 'Off Shelf Tailor' Web App

Build a frontend-only web application for an "Off Shelf Tailor" service. This app allows users to browse pre-designed clothing items (off-the-shelf) and request custom alterations or tailored fits.

## Scope Summary
- **Landing Page**: Professional, high-end fashion aesthetic.
- **Product Catalog**: Displaying standard items available for tailoring.
- **Customization Workflow**: Selection of sizes, fabric options (visual), and specific alteration requests (e.g., hem length, sleeve adjustments).
- **Measurement Guide/Input**: UI for users to provide their body measurements.
- **Cart/Checkout**: Summary of selected items and requested alterations (simulated, no real payments).
- **Client-Side Persistence**: Using `localStorage` to persist the cart and user measurements.

## Non-Goals
- Real payment processing (Stripe/PayPal integration).
- Backend database or user accounts (Supabase/Postgres).
- Real-time chat with a tailor.

## Assumptions
- The app will use Shadcn UI components (already present in `src/components/ui`).
- Images will use placeholders or high-quality Unsplash URLs.
- The user is looking for a boutique, premium experience.

## Affected Areas
- **Frontend**: All UI components, state management (React `useState`/`useContext`), and `localStorage` integration.
- **Navigation**: React Router for multi-page feel (Home, Gallery, Product Detail, Cart).

---

## Phases

### Phase 1: Setup & Navigation
- Install `lucide-react` (icons) and `framer-motion` (animations).
- Setup React Router with basic routes: `/`, `/gallery`, `/product/:id`, `/cart`.
- Create a shared `Navbar` and `Footer`.
- **Owner**: `frontend_engineer`

### Phase 2: Design System & Landing Page
- Implement the Hero section with a "Premium Tailoring" vibe.
- Featured collections section.
- "How it Works" section (Off-shelf -> Alterations -> Delivery).
- **Owner**: `frontend_engineer`

### Phase 3: Product Gallery & Details
- Build a catalog page with filtering (Men, Women, Fabric type).
- Create the Product Detail page featuring:
    - High-quality image display.
    - Size selection.
    - **Tailoring Options Accordion**: Hemming, Waist adjustment, Sleeve shortening.
- **Owner**: `frontend_engineer`

### Phase 4: Measurement Tool & Cart
- Measurement Input Form (Neck, Chest, Waist, Inseam, etc.) with visual tooltips/guides.
- Cart logic: Calculate total based on base price + alteration fees.
- Persist cart and measurements to `localStorage`.
- **Owner**: `frontend_engineer`

### Phase 5: Final Polish & UX
- Add Framer Motion transitions between pages.
- Ensure responsive design for mobile (essential for users measuring themselves).
- Fix any CSS inconsistencies.
- **Owner**: `quick_fix_engineer`

---

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup routing, layout, and core product pages.
2. quick_fix_engineer — Final styling tweaks and responsiveness.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
    - Install `lucide-react`, `framer-motion`, and `react-router-dom`.
    - Create a modern, high-fashion UI using the existing Shadcn components.
    - Implement the "Tailoring" customization logic where users can add specific alterations to items.
    - Build a "Measurement Profile" form that saves to `localStorage`.
- **Files:**
    - `src/App.tsx`: Routing setup.
    - `src/components/`: New components for Hero, ProductCard, MeasurementForm, etc.
    - `src/pages/`: Home, Gallery, ProductDetail, Cart.
- **Depends on:** none
- **Acceptance criteria:**
    - Functional navigation between at least 3 pages.
    - Product detail page allows selecting size AND adding specific tailoring requests.
    - Cart correctly displays items with their associated custom requests.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** 
    - Audit the UI for "luxury" feel (spacing, typography, transitions).
    - Ensure the measurement form is easy to use on mobile devices.
    - Fix any broken links or missing hover states.
- **Files:** `src/index.css`, various component files.
- **Depends on:** frontend_engineer
- **Acceptance criteria:**
    - Mobile-responsive measurement guide.
    - Smooth page transitions.
