# Dominion Counter — Hero Wars: Dominion Era Counter Builder

A fast, tactical counter-team builder for **Hero Wars: Dominion Era** (Web/PC).

**Live App:** https://yousefjb.github.io/hero-wars-counter/

## Features

- **76 Dominion Era Heroes:** Includes the full roster with large `3:4` hero portrait cards for instant visual recognition, including newer additions (**Electra von Grave**, **Fluffy**, **Byrna**, **Adam**, **Somna**, **Eva**, and **Wodryn**).
- **Quick Enemy Team Selection:** Search or scroll through the horizontal hero strip to pick up to 5 enemy heroes, then click **Counter** to generate ranked 5-hero counter teams.
- **Counter & Synergy Engine:** Combines direct hard/soft hero counters, mechanic-based threat detection, **31 curated hero combinations** (duos & trios), team role balance (frontline tank, carry damage, sustain), anti-self-counter checks, and recommended Team Pets.
- **My Heroes Roster (`localStorage`):** Define which heroes you currently own on the **My Heroes** page and flip the **My Heroes Only** toggle to build the best counter teams exclusively from your roster. Your roster, toggle state, and selected enemy team persist automatically in browser `localStorage`.
- **Hero Tactical Dossier:** Click any hero in a suggested counter team to inspect their full Dominion Era skills, strong/weak matchups, winning combinations, stats, and patronage pets.

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** + **Lucide Icons**
- **GitHub Pages** (auto-deployed via GitHub Actions on push to `main`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
