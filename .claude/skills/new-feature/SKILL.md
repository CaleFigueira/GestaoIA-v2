---
name: new-feature
description: "Scaffold a new feature following project patterns. Creates files, tests, and exports. Usage: /new-feature FeatureName"
---

# New Feature Scaffold

**Feature name:** $ARGUMENTS

## Steps:
1. Read 1-2 similar existing features to understand project conventions
2. Check docs/spec.md for requirements related to this feature
3. Create feature branch: `git checkout -b feature/[feature-name]`
4. Scaffold files in appropriate src/ subdirectory
5. Create corresponding test file(s) in tests/
6. Update barrel exports (index.ts) if project uses them
7. Write initial tests (at minimum: module exports correctly)
8. Run tests to verify

## Rules:
- ALWAYS check existing patterns before creating files
- Follow the established directory structure
- Use kebab-case for file names
- Do NOT add dependencies without asking the user
- Match naming conventions found in existing code
