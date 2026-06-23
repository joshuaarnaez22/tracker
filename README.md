# Client Project Tracker

A responsive frontend for managing a digital agency's client projects. Built for a frontend developer technical assessment.

## Tech Stack

| Tool | Why |
|---|---|
| Vite + React + TypeScript | Fastest, lightest scaffold for a client-side CRUD app; no SSR or backend needed. TS provides type safety around the project model and Status/Priority union types. |
| Tailwind CSS | Rapid, consistent, responsive styling without context-switching to a stylesheet. |
| Zustand + persist | Minimal-boilerplate state management. `persist` middleware writes to `localStorage` so creates/edits/deletes survive a page refresh. |
| react-hook-form + zod | Declarative form state and schema-driven validation. The "Due Date ≥ Start Date" rule lives in one `refine` and is independently testable. |
| lucide-react | Lightweight, tree-shakeable icon set. |
| Vitest + React Testing Library | Native ESM, zero config with Vite; used for unit tests on the schema and store. |

## Getting Started

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run test     # run unit tests
npm run build    # production build
```

## Features

**Required**
- Project list — table on desktop, cards on mobile
- Create project — modal form with validation
- Edit project — pre-filled modal form
- Delete project — confirmation dialog
- Form validation — required fields, valid enum values, Due Date ≥ Start Date (field-level error)
- UI states — loading spinner, empty state (with CTA), error state (with retry)

**Bonus**
- Debounced search by client name or project name
- Filter by Status
- Filter by Priority
- Sorting by Due Date or Priority (toggle asc/desc)
- Dashboard summary — count cards per status at the top
- Fully responsive mobile layout
- Unit tests — schema validation and store CRUD

## Demo: Error State

Click the **⚠ Toggle Error** button in the toolbar to flip a flag that causes the next load to throw, showing the error state and retry button.

## Assumptions

- `test_data.json` is the authoritative data source; no backend or persistence API exists.
- "Due Date cannot be earlier than Start Date" means same-day is allowed (≥, not strictly >).
- `description` is required in the form but not shown in the list view (only Status, Priority, Due Date are listed per the spec).
- A 600 ms simulated delay is sufficient to demonstrate the loading state to reviewers without a real server.
- Persisted localStorage state takes precedence over the JSON file on subsequent loads, matching the expectation that CRUD changes survive a refresh.

## What I'd Improve With More Time

- Wire to a real REST/GraphQL API with optimistic updates
- Add pagination or virtual scrolling for large datasets
- Expand to component/integration-level tests with Playwright
- Add drag-and-drop priority reordering
- Dark mode support

## AI Tools Disclosure

Built with the assistance of Claude / Claude Code for scaffolding and implementation. I directed the architecture, reviewed all generated code, made the technical decisions described above, and verified every feature manually.
