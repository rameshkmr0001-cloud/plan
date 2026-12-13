# PlanCompare — Service Comparison UI

A standalone React + TypeScript frontend prototype for comparing fictional service packages. It uses synthetic data only; no real company integration or backend is required.

## Features
- Select and deselect packages (up to 3 at a time)
- Side-by-side comparison table with pricing and feature inclusion
- Search/filter packages with validation for one-character query
- Empty selection and no-results states
- Demonstration loading and error states with retry
- Alternate dataset selector to demonstrate reusable component behavior
- Responsive layout and keyboard-visible focus styles, accessible labels and live regions

## Run locally
Prerequisite: Node.js 18+ and npm.

```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build and test
```bash
npm run build
npm test
```

## Component API
`ServiceComparison` is reusable and typed:
- `packages: ServicePackage[]`
- `selectedIds: string[]`
- `onToggle: (id: string) => void`
- `title?: string`

Example:
```tsx
<ServiceComparison
  packages={samplePackages}
  selectedIds={selectedIds}
  onToggle={(id) => setSelectedIds(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id])}
/>
```

## Assessment mapping
- Day 1: Component API, synthetic data, states and interaction sketch are defined in `src/data.ts`, `src/components/ServiceComparison.tsx`, and `src/App.tsx`.
- Day 2: Interactive UI, dataset switch, search, selection cap, accessible labels and state previews are implemented.
- Day 3: Responsive styles, no-selection/invalid/no-results/loading/error handling and integration example are documented here.

## Acceptance checks
- Compare selected service packages: implemented via side-by-side table.
- Interaction works on sample data: select cards and compare.
- Empty/invalid inputs handled: empty state, query validation and no-results state.
- Reuse with second dataset: dataset selector switches between Workspace and Appointment sample packages.
- No console errors: run build/test locally and inspect browser console.

## Deployment
Deploy the repository to a static host such as Vercel or Netlify. Build command: `npm run build`; output directory: `dist`. A live URL requires deployment through an account you control.
