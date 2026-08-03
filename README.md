# NeoAPTech

## Overview

NeoAPTech is a **marketing website** built with **React 19**, **TanStack Start**, and **Vite**. It showcases the capabilities of a technology consultancy, featuring animated hero sections, service listings, partner highlights, impact metrics, and a contact form powered by **EmailJS**. The site demonstrates modern UI patterns with **Radix UI**, **Lucide icons**, and smooth animations via **Framer Motion**, all styled with **Tailwind CSS 4** and custom glass/gradient design tokens.

**Technology · Solutions · Transformation**

---

### Features

- **Hero** – animated landing section with key metrics and a call‑to‑action button.
- **Services** – grid showcasing multiple service areas (AI, ServiceNow, automation, web/mobile, Python, cloud, databases, etc.).
- **Partners** – marquee/grid highlighting platform partnerships such as Azure, AWS, Snowflake, Databricks, Anthropic, OpenAI, ServiceNow.
- **Impact** – statistics and outcomes section demonstrating client success stories.
- **Contact** – inquiry form using **EmailJS**, plus direct email and phone links.
- **Responsive navigation** – fixed glass‑style navbar with a mobile menu.

---

### Tech Stack

| Layer        | Technologies |
|--------------|--------------|
| **Framework** | React 19, TanStack Start |
| **Routing**   | TanStack Router (file‑based) |
| **Styling**   | Tailwind CSS 4, custom glass/gradient design tokens |
| **UI**        | Radix UI primitives, Lucide icons |
| **Animation** | Framer Motion |
| **Forms**     | React Hook Form, Zod |
| **Email**     | EmailJS |
| **Build**     | Vite 8, TypeScript 5 |

---

### Getting Started

#### Prerequisites
- **Node.js** ≥ 18
- **npm** (or any compatible package manager)

#### Installation
```bash
npm install
```

#### Development
```bash
npm run dev
```
The dev server starts locally (default Vite port). Open the URL displayed in the terminal.

#### Production Build
```bash
npm run build
npm run preview
```

#### Additional Scripts
| Command | Description |
|---------|-------------|
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run build:dev` | Build in development mode |

---

### Project Structure
```
src/
├── assets/               # Images and static media
├── components/
│   ├── site/             # Page sections (Hero, Services, Contact, etc.)
│   └── ui/               # Reusable UI primitives
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and error handling
├── routes/
│   ├── __root.tsx        # App shell and global layout
│   └── index.tsx         # Home page (/)
├── router.tsx            # Router configuration
├── server.ts             # SSR entry with error handling
├── start.ts              # TanStack Start bootstrap
├── styles.css            # Global styles and design tokens
└── routeTree.gen.ts      # Generated route tree (TanStack Start)
```
Routes follow TanStack Router's file‑based conventions. See `src/routes/README.md` for details on adding new pages.

---

### Contact Form
The contact form uses **EmailJS**. Service ID, template ID, and public key are configured in `src/components/site/Contact.tsx`. For production, move these values to environment variables.

### Contact
- Email: `hello@neoaptech.dev`
- Phone: `+1 (555) 123‑4567`

---

### License
Private — all rights reserved.
