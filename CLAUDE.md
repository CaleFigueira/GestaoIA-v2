# Gestao IA v2 — Programa de Transformacao Digital

> Bootstrap file. Leia PRIMEIRO em toda nova sessao.

## O que e este projeto

Plataforma web com **duas aplicacoes** para o Programa de Transformacao Digital do Grupo Profarma (38+ processos de automacao com IA em 10 departamentos):

| App | Proposito | Acesso |
|-----|-----------|--------|
| **Apresentacao** | Landing page + dashboards read-only (3 visoes: Executiva, Area, Processo) | URL publica — Azure Blob |
| **Gestao** | CRUD + funil + PMO + scanner + ROI | Local (lider/PMO) |

**Tech stack**: Node.js ESM, HTML + Tailwind CDN, Chart.js 4.x, Sortable.js, Lucide Icons, JSON files (fonte de verdade), Azure Blob Storage.
**Constraint**: Sem build step (AD-001). Sem banco. Gestao roda local via serve.mjs.

## Onde encontrar o que

| O que | Onde | Como carregar |
|-------|------|---------------|
| Visao, personas, goals, arquitetura | `.specs/project/PROJECT.md` | Leia direto (curto) |
| Milestones e features | `.specs/project/ROADMAP.md` | Leia direto (curto) |
| Decisoes, blockers, lessons, memoria | `.specs/project/STATE.md` | Leia direto (curto) |
| PRD completo (requisitos, user stories, regras) | `docs/prd_requisitos.md` | `/load-docs prd_requisitos` (38KB) |
| Spec v1 (referencia historica) | `docs/spec.md` | `/load-docs spec` |
| ADRs de stack | `docs/stack-decisions.md` | `/load-docs stack-decisions` |
| Dados (processos, backlog, indicadores) | `data/*.json` | Leia conforme necessidade |
| Mapeamento processo→pasta | `data/projects-map.json` | Leia direto |
| Scanner de projetos | `scanner/scan-projects.mjs` | Leia conforme necessidade (29KB) |
| Tracker de tarefas | `todo.md` | Leia direto |

**Regra**: NAO carregue tudo de uma vez. Carregue apenas o que a tarefa exige. Use `/load-docs` para docs grandes.

## Status atual

**Milestone atual**: M2 — Separacao Apresentacao + Gestao (PLANNING)
**M1**: COMPLETE (dashboard funcional com scanner, kanban, charts, VEP)
**Pre-requisito critico**: Mapeamento processo→pasta — apenas 1/38 vinculados. Completar via `/project-mapping` antes de implementar M2.
**Tarefas detalhadas**: ver `todo.md`

## Regras (OBRIGATORIAS)

As regras em `.claude/rules/` sao carregadas automaticamente. Destaques:

1. **Avaliar skills ANTES de implementar** — regra `skill-triggers.md` define gates PRE e POST obrigatorios. Ordem: `/load-docs` → `/feature-design` ou `/system-design` → `/frontend-design` → implementar → review → `/simplify` → `/commit`
2. **Planejar antes de executar** — regra `phase-execution.md`. Ler roadmap, registrar tasks, executar uma a uma.
3. **Verificar antes de marcar done** — regra `task-completion-gate.md`. Glob/Grep para confirmar artefatos.
4. **Consultar docs antes de construir** — regra `docs-awareness.md`. Verificar PRD, spec, roadmap, stack-decisions.

## Skills disponiveis

Use `/` + nome para invocar. Skills relevantes para este projeto:

| Quando | Skill |
|--------|-------|
| Planejar feature nova | `/feature-design` |
| Projetar arquitetura | `/system-design` |
| Construir UI | `/frontend-design` |
| Carregar docs sem encher contexto | `/load-docs [nome]` |
| Mapear processos→pastas | `/project-mapping` |
| Revisar codigo apos implementar | `/simplify` |
| Commitar | `/commit` |
| Planejamento completo (specify→design→tasks→execute) | `/tlc-spec-driven` |

## Convencoes

- **Idioma**: Portugues para conteudo, termos tecnicos em ingles quando natural
- **Dados**: JSON files sao fonte de verdade. Excel morre apos carga inicial (AD-002)
- **Scanner**: Agente de sinais — le filesystem, atualiza JSON, registra no audit trail (AD-007)
- **Commits**: Via `/commit`. Conventional commits. Nunca `git add .`
- **Arquivos HTML**: Um por app (Apresentacao + Gestao). Sem build step.
- **Referencia visual**: HierarquiaApp (mesmo modelo, ja em producao)
