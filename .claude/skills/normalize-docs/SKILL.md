---
name: normalize-docs
description: "Normalize and restructure project docs (spec, blueprint, roadmap) to fit the project template. Splits large docs, reorganizes content, and ensures consistency. Usage: /normalize-docs [filename or 'all']"
context: fork
agent: general-purpose
---

# Normalize Project Documentation

**Target:** $ARGUMENTS (default: all .md files in docs/)

## Goal:
Take docs that may be in any format, too large, or poorly structured, and restructure them to match the project's expected templates while preserving ALL original content.

## Steps:

### 1. Analyze the current doc
- Read the target file(s) in docs/
- Count total lines (`wc -l`)
- Identify the doc type by content (spec, blueprint, roadmap/todo, or other)

### 2. Classify the document type

**spec.md** should contain:
- Purpose / Project description
- Scope (included/excluded)
- Functional Requirements (grouped by feature)
- Non-Functional Requirements (performance, availability, security, scalability)
- Constraints (technical, business, regulatory)

**blueprint.md** should contain:
- Tech Stack
- Architecture Overview
- Directory Structure
- Components and responsibilities
- Data Model
- APIs / Endpoints
- Key Patterns (design patterns, state management, data flow)
- Infrastructure
- External Dependencies

**roadmap.md / todo.md** should contain:
- Phases with targets/dates
- Current Sprint / Focus
- Backlog

### 3. Restructure the content

**If wrong structure:** Reorganize sections to match the expected template above. Move content to the correct section headers.

**If mixed content:** If a single doc contains both spec AND blueprint content, split into separate files:
- Requirements/features → docs/spec.md
- Architecture/tech/components → docs/blueprint.md
- Tasks/phases/timeline → docs/roadmap.md

**If too large (>300 lines per file):**
- Summarize verbose sections (keep essence, remove filler)
- Extract detailed sub-topics into separate files: docs/spec-[topic].md
- Keep the main file as an index with references to sub-files
- Example: docs/spec.md (index, ~100 lines) + docs/spec-auth.md + docs/spec-payments.md

**If too small or vague:**
- Keep as-is but add the missing template sections with [EDIT] placeholders
- Flag sections that need more detail

### 4. Apply formatting standards
- Add header: `<!-- Use /load-docs [name] to load this efficiently -->`
- Use ## for main sections, ### for subsections
- Use bullet points for lists, not paragraphs
- Use tables for comparisons and structured data
- Keep language consistent (match the original doc's language)

### 5. Register new files
- If any new files were created from splitting, run the steps from /add-doc for each:
  - Update .claude/rules/docs-awareness.md
  - Confirm the new file is discoverable by /load-docs

### 6. Report
Output a summary:
```
📋 Normalization Report:

Files processed: [list]
Files created: [list of new files from splits]
Files modified: [list]

Changes made:
- [file]: [what changed — restructured, split, sections added, etc.]

Warnings:
- [any content that was ambiguous or couldn't be classified]
- [sections that need user review]

Action required:
- [EDIT] placeholders that need filling
- Content that needs user verification
```

## Rules:
- NEVER delete original content — restructure and redistribute
- Preserve the original language (Portuguese or English)
- If unsure where content belongs, keep it in the original file and flag it
- Always back up: create docs/[name].backup.md before modifying large files
- Ask the user before splitting a file into multiple files
