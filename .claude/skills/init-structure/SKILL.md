---
name: init-structure
description: "Generate CLAUDE.md files for each project subdirectory based on blueprint.md and existing code. Usage: /init-structure [src-path]"
---

# Initialize Directory CLAUDE.md Files

**Target path:** $ARGUMENTS (default: "src")

## Steps:

### 1. Understand the project
- Read docs/blueprint.md for architecture and directory structure
- If no blueprint, scan the target directory: `ls -R $ARGUMENTS/`
- Identify each subdirectory's purpose from existing code or blueprint

### 2. For each subdirectory, create a CLAUDE.md
Keep each file SHORT (15-30 lines max). Only include:
- What this directory contains (1 line)
- Key patterns/conventions specific to THIS directory (3-5 rules)
- What to avoid in this directory (2-3 anti-patterns)
- Related directories (1-2 references)

### 3. Common directory templates

**src/CLAUDE.md** (general source rules):
```markdown
# Source Code
All source code lives here. Follow project code style rules.
- Import aliases: use @/ prefix for absolute imports
- Every module should have a corresponding test
- Keep files under 200 lines — split if larger
```

**src/components/CLAUDE.md**:
```markdown
# Components
UI components. One component per file.
- Use composition over inheritance
- Props interface defined at top of file
- Colocate styles with component
- No business logic here — delegate to hooks/services
- Related: src/hooks/ for shared logic
```

**src/services/CLAUDE.md**:
```markdown
# Services
Business logic and API clients.
- Each service handles one domain (auth, users, payments)
- Return typed responses, throw typed errors
- No UI imports — services are framework-agnostic
- Related: src/types/ for shared interfaces
```

**src/utils/CLAUDE.md**:
```markdown
# Utilities
Pure utility functions. No side effects.
- Every function must be unit tested
- No external dependencies if possible
- Generic and reusable across the project
```

**src/auth/CLAUDE.md**:
```markdown
# Authentication
Security-critical code. Extra caution required.
- Never log tokens or credentials
- Validate all inputs with schema validation
- Use environment variables for secrets
- See .claude/rules/security.md for full security rules
```

### 4. Adapt to actual project
- If directories differ from templates above, generate content based on:
  - Existing files in the directory (read 1-2 to understand patterns)
  - Blueprint description of that module
  - Naming conventions already in use
- Do NOT create CLAUDE.md for empty directories
- Do NOT create CLAUDE.md for directories with only 1-2 files (not worth the overhead)

### 5. Report
List all CLAUDE.md files created with a 1-line summary of each.

## Rules:
- Keep each CLAUDE.md under 30 lines — brevity is critical for context savings
- Do NOT duplicate rules from root CLAUDE.md or .claude/rules/
- Only add rules SPECIFIC to that directory
- Skip directories that don't need special guidance
