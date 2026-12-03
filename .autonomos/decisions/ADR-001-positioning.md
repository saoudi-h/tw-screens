# ADR-001 — Maintain tw-screens as a narrow conditional-rendering tool

- Status: accepted (2026-12-03)
- Scope: package purpose, public API direction and documentation stance
- Provenance: ISS-01, maintainer decision 2026-12-03
- Related specs: none
- Superseded by: none

## Context

Adoption is low. Tailwind v4 keeps screens in CSS `@theme`, so the historical value of sharing a JavaScript config with Tailwind has largely disappeared. The README already recommends native responsive utilities first. React still needs a JavaScript signal when a breakpoint decides whether to mount or unmount heavy components, render a different tree, or change logic — CSS cannot express that without shipping both trees.

## Decision

Keep the package published and maintained, positioned for conditional rendering and logic changes at breakpoints. Do not present JS breakpoint hooks as the default styling approach. Keep the root-only export as the supported surface; do not add subpaths without a real need. Treat the two existing breakpoint engines as an implementation detail to reconcile, not as two public promises.

## Alternatives considered

- **Reduce to a minimal API:** drops `create()` convenience even though typed hook names are the main ergonomic reason to use the package; rejected without evidence that the smaller surface helps.
- **Deprecate and archive:** would leave the conditional-rendering case to ad-hoc `matchMedia` code in every consumer; rejected because no migration target provides the typed, shared hook setup.
- **Status quo without a decision:** leaves the positioning to contradict the README and invites unstructured changes; rejected.

## Consequences

- README and generated docs must describe CSS-first Tailwind v4 as the default and the hooks as the narrow escape hatch.
- The package facts printed in the README must be measured from a build, not inherited from older releases.
- CORE-01 may unify internals, but must preserve the documented public behavior and make SSR semantics explicit.
- Future feature requests that duplicate CSS utilities should be declined against this scope.
