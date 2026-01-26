# Stack Research

**Domain:** Budgeting/Personal Finance Apps
**Researched:** 2025-01-19
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Vite | ^5.0.0 | Build tool & dev server | 2025 standard for React apps - replaces CRA. Near-instant startup, lightning-fast HMR, optimized production builds. Native ESM support. |
| React | ^18.3.0 | Frontend framework | Maintained current stack choice. Mature ecosystem, excellent TypeScript support, large talent pool for budgeting app features. |
| TypeScript | ^5.0.0 | Type safety | Essential for financial apps - prevents calculation errors, improves maintainability. First-class Vite support without setup. |
| Firebase | ^10.0.0 | Backend-as-a-Service | Current project choice. Good for MVP with auth, real-time sync for budget updates, generous free tier for early validation. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | ^4.5.0 | State management | For budget data, user preferences, app state. Lightweight alternative to Redux - minimal boilerplate, TypeScript-first. |
| React Hook Form | ^7.48.0 | Form management | Budget creation, expense entry forms. Better performance than controlled components, excellent validation support. |
| Zod | ^3.22.0 | Schema validation | Data validation for financial inputs. TypeScript-first, runtime safety for budget calculations, API data validation. |
| React Router | ^6.20.0 | Client-side routing | Multi-page navigation (budgets, groups, settings). Standard React routing solution, excellent TypeScript support. |
| Tailwind CSS | ^3.4.0 | Utility-first styling | Rapid UI development, consistent design system. Excellent for responsive financial dashboards. |
| React Query (TanStack Query) | ^5.0.0 | Server state management | Firebase data fetching, caching, background updates. Better than manual Firebase listeners for complex apps. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Vitest | Testing framework | Modern Jest replacement. Native Vite integration, faster test runs, ESM support out of the box. |
| React Testing Library | Component testing | User-centric testing approach. Standard for React components, accessibility-focused queries. |
| ESLint | Code linting | Code quality and consistency. Use @typescript-eslint for TypeScript rules. |
| Prettier | Code formatting | Consistent code style across team. Integrates well with TypeScript and modern tooling. |

## Installation

```bash
# Core
npm install react react-dom firebase

# State & Data Management
npm install zustand react-hook-form zod @tanstack/react-query

# Routing & Styling
npm install react-router-dom tailwindcss

# Dev dependencies
npm install -D vite @vitejs/plugin-react typescript @types/react @types/react-dom
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser prettier
npm install -D tailwindcss postcss autoprefixer
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Vite | Webpack/CRA | Never in 2025 - CRA is deprecated, Webpack is slower for React development |
| Zustand | Redux Toolkit | Large enterprise apps with complex state requirements, teams already using Redux |
| Firebase | Supabase | Need SQL database, predictable pricing, open-source preference, complex data relationships |
| React Query | SWR | Simpler data fetching needs, smaller bundle size requirements |
| Tailwind CSS | Styled Components | Component library integration, dynamic theming requirements |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Create React App | Deprecated in 2025, slow development experience | Vite |
| Jest (standalone) | Slower than Vitest, requires additional ESM configuration | Vitest |
| Firestore direct queries | Can become expensive with scale, complex query limitations | React Query + Firebase |
| Global CSS files | Maintenance nightmare for financial dashboards | Tailwind CSS |
| Context API for global state | Performance issues with frequent budget updates | Zustand |

## Stack Patterns by Variant

**If building MVP for validation:**
- Use Firebase for rapid backend setup
- Zustand for simple state management
- Minimal library set to ship fast

**If scaling for production:**
- Consider Supabase migration for predictable costs
- Add React Query for better data management
- Implement comprehensive testing with Vitest

**If team has strong backend expertise:**
- Consider custom Node.js/Express backend
- Use Firebase only for auth
- PostgreSQL for structured financial data

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| React ^18.3.0 | React Router ^6.20.0 | Stable combination, no breaking changes |
| Vite ^5.0.0 | @vitejs/plugin-react ^4.2.0 | Match major versions for optimal performance |
| TypeScript ^5.0.0 | Zod ^3.22.0 | TypeScript 5 required for Zod's latest features |
| Vitest ^1.0.0 | @testing-library/react ^14.0.0 | Vitest 1.x supports latest testing library |

## Sources

- [WebSearch: "budgeting app technology stack 2025"] — Stack overview, pricing considerations
- [WebSearch: "React Native vs Flutter fintech apps 2025"] — Mobile framework comparison
- [WebSearch: "best backend technologies for budgeting apps 2025 Firebase vs Supabase"] — Backend analysis
- [WebSearch: "React budgeting app libraries 2025 state management"] — React ecosystem
- [WebSearch: "Vite React TypeScript budgeting app libraries 2025"] — Build tooling
- [WebSearch: "React testing libraries 2025 Vitest Testing Library"] — Testing approach

---
*Stack research for: WealthGrow - Multi-Group Budget Manager*
*Researched: 2025-01-19*