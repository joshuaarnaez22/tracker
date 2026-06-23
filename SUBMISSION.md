# Submission

## Setup & Run

```bash
npm install
npm run dev      # open http://localhost:5173
npm run test     # 9 unit tests
npm run build    # production build check
```

## Technical Reflection

**1. Why did you choose this implementation approach?**

Vite + React + TypeScript for a client-side CRUD interface — no SSR or backend was needed, so Next.js would be overhead without benefit. Vite is the fastest, lightest scaffold for exactly this use case. TypeScript lets me derive `Status` and `Priority` as union types directly from the data constants, so the form dropdowns, TypeScript interface, and zod validation all share one source of truth and can never drift from the actual data values.

**2. What tradeoffs did you make?**

- **Zustand over Redux**: less boilerplate, plenty for this scope. Redux would add indirection without benefit at this scale.
- **Simulated async fetch over a real API**: satisfies the loading/error state requirement without infrastructure, but means initial data resets if localStorage is cleared. The tradeoff is acceptable for an assessment — a real app would hit an API.
- **No pagination**: reasonable for 12 records; I'd add virtual scrolling for real-world data volumes.
- **Vitest over Jest**: faster cold start and native ESM integration with Vite, but a less universal choice for teams already on Jest.
- **Tailwind utility classes over CSS modules**: faster to write, but classnames grow long. For a larger codebase I'd consider a component-level abstraction.

**3. What would you improve with more time?**

Wire to a real API with optimistic updates, add Playwright e2e tests covering the full CRUD flow, add pagination or virtual scrolling, add drag-and-drop priority reordering, and add dark mode.

**4. What was the most challenging part?**

Keeping the zod schema the single source of truth. In Zod v4, the `required_error` option was removed in favor of a unified `error` field, which only surfaced during the build step. Beyond that, the key challenge was making `Status` and `Priority` union types derive from the same `as const` arrays used in the schema and the dropdowns, so all three stay in sync without repetition or manual duplication.

**5. Did you use AI tools during development?**

Yes — I used Claude / Claude Code to assist with scaffolding, component structure, and implementation. I directed the architecture (stack choices, folder structure, validation approach), reviewed all generated code, caught and fixed framework-version issues (Zod v4 API, Vitest config), and verified every feature manually. The technical decisions and reflection above are my own.
