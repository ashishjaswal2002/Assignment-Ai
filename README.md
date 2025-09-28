Vedalex.in Prototype — Modern E‑commerce with MLM Concept
========================================================

Overview
--------
- Local prototype of a clean, modern, and trustworthy e‑commerce experience targeting both 25+ and 40+ segments.
- Pages: `Home`, `Product List`, `Product Detail`, and `Checkout` using sample data.
- Includes product filters, clear CTAs, testimonials/reviews, and trust badges.
- Fully responsive across devices.

Setup
-----
- Prerequisites: Node.js `>=20.19` recommended.
- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Open: `http://localhost:5173/`

Project Structure
-----------------
- `src/pages/` — Home, ProductList, ProductDetail, Checkout
- `src/components/` — Navbar, Footer, Hero, ProductCard, CategoryFilters, Testimonials, TrustBadges
- `src/context/CartContext.jsx` — Cart state and actions
- `src/data/products.js` — Sample product dataset

Design Rationale
----------------
- Modern premium aesthetic: clean layouts, subtle shadows, ample white space, and a slate‑blue accent (`--primary`).
- Clear CTAs and guided shopping: hero “Shop Now”, visible cart, and straightforward navigation.
- Trust and credibility: testimonials, star ratings, and trust badges (“Secure Payments”, “Easy Returns”, “Authentic Products”).
- Filters and discoverability: category chips, search and sort for fast narrowing.
- Responsiveness: grid systems adapt at `960px` and `640px` breakpoints for comfortable browsing on mobile/tablet.
- Accessibility: semantic tags, sufficient contrast, and focus on readable typography.

MLM Considerations (Conceptual)
-------------------------------
- Placement for “Benefits/Join” CTA in navbar or hero (can be added as a future route).
- Account area for distributor dashboards (future scope), with performance metrics and referral links.

Deliverables
------------
- Review document: `docs/REVIEW.md` (site gaps & recommendations)
- Wireframes: `docs/WIREFRAMES.md`
- Local project: this repository

Packaging & Sharing
-------------------
- To share as ZIP: `zip -r vedalex-prototype.zip .`
- To share via Git:
  - `git init && git add . && git commit -m "Vedalex prototype"`
  - Create a new remote (GitHub/GitLab/Bitbucket) and push.
