---
name: feature-design
description: "Turn ideas into fully formed designs through structured dialogue. Gathers requirements via interactive questions before designing. Use when planning new features or significant changes."
---

# Feature Design Assistant

Turn ideas into fully formed designs through structured information gathering and collaborative validation.

## Phase 1: Context Discovery

Explore the codebase to understand:
- Project structure and tech stack
- Existing patterns and conventions
- Related features or modules
- Recent changes in relevant areas

## Phase 2: Structured Information Gathering

Use **AskUserQuestion** to batch collect information. Each call can ask up to 4 questions.

### Round 1: Core Requirements

```json
{
  "questions": [
    {
      "question": "What is the primary goal of this feature?",
      "header": "Goal",
      "multiSelect": false,
      "options": [
        { "label": "New Functionality", "description": "Add entirely new capability" },
        { "label": "Enhancement", "description": "Improve or extend existing feature" },
        { "label": "Bug Fix", "description": "Fix incorrect behavior" },
        { "label": "Refactoring", "description": "Improve code quality without changing behavior" }
      ]
    },
    {
      "question": "Who are the primary users of this feature?",
      "header": "Users",
      "multiSelect": true,
      "options": [
        { "label": "End Users", "description": "External customers" },
        { "label": "Admins", "description": "Internal administrators" },
        { "label": "Developers", "description": "Other devs using APIs/SDKs" },
        { "label": "System", "description": "Automated processes" }
      ]
    },
    {
      "question": "What is the expected scope?",
      "header": "Scope",
      "multiSelect": false,
      "options": [
        { "label": "Small (1-2 days)", "description": "Single component, limited changes" },
        { "label": "Medium (3-5 days)", "description": "Multiple components, moderate complexity" },
        { "label": "Large (1-2 weeks)", "description": "Cross-cutting, significant changes" },
        { "label": "Unsure", "description": "Need to explore further" }
      ]
    },
    {
      "question": "Are there hard deadlines or constraints?",
      "header": "Timeline",
      "multiSelect": false,
      "options": [
        { "label": "Urgent", "description": "Need this ASAP" },
        { "label": "This Sprint", "description": "Within current sprint" },
        { "label": "Flexible", "description": "Quality over speed" },
        { "label": "Planning Only", "description": "Designing now, implementing later" }
      ]
    }
  ]
}
```

### Round 2: Technical Requirements

```json
{
  "questions": [
    {
      "question": "Which layers will this feature touch?",
      "header": "Layers",
      "multiSelect": true,
      "options": [
        { "label": "Data Model", "description": "Database schema, models, migrations" },
        { "label": "Business Logic", "description": "Services, domain logic" },
        { "label": "API", "description": "REST/GraphQL endpoints" },
        { "label": "UI", "description": "Frontend components" }
      ]
    },
    {
      "question": "Key quality requirements?",
      "header": "Quality",
      "multiSelect": true,
      "options": [
        { "label": "High Performance", "description": "High load or very fast" },
        { "label": "Strong Security", "description": "Sensitive data, access control" },
        { "label": "High Reliability", "description": "Cannot fail, needs redundancy" },
        { "label": "Easy Maintenance", "description": "Easily understood and modified" }
      ]
    },
    {
      "question": "How should errors be handled?",
      "header": "Errors",
      "multiSelect": false,
      "options": [
        { "label": "Fail Fast", "description": "Stop immediately on error" },
        { "label": "Graceful Degrade", "description": "Continue with reduced functionality" },
        { "label": "Retry & Recover", "description": "Automatic retry with recovery" },
        { "label": "Context Dependent", "description": "Different strategies per case" }
      ]
    },
    {
      "question": "Does this need external integrations?",
      "header": "Integrations",
      "multiSelect": true,
      "options": [
        { "label": "Database", "description": "New tables, queries, migrations" },
        { "label": "External APIs", "description": "Third-party service calls" },
        { "label": "Message Queue", "description": "Async processing, events" },
        { "label": "None", "description": "No external integrations" }
      ]
    }
  ]
}
```

### Round 3: Visual & UI Preferences (conditional)

**Only ask this round if the user selected "UI" in Layers (Round 2) or the feature has a visual component.**

```json
{
  "questions": [
    {
      "question": "Existe um design system ou paleta de cores definida para o projeto?",
      "header": "Design System",
      "multiSelect": false,
      "options": [
        { "label": "Sim, já definido", "description": "Usar design system/paleta existente do projeto" },
        { "label": "Referências visuais", "description": "Tenho referências (sites, apps, screenshots) para compartilhar" },
        { "label": "Definir agora", "description": "Quero escolher estilo visual e cores nesta sessão" },
        { "label": "Sem preferência", "description": "Deixar a cargo do Claude baseado no contexto" }
      ]
    },
    {
      "question": "Qual o tom visual desejado?",
      "header": "Estilo",
      "multiSelect": false,
      "options": [
        { "label": "Minimalista", "description": "Clean, muito espaço em branco, tipografia forte" },
        { "label": "Corporativo", "description": "Profissional, sóbrio, confiança" },
        { "label": "Vibrante", "description": "Cores fortes, dinâmico, moderno" },
        { "label": "Dark/Tech", "description": "Tema escuro, estética tech/dev" }
      ]
    },
    {
      "question": "Requisitos de acessibilidade?",
      "header": "A11y",
      "multiSelect": true,
      "options": [
        { "label": "WCAG AA", "description": "Contraste mínimo, navegação por teclado" },
        { "label": "WCAG AAA", "description": "Máximo nível de acessibilidade" },
        { "label": "Mobile-first", "description": "Priorizar experiência mobile" },
        { "label": "Básico", "description": "Semântica HTML correta, sem requisitos extras" }
      ]
    }
  ]
}
```

### Round 4: Clarifying Questions (context-dependent)

Based on previous answers, ask follow-up questions specific to the choices made.

## Phase 3: Approach Exploration

Propose 2-3 approaches with trade-offs:

```markdown
### Option A: [Name] (Recommended)
**Pros:** ... | **Cons:** ... | **Best for:** ...

### Option B: [Name]
**Pros:** ... | **Cons:** ... | **Best for:** ...
```

Use AskUserQuestion to confirm approach choice.

## Phase 4: Design Document

After approach is chosen, use `/system-design` for the full architecture if needed.

Otherwise, write a compact design to `docs/designs/YYYY-MM-DD-<topic>.md`:

```markdown
# Feature: [Name]
## Summary — [1-2 sentences]
## Requirements — [from Phase 2]
## Approach — [chosen option]
## Implementation Tasks
- [ ] **Task** `priority:1` `phase:model`
  - files: src/file.ts, tests/file.test.ts
  - [ ] Write test → implement → verify → commit
```

## Phase 5: Execution Handoff

Ask user how to proceed:
- **Execute Now** — start implementing tasks
- **New Session** — save design, implement in fresh session
- **Later** — save design for future implementation

## Completion Rule (IMPORTANT)
- All 5 phases MUST be completed before implementation begins
- If the user redirects the conversation mid-flow, acknowledge and return to pending phases
- Never skip Phase 3 (approach exploration) or Phase 5 (execution handoff)
- Minimum: complete Rounds 1-2 of Phase 2 before any code is written

## Key Principles
- Batch questions efficiently (use all 4 slots)
- Use multiSelect for non-exclusive options
- Mark recommendations with "(Recommended)"
- Progressive refinement: general → specific
- YAGNI ruthlessly — remove unnecessary features
