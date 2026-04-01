---
name: system-design
description: "Design system architecture with components, data flow, and trade-offs. Usage: /system-design [description]"
context: fork
---

# System Design

**Requirements:** $ARGUMENTS

## Phase 0: Research (OBRIGATÓRIO)

Se os requisitos mencionam conceitos de domínio, metodologias ou padrões
que você não conhece com profundidade (ex: BNPL, Open Banking, LGPD):
1. Use **WebSearch** para pesquisar o conceito
2. Documente: definição, regras-chave, valores padrão/recomendados
3. Use esses dados como base para o design

## Phase 0.5: Validate Requirements

Use **AskUserQuestion** para confirmar:
- Escopo e prioridades (o que é MVP vs. futuro?)
- Restrições técnicas (stack pré-definida? infra existente?)
- Preferências de design (monolito vs. micro? SQL vs. NoSQL?)

Só prossiga após confirmação do usuário.

## Analyze and produce:

### 1. Context
- What problem does this solve?
- Who are the users/consumers?
- What are the constraints (scale, budget, team size)?

### 2. Requirements
- Functional requirements (what it must do)
- Non-functional requirements (performance, availability, security)
- Out of scope (explicit exclusions)

### 3. Component Diagram (ASCII)
```
[Component A] ---> [Component B]
       |                 |
       v                 v
[Component C] <--- [Component D]
```

### 4. Data Flow
- How data moves through the system
- Request/response patterns
- Event flows if applicable

### 5. API Design
- Key endpoints or interfaces
- Request/response shapes
- Error handling strategy

### 6. Data Model
- Core entities and relationships
- Storage strategy (SQL, NoSQL, cache)

### 7. Trade-offs
| Decision | Pros | Cons | Chosen? |
|----------|------|------|---------|

### 8. Visual Identity (if system has frontend/UI)

**Only include this section if the system has a frontend, UI, or user-facing interface.**

Before designing, ask the user using AskUserQuestion:

```json
{
  "questions": [
    {
      "question": "Existe um design system ou padrão visual já definido?",
      "header": "Visual",
      "multiSelect": false,
      "options": [
        { "label": "Sim, usar existente", "description": "Já temos design system/brand guide definido" },
        { "label": "Definir agora", "description": "Quero escolher paleta de cores, tipografia e tom visual" },
        { "label": "Sem preferência", "description": "Decidir baseado no contexto do projeto" }
      ]
    },
    {
      "question": "Qual o tom visual do projeto?",
      "header": "Tom",
      "multiSelect": false,
      "options": [
        { "label": "Minimalista", "description": "Clean, espaço em branco, tipografia forte" },
        { "label": "Corporativo", "description": "Profissional, sóbrio, transmite confiança" },
        { "label": "Vibrante/Moderno", "description": "Cores fortes, dinâmico, interativo" },
        { "label": "Dark/Tech", "description": "Tema escuro, estética técnica" }
      ]
    }
  ]
}
```

Document in the design:
- Color palette (primary, secondary, accent, semantic colors)
- Typography choices (headings, body, code)
- Component style direction (rounded vs sharp, shadows vs flat, spacing density)

### 9. Tech Stack Recommendation
- Based on project constraints and team capabilities
