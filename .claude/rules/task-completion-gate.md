---
description: Require evidence before marking tasks as done in tracking docs or TodoWrite
paths:
  - "docs/roadmap.md"
---

# Task Completion Gate

## TodoWrite Tasks
- Mark each task as `done` IMMEDIATELY after completing it — not in batch
- Never mark a TodoWrite task as done if the implementation is incomplete
- If you stop mid-phase (context limit, error, etc.), leave remaining tasks as `in_progress` or `pending`

## Roadmap / Tracking Documents
Before changing `- [ ]` to `- [x]` in roadmap.md or any tracking document:

1. **Verify the artifact exists**: Use Glob to confirm expected files are present
2. **Verify tests pass** (if applicable): Run `npx vitest --run <related-test>`
3. **If you cannot verify**: Mark with `- [~]` (partial) and add a note, or ask the user

Never mark tasks complete based solely on:
- Summaries from /load-docs or other skills
- Assumptions from git log messages
- User statements without cross-checking

## Anti-patterns
- Do NOT mark 5 tasks done at the end — mark each one as you finish it
- Do NOT run tests on half-implemented code and then mark tasks as done
- Do NOT silently stop working without reporting progress
