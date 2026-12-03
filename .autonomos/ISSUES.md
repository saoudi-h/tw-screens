# ISSUES

> Optional intake: open and accepted issues only. Resolved records move to `.autonomos/archive/closed/ISSUES.md`.

## [ISS-01] — Decide the package's future in a CSS-first Tailwind world

- Type: question
- Status: accepted (maintain and reposition, 2026-12-03)
- Evidence: Low adoption reported by the maintainer. `README.md:184-190` itself recommends native Tailwind responsive utilities first and restricts hook usage to conditional rendering of heavy components; Tailwind v4 moved screen configuration into CSS `@theme`.
- Impact: Continued maintenance competes with a narrow, arguably disappearing use case; no documented decision exists.
- Desired outcome: An explicit, evidence-based stance (maintain and reposition, reduce to a minimal API, or retire with migration notes) that future work can follow.
- Tasks: DOC-02
