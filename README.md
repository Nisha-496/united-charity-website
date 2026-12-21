# United — Charity Website

A modern, fully responsive multi-page website for **United**, a non-profit organisation
working to empower lives, inspire hope and create lasting change for children and
communities.

> 🚧 Work in progress — this project is being built over 3 days.

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Oxlint + Prettier for code quality

## Pages (planned)

- **Home** — hero, mission, timeline & history, impact stats, campaigns preview
- **About** — our story, mission & values, team, achievements
- **Campaigns** — filterable campaign grid with donation progress
- **Campaign Detail** — full campaign story and donation call-to-action
- **Contact** — contact form, office details and donation options

## Project Structure

```
src/
├── assets/        # Images and static media
├── components/
│   ├── layout/    # Navbar, Footer and page wrappers
│   └── ui/        # Reusable UI elements (buttons, cards, etc.)
├── data/          # Static content (navigation, campaigns, team...)
├── hooks/         # Custom React hooks
├── pages/         # Route-level page components
├── App.jsx
├── index.css      # Tailwind import + design tokens
└── main.jsx
```

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# production build
npm run build

# lint & format
npm run lint
npm run format
```

## Live Demo

_Coming soon._
