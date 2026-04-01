---
name: simplify
description: "Review recently changed code for duplication, over-engineering, and reuse opportunities. Suggest simplifications."
---

# Simplify Code

## Steps:
1. Run `git diff` to see recent changes
2. Read modified files in full
3. Search for existing utilities/helpers that could be reused (Grep for similar patterns)

## Look for:
- **Duplication**: Same logic in multiple places → extract to shared util
- **Over-engineering**: Abstractions for single-use cases → inline them
- **Dead code**: Unused imports, functions, variables → remove
- **Unnecessary complexity**: Nested ternaries, deep callbacks → simplify
- **Existing utils**: Project already has a helper for this → reuse it
- **Magic values**: Hardcoded strings/numbers → extract to constants

## Rules:
- Do NOT add new abstractions unless there are 3+ uses
- Prefer simple, readable code over clever code
- Three similar lines are better than a premature abstraction
- Keep changes focused — simplify only what was recently modified
- Run tests after each simplification to verify behavior is unchanged

## Output:
For each suggestion:
```
📍 file:line — what to simplify
Before: [current code snippet]
After: [simplified version]
Why: [explanation]
```
