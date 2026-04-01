---
paths:
  - "src/**/*"
---

# Skill Triggers (MANDATORY GATES)

Rules are BLOCKING REQUIREMENTS. Invoke skill BEFORE/AFTER coding as specified.
State trigger: "Trigger: [name] → invocando /skill"

## PRE-IMPLEMENTATION (invoke BEFORE coding)

| Trigger | Condition | Skill | Exception |
|---|---|---|---|
| new_feature | new feature, >5 files expected | `/feature-design` | bug fix or <3 files |
| frontend | create/modify .tsx with JSX | `/frontend-design` | <10 lines (typo, class, import) |
| architecture | data flow, infra, DB schema changes | `/system-design` | changes within existing module pattern |
| new_module | new directory in `src/modules/` | `/new-feature Name` | none |
| need_context | task needs arch/spec/domain knowledge | `/load-docs [name]` | already loaded or trivial task |
| ui_review | after building UI forms/nav/interactive | `/ui-ux [component]` | non-interactive (pure display) |

## POST-IMPLEMENTATION (invoke AFTER coding)

| Trigger | Condition | Action | Exception |
|---|---|---|---|
| quality | >30 modified lines | agent `code-reviewer` | test-only changes |
| security | files match: auth/token/secret/password/crypto/session/.env | agent `security-reviewer` | none |
| simplify | feature complete (all tasks done) | `/simplify` | none |
| pre_commit | commit with >30 lines | verify: code-reviewer ran + security-reviewer if applicable | none |
| commit | tests pass, reviews done | `/commit` | none |

## MAINTENANCE (invoke when relevant)

| Trigger | Condition | Skill |
|---|---|---|
| new_doc | new file in `docs/` | `/add-doc file.md description` |
| messy_docs | docs >300 lines or inconsistent | `/normalize-docs [file\|all]` |
| new_structure | new project or major directory | `/init-structure [path]` |
| session_end | end of session or reviews pending | `/sync-reviews [project]` |

## Execution order (when multiple triggers match)

1. `/load-docs` → 2. `/feature-design` or `/system-design` → 3. `/frontend-design` → 4. implement → 5. `/ui-ux` + `code-reviewer` + `security-reviewer` → 6. `/simplify` → 7. `/commit`

## NEVER

- Code .tsx without `/frontend-design`
- New feature without `/feature-design`
- New module without `/new-feature`
- Commit without `/commit`
- Commit >30 lines without code-reviewer confirmation
- Commit security files without security-reviewer
- Create docs without `/add-doc`
- Skip gates "to save time" — rework costs MORE
