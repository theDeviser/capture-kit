# Workflow Orchestration

Agent operating rules for **Canvas Capture Kit**. Product requirements live in [`figma-docs/`](figma-docs/). Phase status lives in [`tasks/phases.md`](tasks/phases.md).

---

## When to use (full orchestration)

Use the full loop (plan → subagents → implement → verify → lessons) when **any** of these apply:

| Use full orchestration | Examples |
|------------------------|----------|
| Phase **0+** product implementation | `packages/*`, `apps/web`, extension, CLI, tests |
| Multi-file or architectural work (3+ steps) | Monorepo layout, new Mode A vault APIs |
| Refactors, bugs, CI failures | Failing Vitest/Playwright, broken paste path |
| Verification of **working software** | Chrome DevTools MCP visual QA, journey E2E |
| User corrections after a mistake | Update [`tasks/lessons.md`](tasks/lessons.md) |

## When NOT to use (light mode)

Skip heavy orchestration (no subagent swarm, no fake “test green” claims without an app):

| Light mode only | Examples |
|-----------------|----------|
| Pure PRD / docs edits | `figma-docs/*` glossary, competitive notes |
| Single-file typo or link fix | Broken markdown link |
| Spec drafting with **no runnable app** | Phase −1 bootstrap, open-decision notes |
| Brainstorming / scope memos without code | Journey vault positioning memos |

**Phase −1 (bootstrap):** plan + checklist + git verify only. Do **not** invent product UI tests or Chrome MCP visual runs until Phase 0 has a runnable surface.

---

## Phase gates

| Phase | Name | Orchestration intensity |
|-------|------|-------------------------|
| **−1** | Bootstrap (docs, agent OS, git, scaffold) | Light — this file + `tasks/` + rules |
| **0** | Foundations (core + npm + docs site) | Full — tests required |
| **0.5** | Journey Clipboard Vault MVP | Full — paste-next verify; see `figma-docs/11` |
| **1** | Framework DX | Full |
| **2** | Extension | Full + Chrome MCP for extension UX |
| **3** | CLI + agent skills | Full |
| **4** | Fidelity & power (stretch) | Full; guided auto-walk / plugin DnD remain stretch |

Source of truth for phase bullets: [`figma-docs/10-roadmap-and-open-decisions.md`](figma-docs/10-roadmap-and-open-decisions.md).

Do **not** start Phase 0 code until the human says **“start Phase 0”**.

---

## 1. Plan Mode Default

- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately — don't keep pushing
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity
- During Phase −1 / docs-only work: short plan or checklist in `tasks/todo.md` is enough

## 2. Subagent Strategy

- Use subagents liberally to keep main context window clean **when implementing or researching code**
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution
- Skip subagents for trivial docs edits

## 3. Self-Improvement Loop

- After ANY correction from the user: update `tasks/lessons.md` with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for this project

## 4. Verification Before Done

- Never mark a task complete without proving it works **for that phase**
- Phase −1: files on disk + git status / push result is enough
- Phase 0+: run tests, check logs, demonstrate correctness
- UI surfaces: Chrome DevTools MCP visual verification (screenshots / snapshot) for user-facing changes
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"

## 5. Demand Elegance (Balanced)

- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes — don't over-engineer
- Challenge your own work before presenting it

## 6. Autonomous Bug Fixing

- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests — then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how
- Applies once CI / test harness exists (Phase 0+)

---

## Task Management

1. **Plan First**: Write plan to `tasks/todo.md` with checkable items
2. **Verify Plan**: Check in before starting implementation (unless user said “just do it”)
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level summary at each step
5. **Document Results**: Add review section to `tasks/todo.md`
6. **Capture Lessons**: Update `tasks/lessons.md` after corrections
7. **Maintain phases**: Keep `tasks/phases.md` status accurate

---

## Core Principles

- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.
- **Product constraints**: Never vendor Figma `capture.js`; no invented Figma MCP vault-blob import; Journey DnD-to-canvas and AI redesign are non-MVP — see `.cursor/rules/` and `figma-docs/`.
