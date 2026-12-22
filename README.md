# United — Charity Website

A modern, fully responsive multi-page website for **United**, a non-profit organisation
working to empower lives, inspire hope and create lasting change for children and
communities.

> 🚧 Work in progress — built over 3 days. Day 1 (Home page) is complete.
>
> **Live demo:** https://nisha-496.github.io/united-charity-website/

## ✨ Features

- **Responsive design** — tested on mobile (390px), tablet (820px), laptop (1024px) and desktop (1366px+)
- **Navigation** — sticky header, mega menu with featured campaign, dropdowns, active page highlight and a mobile slide-out drawer
- **Donate Now modal** — one-time / monthly toggle, preset and custom amounts, campaign selection, full validation and a thank-you screen (demo only — no real payment)
- **Scroll animations** — fade / slide reveals with staggering, animated counters, progress bars and a scroll progress indicator
- **Interactive sections** — hoverable mission pillars, clickable timeline milestones, curved scrolling text ribbons, testimonial slider with autoplay
- **Accessibility** — keyboard friendly menus, focus trap in the modal, ARIA labels and `prefers-reduced-motion` support

## 🛠 Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) for page routing
- [Tailwind CSS v4](https://tailwindcss.com/) for styling
- [Lucide](https://lucide.dev/) icons
- Oxlint + Prettier for code quality

## 📄 Pages

| Page            | Route              | Status                 |
| --------------- | ------------------ | ---------------------- |
| Home            | `/`                | ✅ Complete            |
| About Us        | `/about`           | ✅ Complete            |
| Campaigns       | `/campaigns`       | ✅ Complete            |
| Campaign Detail | `/campaigns/:slug` | ✅ Complete            |
| Contact         | `/contact`         | ⏳ Placeholder — Day 2 |
| 404             | `*`                | ✅ Complete            |

### Home page sections

1. Hero — title, photo card and impact stats with monthly goal
2. Mission strip — four interactive mission pillars
3. Timeline & History — asterisk photo, curved text ribbons and milestones from 1997 to 2024
4. Impact — animated counters, how donations are used and partners
5. Our Campaigns — funding progress cards
6. Success Stories — testimonial slider
7. Footer — newsletter signup, links and contact details

## 🗺 Roadmap

**Day 2 — Inner pages**

- [x] About Us — story, mission & vision, values, team, achievements, annual reports
- [x] Campaigns — filterable campaign grid with search and sorting (Education / Healthcare / Community / Emergency)
- [x] Campaign Detail — full campaign story, gallery, updates and donate CTA
- [ ] Contact — contact form with validation, office info, map, volunteer sign-up and FAQ

**Day 3 — Polish & delivery**

- [ ] Smooth scrolling library and page transitions
- [ ] Animations and responsive checks on every page
- [ ] Image optimisation, SEO meta tags and accessibility pass
- [ ] Final deployment and submission

## 📁 Project Structure

```
src/
├── components/
│   ├── donate/    # Donation modal + validation
│   ├── home/      # Home page sections
│   ├── layout/    # Navbar, Footer, RootLayout, scroll helpers
│   └── ui/        # Reusable UI (Button, Reveal, CountUp, SmartLink...)
├── context/       # Donate modal context + provider
├── data/          # Site content (navigation, home, campaigns, footer)
├── hooks/         # useInView, useDonate, usePrefersReducedMotion
├── pages/         # Route-level pages
├── App.jsx        # Routes
├── index.css      # Tailwind import, design tokens, animations
└── main.jsx
```

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# lint & format
npm run lint
npm run format
```

## 🌐 Live Demo

🔗 **https://nisha-496.github.io/united-charity-website/**

Deployed automatically to GitHub Pages on every push to `main` (see `.github/workflows/deploy.yml`).

## 📸 Credits

Photos from [Unsplash](https://unsplash.com/). Organisation name, partners, people and
figures on this site are fictional and used for demonstration purposes.
