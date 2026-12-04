# AUTONOMOS PROTOCOL (v0.9.0-alpha)

> This file defines the project's AI workflow contract. The workflows execute it. Do not duplicate workflow steps here.

## Quick Reference

| Action                              | How                                                                                |
| ----------------------------------- | ---------------------------------------------------------------------------------- |
| Start a session                     | Read the `/session` workflow                                                       |
| Start a task                        | Read the `/task` workflow                                                          |
| Triage a problem or proposal        | Read the optional `/issue` workflow                                                |
| Adopt existing project knowledge    | Read the optional `/adopt` workflow                                                |
| Reconcile drift and archive history | Read the `/reconcile` workflow                                                     |
| Design or critique a surface        | Read the optional `/design` workflow                                               |
| End a session                       | Read the `/crystallize` workflow                                                   |
| Get context                         | Read root `AGENT.md`, then only the selected scope's ancestor chain                |
| Resolve objective                   | Explicit user request first; otherwise resume `[/]` or pick highest-priority `[ ]` |
| Log session work                    | Create `.autonomos/worklogs/YYYY-MM-DD-[TASK_ID].md` (shape in `/crystallize`)     |
| Close finished work                 | `autonomos close <ID>` → `.autonomos/archive/closed/`                              |
| Check context budgets               | `autonomos status`; upgrade old records with `autonomos migrate`                   |

## File Map

| File            | Location                   | Role                                                                  |
| --------------- | -------------------------- | --------------------------------------------------------------------- |
| `AGENT.md`      | Root + any subdirectory    | Durable guidance for its directory scope                              |
| `TASKS.md`      | `.autonomos/TASKS.md`      | Open tasks and optional Current direction                             |
| `ISSUES.md`     | `.autonomos/ISSUES.md`     | Optional intake: open and accepted issues only                        |
| `worklogs/`     | `.autonomos/worklogs/`     | Historical session evidence, not current guidance                     |
| `archive/`      | `.autonomos/archive/`      | History (`closed/` registries, batches), searched only when justified |
| `specs/`        | `.autonomos/specs/`        | Optional project-owned normative target state                         |
| `decisions/`    | `.autonomos/decisions/`    | Optional project-owned decision records (ADRs)                        |
| `DESIGN.md`     | Root or target scope       | Optional project-owned visual/interaction direction                   |
| `PERSONA.md`    | Project root               | Required project-owned writing guidance, initially empty              |
| `PROTOCOL.md`   | `.autonomos/PROTOCOL.md`   | This file — read-only reference                                       |
| `manifest.json` | `.autonomos/manifest.json` | Protocol version and artifact format                                  |

## Design Direction Boundary

`DESIGN.md` is optional project-owned direction, not a managed protocol
artifact. Use `/design` when a surface needs direction, critique, or
design-knowledge extraction; keep the project's identity and examples local.
The workflow supplies routing and evidence rules, not a universal visual style.

## Project Voice

Read the root `PERSONA.md` before drafting or revising prose for people, including docs, README files, issues, replies, PR descriptions and explanatory code comments. Apply each rule only to its stated audience or surface. The user's current wording request takes precedence. Internal protocol records follow Metadata Rules by default, with user-requested style where compatible with their required structure.

A heading with no rules is valid. Keep one idea per rule, preserve its scope and consolidate changed preferences. Add examples only when a rule needs one. Capture explicit preferences during `/task` and review reusable feedback in `/crystallize`.

## AGENT.md Format Rules

Store only stable guidance that will affect different future tasks. Keep transient evidence in worklogs and operational explanations in component documentation. Use the narrowest applicable `AGENT.md`; consolidate or replace obsolete entries instead of appending history. Preserve valid subclaims in mixed paragraphs. Check the resulting text for completed-action narratives, task progress and unsupported prohibitions; these do not belong in operating guidance.

**Root `AGENT.md`** — Must use the structured template (frontmatter + sections: Context, Workflow, Stack, Key Directories, Constraints).

**Local `AGENT.md`** (in any subdirectory) — Free format. One line is enough if it is clear. What matters: the next session can use it. Example:

```markdown
# AGENT: packages/core

- Stack: TypeScript, Vitest, tsdown
- Conventions: exports via src/index.ts, tests co-located (\*.test.ts)
- Constraint: template changes require workflow test updates
```

## Issue, Specification, Decision, and Task Rules

Issues describe evidence, impact, and a desired outcome without choosing implementation; proposed directions remain hypotheses until an approach is accepted. Specifications describe accepted target behavior or requirements that may guide multiple tasks. A decision record (commonly ADR, Architecture Decision Record) captures one technical choice and its rationale. Tasks describe an accepted intervention and completion criteria. Use optional `ISSUES.md`, `specs/`, and `decisions/` only when they provide value; direct, clear changes may become tasks immediately. Link related issues, specs, decisions, and tasks in both directions.

## Specification and Decision Rules

- `.autonomos/specs/` and `.autonomos/decisions/` are optional, project-owned, first-use directories; `init`, `update`, and artifact-integrity checks do not create or overwrite them.
- Keep one Markdown file per bounded specification or decision. Include status, scope, provenance, acceptance criteria or consequences, and replacement links where relevant; no parser or independent version is required initially.
- Specification status is `draft`, `accepted`, or `superseded`. Only `accepted` is normative; `superseded` points to its successor. Acceptance does not mean implementation is complete.
- Decision records use `proposed`, `accepted`, or `superseded`; they preserve rationale and alternatives rather than duplicating the full specification.
- Keep stable agent operating rules in `AGENT.md`, user/developer reference in `docs/`, execution state in `TASKS.md`, and historical evidence in `worklogs/`.
- Read only relevant accepted records at task start. Use `/adopt` to extract legacy knowledge; never rewrite historical worklogs, issues, or tasks to create current artifacts.

The protocol-facing name is **decision record**. **ADR** (Architecture Decision Record) is a common convention for the same kind of document, not a required external standard. Use these lightweight Markdown shapes as a starting point; they are conventions, not parser-enforced schemas:

```markdown
# SPEC-001 — Concise target-state title

- Status: draft | accepted | superseded
- Scope: component, capability, or boundary
- Provenance: issue, discussion, or source links
- Related decisions: ADR-001, ...
- Superseded by: SPEC-002 (when applicable)

## Intent

## Requirements

## Acceptance criteria

## Out of scope
```

```markdown
# ADR-001 — Concise decision title

- Status: proposed | accepted | superseded
- Scope: component or technical boundary
- Provenance: issue, task, or investigation links
- Related specs: SPEC-001, ...
- Superseded by: ADR-002 (when applicable)

## Context

## Decision

## Alternatives considered

## Consequences
```

Only user/project governance accepts a specification or decision as normative. Agents may draft and link records, but must not silently promote them; acceptance is separate from implementation completion.

## Current Context and Archival Lifecycle

- Current context must support ordinary work without archives, and its size follows open work, not project age. Keep applicable guidance, accepted requirements/decisions, unresolved work, dependencies and necessary next actions discoverable. Acceptance is independent of implementation; dated temporary directives remain active until lifted or their stated end condition is met.
- `TASKS.md` holds `[ ]`, `[/]` and `[!]` tasks; `ISSUES.md` holds open and accepted issues. When work closes, move its record in the same session to the append-only `.autonomos/archive/closed/TASKS.md` or `ISSUES.md` (`autonomos close <ID>`, or by hand). Unfinished work may be closed only as abandoned, with its reason. A completed child does not satisfy unmet parent acceptance criteria; a parent with open children stays current.
- Record new task completion dates as `Completed: YYYY-MM-DD`; do not infer missing old dates. Age, a checkbox, absent code or a newer statement alone is not proof of obsolescence.
- Before moving history, consolidate still-needed knowledge in its existing narrowest home. Optional `Current direction` in `TASKS.md` explains present aims, recent consequential outcomes and next work; rewrite it rather than append chronology. Keep progress out of `AGENT.md`.
- Other history may form named batches under `.autonomos/archive/<batch>/` via `/reconcile`; create `archive/README.md` and batch directories on first use only. The index maps topics to records; it is not a second journal.
- Archive means move, not delete or rewrite conclusions. Preserve historical record content, identifiers and provenance; repair relative paths when necessary. Applicable specs/decisions stay current independently of execution records. Extraction into new normative artifacts still uses `/adopt`.
- Archived task and issue IDs remain reserved. Before assigning an ID, search current and archived registries (`autonomos status --history` reports duplicates).
- Verify exact source text before edits and resolvable references after moves. Re-read shared files before writing and preserve unrelated concurrent changes.

## Context Budgets

Advisory limits reported by `autonomos status` (`--strict` makes them fail): root `AGENT.md` 8,000 bytes, local `AGENT.md` 4,000 bytes, `PERSONA.md` 4,000 bytes, `TASKS.md` 16 KB, `ISSUES.md` 24 KB, one task entry 300 characters, one worklog 2,500 bytes, and no closed record in current registries. Over budget, consolidate or move knowledge to its narrowest home before adding more; never delete a record or its content to meet a limit. `autonomos status` also flags tasks and issues removed or shortened since the last commit (`--since <rev>` to review a branch) whose words appear neither in the change nor in the files they link to. It also notes a change with no task edit, worklog or closure yet. A clean status checks structure, not completion. Root `AGENT.md` admits only guidance that applies to most tasks in the project.

## Artifact Format and Migration

`manifest.json` records `artifactFormat` (absent means 1); format 3 adds the root `PERSONA.md` and its budget. `autonomos update` installs the empty file if absent and advances format 2 to 3 while leaving existing worklogs in place. Installing a new protocol performs no automatic cleanup of historical records. Format 1 projects still need the record migration. `autonomos migrate` is the explicit, content-preserving upgrade: it closes finished records, moves pre-format-2 worklogs to `.autonomos/archive/worklogs-format-1/` so they stop serving as examples, repairs references and records the format. It also moves checked items without an ID tag, keeps git-ignored worklogs ignored, and lists closed records that still mention unfinished work. It ends with the next steps that finish the upgrade. Run it with `--dry-run` first, with unrelated changes committed (registering the migration task first is fine); move each reported follow-up into an open record, then resolve the remaining `status` findings with `/reconcile`. In a linked git worktree, rerun it after merging in each checkout that holds git-ignored worklogs.

## Agent Migrations

Each migration has a stable ID and an introduction version. `autonomos update` keeps the pre-upgrade version as `migrationBaseVersion` on the first upgrade that supports agent migrations. A migration is pending when its introduction falls after that base and at or before `protocolVersion`, and its ID is absent from `completedMigrations`. A fresh install has no migration base. `autonomos status` reports pending IDs. Without the CLI, compare these manifest fields with the version and ID below.

Run pending migrations in version order within an authorized task. Review the diff before recording success. Re-read the manifest, preserve all other fields and append the ID once to `completedMigrations` after verification. An interrupted or unresolved migration stays pending and resumes from the current files.

### adopt-persona (0.9.0-alpha)

1. Read the root and project-owned local `AGENT.md` files, along with any existing `PERSONA.md`. Inspect current guidance rather than dependencies, generated files or archives.
2. Consolidate durable rules about prose for people in the root `PERSONA.md`, keeping their original scope, such as a package, audience or document type. Save and verify the destination before removing only the transferred wording from `AGENT.md`. Leave instructions for internal records (such as worklog language) and operating rules in their existing homes. Limit edits to lines needed for the transfer. Keep conflicting or ambiguous guidance in place with a task follow-up until resolved.
3. Ensure the root `AGENT.md` tells agents to read `PERSONA.md` before writing for people. If no voice rules apply, keep the heading-only file. Verify the diff and record completion when all directives are accounted for.

## Task Format

One line per task: `` - [Status] **[ID]** Title `Priority` `Complexity` `` plus, when useful, `Completed: YYYY-MM-DD`, a short note and links to its issue or worklog. Evidence, measurements and progress belong in the worklog, not the task entry.

| Status            | Priority      | Complexity |
| ----------------- | ------------- | ---------- |
| `[ ]` Todo        | `🔴 Critical` | `S` Small  |
| `[/]` In Progress | `🟠 High`     | `M` Medium |
| `[x]` Done        | `🔵 Medium`   | `L` Large  |
| `[!]` Blocked     | `⚪ Low`      | `XL` Huge  |

## Metadata Rules

- **Language (protocol records):** English unless AGENT.md says otherwise.
- **Tone (protocol records):** Technical, concise, fact-based.
- **Continuity:** Refer to previous work as "we" or "the project".
