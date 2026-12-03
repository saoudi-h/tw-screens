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
