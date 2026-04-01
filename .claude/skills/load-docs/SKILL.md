---
name: load-docs
description: "Load and summarize project docs efficiently. Evaluates size and returns appropriate summary. Usage: /load-docs [name|all]"
---

# Load Project Documentation

Load and summarize the requested project document from `docs/` directory.

**Document requested:** $ARGUMENTS (default: "all" if empty)

## Steps:

1. Determine which file(s) to load:
   - If argument is "all" or empty: list all .md files in docs/ using `ls docs/*.md`
   - Otherwise: load `docs/$ARGUMENTS.md` (e.g., "spec" → docs/spec.md, "stack-decisions" → docs/stack-decisions.md)

2. For each file, count total lines using `wc -l`

3. Apply size-based strategy:
   - **< 100 lines**: Return full content
   - **100-300 lines**: Return structured summary with key sections and bullet points
   - **> 300 lines**: Return index of sections (## headers) with 1-line summary each, plus line numbers for direct access

4. Always indicate which sections are most relevant to the current task context

## Output format:
```
📄 [filename] ([X] lines) — [strategy used]

[Content/Summary/Index depending on size]

Relevant sections for current work: [list]

⚠️ Este resumo é baseado no conteúdo do documento, não em verificação do código.
Valide com Glob/Grep antes de marcar itens como concluídos.
```
