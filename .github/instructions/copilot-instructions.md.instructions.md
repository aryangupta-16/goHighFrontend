---
applyTo: "**"
---

---

## applyTo: "\*\*.tsx"

# Copilot Instructions

## Design Principles

- Favor intentional, bold layouts; avoid generic or muddy styling. Use gradients, layered backgrounds, and purposeful spacing instead of flat, empty sections.
- Keep typography expressive and deliberate; avoid default system stacks. Maintain clear hierarchy with consistent sizing and weight scales.
- Use meaningful motion: entrance or reveal animations that support comprehension; avoid gratuitous micro-animations.
- Ensure responsive behavior across breakpoints; test mobile-first, with touch-friendly targets and readable spacing.
- Maintain visual contrast and accessible color choices; keep text legible on gradients and imagery.
- Keep interfaces uncluttered: group related controls, use clear labels, and minimize cognitive load.

## Component & Code Practices

- Always prefer existing shared components in `app/components/ui` (e.g., Button, Input, Select, Divider, DataTable, ConfirmModal) before creating new ones. If a pattern is reused, extract a new component into `components/ui` for consistency.
- Use Material UI icons (and components when helpful) exclusively for icons; avoid ad-hoc SVGs unless not available in MUI.
- Keep code modular and composable: small, focused components; separate data/config from presentation; avoid duplication.
- Follow existing data patterns in `app/data` for mock content; reuse types and shapes when adding new datasets.
- Keep styling consistent with the current theme: rounded corners, subtle borders (#E5E7EB range), and the palette centered on greens (#2F6F4E), neutrals, and soft gradients.
- Ensure accessibility basics: semantic headings, descriptive text for buttons/links, sensible aria labels for inputs/toggles where needed.
- Manage navigation with Next.js routing helpers; prefer query params for preselecting states (e.g., role=operator) and keep flows stateless where possible.

## Frontend Patterns

- Use the shared `DataTable` for tabular layouts; supply render functions for custom cells and actions.
- Use `ConfirmModal` for destructive or state-changing actions; keep labels clear and contextual.
- Default to framer-motion patterns already present for animated entrances; keep durations sensible (0.3s–0.8s).
- Maintain consistent spacing and sizing with tailwind utilities already in use.

## Performance & Maintainability

- Avoid unnecessary re-renders: lift static data out of components; memoize render-heavy lists if needed.
- Keep imports tidy and prefer absolute aliases already configured.
- When adding images or assets, ensure optimized sizes and reuse existing public assets when possible.

## Testing & Validation

- After edits, run TypeScript/error checks where practical; ensure new components compile cleanly.

## Routing & Roles

- For auth flows, honor role preselection via query params (e.g., `role=operator`), and default to traveller otherwise.
