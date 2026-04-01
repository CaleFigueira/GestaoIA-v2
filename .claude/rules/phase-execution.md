---
description: Enforces discipline when executing roadmap phases or sprint tasks
paths:
  - "docs/roadmap.md"
---

# Phase Execution Rules

## When user asks to implement a phase/sprint:

### 1. Plan First
- Read the roadmap to identify ALL tasks in the requested phase
- Register ALL tasks in TodoWrite with status `in_progress` or `pending`
- Present the task list to the user before starting

### 2. Execute Sequentially
- Implement tasks one by one in logical order
- Mark each TodoWrite item as `done` IMMEDIATELY after completing it
- Never skip a task without explaining why
- Never batch-complete tasks — one at a time

### 3. Tests Come Last
- Do NOT run the full test suite until ALL tasks of the phase are implemented
- Exception: if auto-test hooks run on individual files, that's fine (they're automatic)
- Exception: if the user explicitly asks to test mid-phase
- Running tests on incomplete implementation wastes context and produces misleading failures

### 4. Context Awareness
- If you notice context is getting large (~60% consumed), STOP implementing and notify the user:
  - "Estou atingindo o limite de contexto."
  - "Tasks concluídas: [list with evidence]"
  - "Tasks restantes: [list]"
  - "Recomendo continuar em uma nova sessão."
- Do NOT start a new task if you're unlikely to finish it before context limit
- Do NOT run tests on partially-implemented phase just because you're stopping

### 5. Completion
- After ALL tasks are done, run tests
- Update roadmap.md only after verifying artifacts exist (per task-completion-gate.md):
  - Marcar tarefas concluídas com `[x]` na fase correspondente
  - Reescrever Current Sprint para refletir a fase ativa (remover itens de fases anteriores)
  - Atualizar ANTES de reportar conclusão ao usuário
- Present a summary of what was implemented

### 6. Pos-Phase Checklist (BLOQUEANTE)
Apos marcar a ULTIMA task como `done`, executar NESTA ORDEM antes de reportar conclusao:
1. Verificar artefatos com Glob/Grep (evidence antes de marcar no roadmap)
2. Atualizar `docs/roadmap.md`: marcar `[x]` nas tasks, atualizar Current Sprint
3. **Avaliar e rodar agents de `.claude/agents/`** conforme a tabela abaixo:

| Agent | Quando rodar | Condicao |
|-------|-------------|----------|
| `code-reviewer` | Sempre | >30 linhas modificadas na fase |
| `security-reviewer` | Sempre | Arquivos com auth/token/secret/password/crypto/session/.env |
| `performance-analyzer` | Fases com UI ou data processing | Apresentacao (fases 8-12), Scanner (fase 13), serve.mjs |
| `review-analyzer` | Apos rodar code-reviewer + security-reviewer | Consolida findings e sugere acoes |
| `explorer` | Quando houver duvida sobre impacto | Verificar se mudancas afetaram outros modulos |

**Regra**: Avaliar TODOS os agents ao final de cada fase. Rodar no minimo `code-reviewer`. Registrar quais agents foram executados no resumo da fase.

4. Somente entao reportar conclusao ao usuario com resumo do que foi implementado, incluindo quais agents foram executados e seus resultados

Nunca reportar "phase concluida" antes de completar os itens 1, 2 e 3 acima.
