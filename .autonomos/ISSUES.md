# ISSUES

> Optional intake: open and accepted issues only. Resolved records move to `.autonomos/archive/closed/ISSUES.md`.

## [ISS-01] — Decide the package's future in a CSS-first Tailwind world

- Type: question
- Status: accepted (maintain and reposition, 2026-12-03)
- Evidence: Low adoption reported by the maintainer. `README.md:184-190` itself recommends native Tailwind responsive utilities first and restricts hook usage to conditional rendering of heavy components; Tailwind v4 moved screen configuration into CSS `@theme`.
- Impact: Continued maintenance competes with a narrow, arguably disappearing use case; no documented decision exists.
- Desired outcome: An explicit, evidence-based stance (maintain and reposition, reduce to a minimal API, or retire with migration notes) that future work can follow.
- Tasks: DOC-02

## [ISS-02] — Published docs do not match the actual package surface

- Type: problem
- Status: open
- Evidence: `README.md:128,159` imports `tw-screens/hooks`, but `package.json:10-21` exports only the root entry. `README.md:92-103` shows a `tailwind.config.js` workflow while the same file recommends Tailwind v4 CSS-first. `README.md:9` advertises 4.19 KB against a 4.47 kB ESM build just produced by `pnpm build`.
- Impact: Consumers can follow instructions that fail at install or resolution time; the value proposition is stated inconsistently.
- Desired outcome: Documentation that describes only supported entry points, one coherent Tailwind v4 story, and verifiable package facts.
- Tasks: DOC-02

## [ISS-03] — Two overlapping breakpoint engines with different semantics

- Type: problem
- Status: open
- Evidence: `src/hooks/useBreakpoint.ts:32-56` creates its own `MediaQueryList` per hook and uses `() => false` as the server snapshot. `src/managers/create.ts:91-95,107-115` uses a `BreakpointManager` singleton keyed by `JSON.stringify(screens)` with a hard-coded >10 instance warning (`src/managers/BreakpointManager.ts:42-55`) and no eviction.
- Impact: Duplicate subscriptions for the same query, instance accumulation for inline configurations, and a server snapshot that can disagree with client-first paint. These are distinct behavioral contracts for the same concept.
- Desired outcome: One documented breakpoint model with explicit SSR semantics and bounded instance lifetime, chosen deliberately rather than inherited from two implementations.
- Tasks: CORE-01
