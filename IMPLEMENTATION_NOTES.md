# Detailed Implementation Notes — PlanCompare Service Comparison UI

## 1. Objective
Build a standalone frontend prototype for a fictional client that allows a user to select service packages and compare the selected packages side by side. All plan names, prices, and features are invented synthetic data.

## 2. Stack and tools
- React 18 for component-driven UI and state
- TypeScript for typed package models and component props
- Vite for local development/build
- CSS for responsive layout and visual styling
- Vitest for data-level checks
- Git for version control

## 3. Architecture
- `src/data.ts`: `ServicePackage` type, feature labels, primary sample dataset and alternate dataset.
- `src/components/ServiceComparison.tsx`: reusable comparison module, receives typed props, renders empty state or a table.
- `src/App.tsx`: page shell, selection state, dataset switch, search filtering, loading/error preview controls.
- `src/styles.css`: desktop/mobile responsive styling and keyboard focus treatment.

## 4. Component API
`ServiceComparisonProps`:
- `packages: ServicePackage[]` — dataset to render.
- `selectedIds: string[]` — IDs currently selected.
- `onToggle(id: string): void` — selection callback.
- `title?: string` — optional heading.

The component does not own the selection state, making it reusable in a different parent/page.

## 5. Interaction details
1. User selects a package card. It is added to selected IDs; selecting again removes it.
2. The selected packages appear as columns in the comparison table.
3. A maximum of three selections is enforced in the cards UI.
4. Dataset dropdown switches to a second synthetic dataset and resets selection to valid IDs.
5. Search filters package name/tagline. One-character nonempty queries show a validation message; unmatched queries show a no-results panel.
6. Clear selections shows the component's empty state.
7. Loading and error controls let evaluators inspect transient states. Retry hides the error.
8. Keyboard focus is visible; search, dropdown, buttons and table semantics include labels/roles.

## 6. States
- Normal: package cards and selected comparison columns.
- Empty selection: comparison module explains selecting packages.
- Invalid search: role=alert validation message.
- No results: helpful empty results and clear search action.
- Loading: role=status message.
- Error: role=alert demo error banner and retry control.

## 7. Testing
A Vitest test file checks that:
- primary dataset has three unique IDs;
- alternate dataset uses the same feature-key schema;
- all mock prices are non-negative.

Commands: `npm install`, `npm test`, `npm run build`.
Manual browser acceptance checks:
- select/deselect packages and compare columns;
- clear selections;
- select three and verify fourth selection is disabled (dataset contains three);
- switch datasets and verify component updates;
- search matching and nonmatching terms;
- inspect mobile width and keyboard tab focus;
- inspect browser console for errors.

## 8. Acceptance criteria mapping
- Compare selected service packages: side-by-side comparison table.
- Interaction on sample data: selection toggles update rendered columns.
- Empty and invalid inputs: empty selection, short search validation, no-results.
- Reusable with second dataset: dropdown uses alternate mock package array with same schema.
- No console errors: intended; validate by running and inspecting browser console in evaluator environment.

## 9. Limitations
This is frontend-only. No authentication, API, payment flow, or real company integration. Loading/error are simulated UI states. Dataset is synthetic by design.

## 10. Deployment and repository
Push this project to a public GitHub repository for evaluator access. Deploy the Vite `dist` output on Vercel or Netlify (build command `npm run build`, output `dist`). A live link can only be created after deployment using an account authorized by the student.
