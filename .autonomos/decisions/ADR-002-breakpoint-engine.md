# ADR-002 — One shared media-query store with an explicit `false` SSR contract

- Status: accepted (2026-12-03)
- Scope: internal breakpoint engine, resource lifecycle, SSR semantics
- Provenance: ISS-03, CORE-01
- Related specs: none
- Superseded by: none

## Context

Two engines coexisted. `useBreakpoint` created its own `MediaQueryList` per hook instance, so N hooks on the same query produced N subscriptions. `create()` shared one cached `BreakpointManager` per screen configuration (keyed by `JSON.stringify(screens)`), but manager instances were never evicted and a hard-coded `>10 instances` console warning replaced a real lifecycle. The two engines also carried different implicit SSR behavior, and ADR-001 requires preserving documented public behavior while making SSR explicit.

## Decision

1. **Single observation point.** All media queries are observed by `src/utils/mediaQueryStore.ts`: one `MediaQueryList` and one `change` listener per unique query string, reference-counted. The listener and query entry are released when the last subscription is released. `useBreakpoint` and `BreakpointManager` both subscribe through it; neither touches `window.matchMedia` directly.
2. **SSR contract.** One rule for the whole package: any breakpoint read outside a browser yields `false`. `getMediaQueryMatches` and `subscribeToMediaQuery` enforce it, and hooks use it as their server snapshot; the client value replaces it after hydration. Consumers relying on a server render to know viewport state are out of scope — the README states this.
3. **Manager cache stays, warning goes.** `BreakpointManager` instances remain cached per configuration and are deliberately small config/state records; the unbounded resource (media query listeners) is now reference-counted. The `>10 instances` warning is removed as noise. `BreakpointManager.reset()` remains the explicit lifecycle control, now also releasing shared queries.
4. **Public surface.** Public signatures are unchanged. `BreakpointManager` (already reachable through `useBreakpointManager`'s return type) is exported from the root so the type is documented and `reset()` is callable; this is the only surface addition.

## Alternatives considered

- **Lazy manager subscriptions with per-hook refcounting:** strictly smaller resource footprint, but changes `getBreakpointState` to return `false` before first subscribe, breaking documented behavior for a gain that matters only with dozens of unused configurations; rejected.
- **Evict managers when they have no subscribers:** breaks instance identity guarantees of `create()` (a re-created manager would drop state held via `useBreakpointManager`); rejected.
- **Merge `useBreakpoint` into `create()`:** removes the ad-hoc API consumers use for raw queries like orientation; contradicts the accepted positioning; rejected.

## Consequences

- Duplicate subscriptions for the same query are impossible; the jsdom test suite verifies one listener per query.
- Server-rendered HTML shows the `false` branch; hydration differences resolve on mount. This is now stated in the README and the hook JSDoc.
- `resetMediaQueryStore()` exists for tests that swap `window.matchMedia`; it is internal (not re-exported from the package root).
