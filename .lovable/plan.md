

## Plan: Add Dual-Header Navigation with Dedicated Pages

### What's Missing

The reference site (markitome.com) has **two navigation bars**:

1. **Top utility bar** (thin, dark): `Home | About | Team | Contact Us | [Cloud button]`
2. **Main navigation bar** (below): Logo + `Who We Serve | What We Do | Industry Solutions (Coming Soon) | Blog | Case Studies (Coming Soon)`

Currently we only have a single navbar. Each menu item in both bars links to its own dedicated page.

---

### Plan

#### 1. Update Navbar to dual-header layout
- **Top bar**: Small utility bar with links to Home, About, Team, Contact Us, and a highlighted "Cloud" button
- **Main bar**: Logo on left, main nav links on right (Who We Serve, What We Do, Industry Solutions, Blog, Case Studies)
- Mobile: collapse both into a single hamburger menu

#### 2. Create 7 new pages (with routes in App.tsx)

| Route | Page | Content (from reference) |
|-------|------|--------------------------|
| `/about` | About page | Vision, Mission, Our Approach (10 steps), We Drive Growth Through (10 items) |
| `/team` | Team page | 9 team member cards: Vivek (CEO), Suman (Dir. Ops), Dr. Rashmi (Creative Dir.), Ravi (Sr. Designer), Sudheer (Tech Head), Gowtham (Sr. Video Editor), Akash (Client Account Mgr), Akshita (Client Liaison), Skipper (Mascot) |
| `/contact-us` | Contact page | Form with fields: Name, Email, Phone, Company, Designation, "What do you need help with?" dropdown, "Where did you know about us?" dropdown |
| `/who-we-serve` | Who We Serve | Startups, SMEs, Corporations, VC firms, E-Commerce, Tech/SaaS + Industry expertise grid |
| `/what-we-do` | What We Do | 6 service cards linking to individual service detail pages |
| `/blog` | Blog listing | Grid of 6 blog post cards with thumbnails |
| `/cloud` | Cloud page | Placeholder or redirect to markitome.cloud |

"Industry Solutions" and "Case Studies" will show "(Coming Soon)" labels in the nav.

#### 3. Update existing components
- `Navbar.tsx`: Complete rewrite with dual-bar layout
- `App.tsx`: Add all new routes
- `Footer.tsx`: Update links to use `react-router-dom` `Link` for internal navigation

#### 4. Files to create/modify
- **Create**: `src/pages/AboutPage.tsx`, `src/pages/TeamPage.tsx`, `src/pages/ContactPage.tsx`, `src/pages/WhoWeServePage.tsx`, `src/pages/WhatWeDoPage.tsx`, `src/pages/BlogPage.tsx`, `src/pages/CloudPage.tsx`
- **Modify**: `src/components/Navbar.tsx`, `src/App.tsx`, `src/components/Footer.tsx`

Each page will include the Navbar + Footer for consistent layout, use the existing dark theme with gold accents, and include framer-motion animations matching the current design language.

