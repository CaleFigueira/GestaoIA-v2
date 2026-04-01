---
name: commit
description: "Create a conventional commit with proper format. Use when ready to commit changes."
---

# Conventional Commit

## IMPORTANT: Minimize user confirmations
- Run independent git commands IN PARALLEL (single message, multiple tool calls)
- Combine sequential commands with `&&` when possible
- Target: max 3 tool calls for a standard commit (gather → stage+commit → verify)

## Step 1: Gather info (ALL IN PARALLEL — single message)
Run these 3 commands simultaneously:
- `git branch --show-current`
- `git status` + `git diff` (combine: `git status && git diff`)
- `git log --oneline -5`

## Step 2: Pre-flight (stop only if needed)
- If on main/master → create branch with `git checkout -b <type>/<scope>` (ask name or infer)
- If >15 files → warn user, suggest splitting
- If prisma/schema.prisma changed → run `npx prisma validate`
- If feat touching auth/crypto → run `security-reviewer` agent

## Step 3: Stage + Commit (single command with &&)
Combine into ONE command:
```bash
git add file1 file2 ... && git commit -m "$(cat <<'EOF'
type(scope): description

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"
```

## Step 4: Verify (only if needed)
- `git status` after commit — only if previous step might have failed
- If pre-commit hook fails: fix, re-stage, NEW commit (never amend)

## Classify type:
- **feat**: New feature / **fix**: Bug fix / **refactor**: No behavior change
- **test**: Tests only / **docs**: Docs only / **chore**: Config, deps
- **style**: Formatting / **perf**: Performance

## Commit format:
```
type(scope): short description (imperative, lowercase, no period)

[optional body: explain WHY, not WHAT]

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Rules:
- Stage specific files by name (never `git add .` or `git add -A`)
- Do NOT commit .env, credentials, or secrets
- Do NOT amend unless explicitly asked
- Use HEREDOC for multi-line messages
- Prefer commits <15 files — split by module if larger
