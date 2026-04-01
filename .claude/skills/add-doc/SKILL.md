---
name: add-doc
description: "Register a new doc in docs/ so Claude knows about it. Updates docs-awareness rule and load-docs skill. Usage: /add-doc filename.md [short description]"
---

# Add Project Document

**Arguments:** $ARGUMENTS

Parse arguments: first word is the filename (without docs/ prefix), rest is the description.

## Steps:

1. **Verify the file exists** in `docs/`. If not, ask the user if they want to create it with a template.

2. **Add header** to the doc file if missing:
   ```markdown
   <!-- Use /load-docs [name] to load this efficiently -->
   ```

3. **Update `.claude/rules/docs-awareness.md`**: Add the new doc to the checklist. Insert a new line like:
   ```
   - Check `docs/[filename]` for [description].
   ```

4. **Update `.claude/skills/load-docs/SKILL.md`**: Add the mapping in the file list:
   ```
   - "[name-without-extension]" → docs/[filename]
   ```

5. **Update `CLAUDE.md`**: If the doc is important enough, no action needed — docs-awareness rule handles discovery automatically.

6. **Confirm** what was updated.

## Rules:
- Use the filename without `.md` extension as the shorthand name for /load-docs
- Keep docs-awareness.md concise (one line per doc)
- Do NOT load the doc content into context — just register it
