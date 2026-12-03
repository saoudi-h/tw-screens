# Closed issues

> Append-only history moved out of `.autonomos/ISSUES.md`. Not startup context; search by ID.

## Closed 2026-12-03

## [ISS-04] — Protocol records and toolchain metadata lag the project

- Type: problem
- Status: resolved
- Resolution: PROT-01; see `.autonomos/worklogs/2026-12-03-PROT-01.md`
- Evidence: Root `AGENT.md` and `.autonomos/TASKS.md` are still unfilled templates; `autonomos status` reports 0 tasks and clean artifacts at protocol 0.8.5. `package.json:71` declares `engines.node >=16` while `.nvmrc` pins 26.13.0 and current dev dependencies require modern Node. The build emits TypeScript 7 `tsgo` deprecation warnings.
- Impact: Sessions start without project context, and published engine support is not credible against the actual toolchain.
- Desired outcome: Filled operating context, an honest engine claim, and a clean current toolchain; protocol artifacts reflecting the project as it exists today.
- Tasks: PROT-01

## Closed 2026-12-03

## [ISS-02] — Published docs do not match the actual package surface

- Type: problem
- Status: resolved
- Resolution: DOC-02; see `.autonomos/worklogs/2026-12-03-DOC-02.md` and ADR-001
- Evidence: `README.md:128,159` imports `tw-screens/hooks`, but `package.json:10-21` exports only the root entry. `README.md:92-103` shows a `tailwind.config.js` workflow while the same file recommends Tailwind v4 CSS-first. `README.md:9` advertises 4.19 KB against a 4.47 kB ESM build just produced by `pnpm build`.
- Impact: Consumers can follow instructions that fail at install or resolution time; the value proposition is stated inconsistently.
- Desired outcome: Documentation that describes only supported entry points, one coherent Tailwind v4 story, and verifiable package facts.
- Tasks: DOC-02

## Closed 2026-12-03

## [ISS-03] — Two overlapping breakpoint engines with different semantics

- Type: problem
- Status: resolved
- Resolution: CORE-01; see `.autonomos/worklogs/2026-12-03-CORE-01.md` and ADR-002
- Evidence: `src/hooks/useBreakpoint.ts:32-56` creates its own `MediaQueryList` per hook and uses `() => false` as the server snapshot. `src/managers/create.ts:91-95,107-115` uses a `BreakpointManager` singleton keyed by `JSON.stringify(screens)` with a hard-coded >10 instance warning (`src/managers/BreakpointManager.ts:42-55`) and no eviction.
- Impact: Duplicate subscriptions for the same query, instance accumulation for inline configurations, and a server snapshot that can disagree with client-first paint. These are distinct behavioral contracts for the same concept.
- Desired outcome: One documented breakpoint model with explicit SSR semantics and bounded instance lifetime, chosen deliberately rather than inherited from two implementations.
- Tasks: CORE-01
