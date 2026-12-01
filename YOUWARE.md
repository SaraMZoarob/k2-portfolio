# KSquared — Creative Video Studio

A modern, video-focused portfolio website for a creative studio, built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Project Status

- **Project Type**: React + TypeScript Video Portfolio Website
- **Entry Point**: `src/main.tsx`
- **Build System**: Vite 7.0.0
- **Styling System**: Tailwind CSS 3.4.17 with dark mode support
- **Animation**: Framer Motion for smooth transitions and parallax effects
- **State Management**: Zustand for dark mode state
- **Routing**: React Router DOM for multi-page navigation

## Key Features

### Homepage (`/`)
- **Hero**: Dark studio hero — microphone photo (Unsplash `photo-1478737270239-2f02b77fc618`, same image as the Podcasts thumbnail) fading into the left text column over the diagonal-line texture; "A CREATIVE STUDIO" eyebrow, "Stories that move people." headline, subtitle, outlined "Explore Our Work" pill → `/work`; parallax scroll fade
- **Services Accordion** (`#services`): two-column layout — left: "OUR SERVICES / What we create." intro, decorative gray circle, "Learn more about our services" link → `/services`; right: single-open expandable accordion listing **all 8 Work-page categories** with their exact `portfolioCategories` names (01–08), each row expandable to a short description + tag pills + dark "Explore Projects" button → `/work?category=<name>` (URL-encoded)
- **Featured Work**: "FEATURED WORK / Our work." header + outlined "View All Work" pill → `/work`; exactly **2 selected projects** (first two `featured: true` entries in `portfolio.ts`) as image-overlay cards — category badge, duration, centered play button, title, one-line description, year · client, circular arrow → `/work/:id`
- **Testimonial Slider**: Auto-playing client testimonials with company logos
- **CTA Banner**: dark rounded "LET'S CREATE TOGETHER / Got a project in mind?" card with white "Get in Touch" pill → `#contact`
- **Contact Section**: Full inquiry form (`#contact` target for nav/CTA links)
- **Removed from Home**: Stats bar and Video Portfolio Carousel — `Stats.tsx`/`VideoCarousel.tsx` still exist in the repo but are no longer mounted on `/`

### Video Categories
- Podcast Reels
- Motion Graphics
- YouTube
- Brand Films
- Social Reels
- Documentary

### About Page (`/about`)
- Parallax hero header
- Mission statement with team photo
- Vertical timeline of professional milestones (2005-2025)

### Services Page (`/services`)
- **Hero**: microphone-photo hero (same mic image as the landing) — "OUR SERVICES / What we create." headline, video-studio subtitle, outlined "Explore Our Work" pill → `/work`; parallax scroll fade
- **Services Accordion**: all six categories from `data/services.ts` (Podcast Reels, Motion Graphics, YouTube Content, Brand Films, Social Reels, Documentaries) as numbered rows 01–06 — collapsed rows show title, description, tag pills, rounded thumbnail (hidden below `md`), and a circular `+` toggle; the open row becomes a light rounded panel (`bg-gray-50 dark:bg-dark-900/50`, tags/thumbnail hidden) with media + play overlay, "About This Service" copy, a two-column "What's Included" checklist, and a dark "Explore Projects" pill → `/work`; single-open accordion with animated height, first row open by default
- **Process**: 4-step process visualization (Discovery → Strategy → Design → Delivery) — preserved exactly as before
- **CTA banner** (`CtaBanner`) → `#contact`
- Contact form

### Case Study Pages (`/case-study/:id`)
- Parallax scrolling header with video overlay
- Play/Pause video reel controls
- Challenge / Solution / Results
- Category, Duration, Tools info cards
- Full video player with poster image
- Previous/Next project navigation

### Portfolio — "Your Work" Page (`/work` + `/work/:id`)
- **Landing (`/work`)**: photo hero (dark camera image + left gradient, parallax) with PORTFOLIO eyebrow, OUR WORK headline, divider + dynamic "{N}+ Projects" stat, subtitle; 9 pill category filters (All Work + 8 categories) in a horizontally scrollable row with circular prev/next arrows (md+, only when scrollable, disabled at edges, hidden on mobile where touch scroll applies); **filter is URL-driven**: `?category=<name>` (validated against `portfolioCategories`) initializes the active tab on load, tab clicks update the query string (`replace: true`), and landing-page "Explore Projects" links deep-link straight to the filtered view; uniform responsive 2-column card grid (`sm:grid-cols-2`, `aspect-video` → `xl:aspect-[16/7]`) where all info is overlaid on the full-bleed image — category badge top-left, Featured badge top-right, frosted centered play button, title + one-line description + "year · client" with divider bar bottom-left, white circular arrow bottom-right, bottom legibility gradient; featured projects float to the top of "All Work" and keep the Featured badge; animated filtering via Framer Motion `AnimatePresence`; bottom CTA (HAVE A PROJECT IN MIND? → LET'S TALK → `/#contact`)
- **Detail (`/work/:id`)**: CaseStudy-style parallax hero with back link + meta badges, Story / Production / Client overview, main film player, additional videos (episodes, 9:16 reels, trailers — file/YouTube/Vimeo), image gallery, behind-the-scenes, production credits, synopsis (short films), Previous/Next navigation
- **Content**: single collection `src/data/portfolio.ts` (add/reorder projects, `featured: true`, categories, multi-video, galleries, credits — see header comment in that file)
- **Media formats**: podcasts (multi-episode), social (9:16 vertical), documentaries, corporate/brand films, events (video + photo gallery), portraits (photo-only, no video), sketches, short films (poster/trailer/full/synopsis/credits)
- All content is clearly-marked placeholder data — no real clients claimed

### Global Features
- **Dark Mode Toggle**: Animated sun/moon icon in navbar
- **Responsive Design**: Mobile-first with hamburger menu
- **Video Lazy Loading**: Videos load only on hover with `preload="none"`
- **Smooth Carousel Scrolling**: CSS snap points + smooth scroll behavior
- **Touch/Swipe Support**: Native scroll-snap for mobile
- **Hash Anchor Navigation**: Nav/Footer links like `/#work` and `/#contact` scroll to in-page sections; `ScrollToTop` in `App.tsx` handles `hash` changes (with render retries), same-target re-clicks are handled in `Navbar.tsx`, and `section[id]` has `scroll-margin-top: 6rem` so targets clear the fixed navbar

## Project Architecture

```
src/
├── App.tsx
├── main.tsx
├── index.css
├── store/useThemeStore.ts
├── data/
│   ├── projects.ts      # Video project data (6 projects, 6 categories)
│   ├── services.ts
│   ├── testimonials.ts
│   └── milestones.ts
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx           # Landing hero (microphone photo)
│   ├── Stats.tsx          # (unused on Home)
│   ├── Services.tsx       # Landing category accordion (01–08)
│   ├── FeaturedWork.tsx   # Landing 2-card featured showcase
│   ├── CtaBanner.tsx      # "Got a project in mind?" banner
│   ├── VideoCarousel.tsx  # (unused on Home)
│   ├── Testimonials.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   └── Timeline.tsx
└── pages/
    ├── Home.tsx
    ├── About.tsx
    ├── ServicesPage.tsx
    ├── CaseStudy.tsx
    ├── Work.tsx           # /work portfolio landing
    └── WorkDetail.tsx     # /work/:id project view
```

## Routes

| Route | Page |
|---|---|
| `/` | Home (unchanged) |
| `/about`, `/services` | Existing pages (unchanged) |
| `/case-study/:id` | Existing case study (unchanged) |
| `/work` | Portfolio landing (new) |
| `/work/:id` | Portfolio project detail (new) |

Navbar and footer "Work" links point to `/work` (the portfolio page); the homepage hero button and `#work` section remain for in-page scrolling.

## Build Commands

```bash
npm install              # Install dependencies
node_modules/.bin/vite build  # Production build
```
