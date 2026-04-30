# FDD React Template

A production-grade React 19 template built with Vite, TypeScript, Tailwind CSS, and TanStack Query, following the Feature-Driven Development (FDD) architecture.

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+ recommended)
- npm, yarn, or pnpm

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd fdd-react-template
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # Note: Since React 19 is newly released, if you face peer dependency issues, run:
   # npm install --legacy-peer-deps
   ```

3. **Configure Environment Variables:**
   Create a local environment file by copying the example:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your API URLs or configuration secrets.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🛠️ Available Scripts

- `npm run dev` — Starts the Vite development server.
- `npm run build` — Builds the app for production to the `dist` folder.
- `npm run preview` — Locally preview the production build after running `build`.
- `npm run typecheck` — Checks for TypeScript errors without emitting files.
- `npm run lint` — Runs ESLint to identify code style issues.
- `npm run format` — Formats all code according to standard Prettier rules.
- `npm run test` — Runs unit tests using Vitest in watch mode.

## 🏗️ Architecture Overview

This project uses a domain-driven / Feature-Driven Development (FDD) approach to maintain scalability.

- `src/app/`: The structural glue. Application bootstrap, global providers, root global store, and the main React-Router entry.
- `src/features/`: The core business domains (e.g., `auth`, `users`). Every feature has its own encapsulated elements: `api`, `components`, `hooks`, `store`, `schemas`, and types.
- `src/components/`: Globally shared, domain-agnostic UI. Primitives (Buttons, Context Models) driven by Radix/Tailwind patterns.
- `src/pages/`: Route-level container components that assemble domain elements from `features/`.
- `src/layouts/`: Application boundary shells (e.g., `AdminLayout`, `AuthLayout`).
- `src/lib/`: Wrappers for external tooling (Axios, React Query, Loggers) so our app doesn't rely directly on 3rd-party signatures across components.

## 🗂️ Folder Structure

```text
root/
├── .husky/                          # Pre-commit hooks structure
├── .vscode/                         # Shared IDE settings
├── public/                          # Static assets bypassing the build pipeline
│   └── assets/                      
├── src/
│   ├── app/                         # APP BOOTSTRAP: The "Glue" (Providers, main, App, store, router)
│   ├── assets/                      # DYNAMIC ASSETS: Optimized by Vite (images, icons, fonts)
│   ├── components/                  # GLOBAL UI COMPONENTS (Domain-Agnostic, primitives, layouts)
│   ├── features/                    # DOMAIN-DRIVEN MODULES (Business context & logic like 'auth')
│   │   └── auth/                    # Example domain containing api, components, hooks, store, schemas
│   ├── pages/                       # ROUTE-LEVEL COMPONENTS (Composers binding features together)
│   │   ├── auth/
│   │   │   └── login/               # Sub-folders for specific page isolation
│   │   ├── dashboard/
│   │   │   └── dashboard/
│   │   └── error/
│   │       └── not-found/
│   ├── layouts/                     # APPLICATION SHELLS (AdminLayout, AuthLayout, PublicLayout)
│   ├── lib/                         # 3RD PARTY WRAPPERS & UTILS (api-client, react-query, logger)
│   ├── analytics/                   # PRODUCT ANALYTICS SYSTEM (track event functions)
│   ├── permissions/                 # ROLE-BASED ACCESS CONTROL (RBAC definitions)
│   ├── config/                      # GLOBAL CONFIGURATION (env validator, strict routing paths)
│   ├── i18n/                        # INTERNATIONALIZATION (en, es locales & react-i18next hooks)
│   ├── hooks/                       # GLOBAL REUSABLE HOOKS
│   ├── providers/                   # REACT CONTEXT PROVIDERS (Theme, Query, Auth)
│   ├── routes/                      # ROUTING DEFINITIONS (Public & Private router maps)
│   ├── store/                       # GLOBAL APP STATE
│   ├── testing/                     # TESTING INFRASTRUCTURE (MSW mock server setups)
│   ├── styles/                      # GLOBAL CSS (Tailwind entrypoints)
│   ├── types/                       # GLOBAL TS DEFINITIONS
│   └── utils/                       # PURE UTILITY FUNCTIONS (cn for tailwind, formatting, etc)
├── .ai-context.md                   # AI Instruction Guide map
├── tailwind.config.ts               # Tailwind config definitions
├── tsconfig.json                    # Compiler standards targeting strictly written types
└── vite.config.ts                   # Bundler environment settings
```

## 🧠 AI Copilot Instructions

This template includes a `.ai-context.md` file in the project root. If you use AI-assisted tools like **Cursor**, **Windsurf**, or **GitHub Copilot Workspace**, these tools can read this guide to ensure they adopt the project's exact architectural patterns, routing setups, and React 19 rules.

<details>
<summary><b>Core Tech Stack</b></summary>
<br>

- **Framework**: [React 19](https://react.dev/)
- **Bundler**: [Vite 5](https://vitejs.dev/)
- **Language**: [TypeScript (Strict)](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Global State**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Server State**: [TanStack/React Query v5](https://tanstack.com/query/latest)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **i18n**: [i18next](https://www.i18next.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Testing**: [Vitest](https://vitest.dev/) + [MSW](https://mswjs.io/)
</details>
