# State

**Last Updated:** 2026-04-01
**Current Work:** M2 — Planning: separacao Apresentacao + Gestao

---

## Recent Decisions (Last 60 days)

### AD-001: HTML unico sem build step (2026-03-16)

**Decision:** Manter tudo em um unico index.html com CDNs
**Reason:** Simplicidade operacional — roda via file:/// sem servidor
**Trade-off:** Arquivo de 261KB, sem code splitting
**Impact:** v1 implementada assim. v2 pode separar em dois HTMLs (Apresentacao + Gestao)

### AD-002: Excel morre apos carga inicial (2026-04-01)

**Decision:** Excel e usado apenas para carga inicial. Apos importacao, ferramenta de Gestao e a fonte de verdade
**Reason:** Evitar manter duas fontes (Excel + ferramenta). Gestores nao precisam mais do Excel.
**Trade-off:** Sem fallback para Excel se ferramenta falhar
**Impact:** Scanner nao le mais Excel; le JSON da ferramenta + filesystem

### AD-003: projects-map.json como vinculo processo->pasta (2026-03-30)

**Decision:** JSON separado para mapear processos a pastas de projeto
**Reason:** Desacoplar do Excel; permitir gestao pelo painel
**Trade-off:** Mais um arquivo para manter
**Impact:** Scanner usa projects-map.json para localizar artefatos e calcular EAP

### AD-004: PRD como documento autoritativo (2026-04-01)

**Decision:** `docs/prd_requisitos.md` e o PRD canonico com separacao Apresentacao vs Gestao
**Reason:** PRD cobre personas, user stories, regras de negocio, modelo ROI, data model, arquitetura v2
**Trade-off:** docs/spec.md fica como referencia historica v1
**Impact:** Todo planejamento e implementacao parte do PRD

### AD-005: Duas aplicacoes separadas (2026-04-01)

**Decision:** Separar em Apresentacao (read-only, Blob) e Gestao (lider, local)
**Reason:** Stakeholders precisam de URL compartilhavel; lider precisa de controle operacional
**Trade-off:** Dois codebases para manter; necessidade de publicacao (PUT Blob)
**Impact:** Apresentacao = HTML estatico servido do Blob. Gestao = serve.mjs local.

### AD-006: Cenario B — local + Azure Blob Storage (2026-04-01)

**Decision:** Gestao roda local, publica snapshot no Azure Blob para Apresentacao
**Reason:** Equilibrio entre simplicidade (sem backend completo) e acessibilidade (URL publica)
**Trade-off:** Sem edicao concorrente, sem push notifications
**Impact:** Blob versionado serve como audit trail. Referencia: HierarquiaApp.

### AD-007: Scanner como agente de sinais (2026-04-01)

**Decision:** Scanner atualiza automaticamente e marca no audit trail. Lider pode reverter.
**Reason:** Manter dados frescos sem perder controle do lider
**Trade-off:** Pode gerar conflito se scanner e lider divergem
**Impact:** Toda atualizacao do scanner fica registrada; revert e um clique

### AD-008: Modelo propose & approve para gestores (2026-04-01)

**Decision:** Gestores podem editar conteudo/PRD, reportar progresso, registrar bloqueios, informar ganhos, submeter novos processos. Nao podem mudar fase, excluir ou alterar scoring. Tudo fica "Pendente validacao".
**Reason:** Descarregar lider sem perder controle
**Trade-off:** Complexidade de UI/workflow
**Impact:** Lider tem fila de pendencias no painel

### AD-009: ROI com dois momentos (2026-04-01)

**Decision:** Estimativa no cadastro (antes) + real na entrega (depois). Calculo automatico.
**Reason:** Demonstrar valor do programa para diretoria com dados concretos
**Trade-off:** Depende de gestores preencherem dados de ganho real
**Impact:** Card de ROI na Visao Executiva. Campos nao obrigatorios na carga inicial.

---

## Active Blockers

_Nenhum blocker ativo_

---

## Lessons Learned

### L-001: Mapeamento processo->pasta incompleto

**Context:** 1 de 38 processos com pasta vinculada
**Problem:** Scanner nao calcula EAP real sem pasta
**Solution:** Completar mapeamento antes de implementar M2
**Prevents:** KPIs e alertas imprecisos

---

## Quick Tasks Completed

| #   | Description              | Date       | Commit  | Status  |
| --- | ------------------------ | ---------- | ------- | ------- |
| 001 | TLC spec-driven init     | 2026-04-01 | -       | Done    |
| 002 | PRD reescrito v2         | 2026-04-01 | -       | Done    |

---

## Deferred Ideas

- [ ] Export PDF do dashboard — Capturada durante: M1
- [ ] Autenticacao multi-usuario (roles) — Capturada durante: M1
- [ ] Integracao OData/SAP — Capturada durante: M1
- [ ] Dashboards customizaveis pelo usuario — Capturada durante: M2 planning
- [ ] Notificacoes e-mail/Teams — Capturada durante: M2 planning

---

## Todos

> Tracker detalhado com todas as fases e tarefas: ver `todo.md` (raiz do projeto)

Resumo dos pre-requisitos (Fase 0):
- [ ] Completar mapeamento processo->pasta via /project-mapping (prerequisito M2)
- [ ] Verificar processos #2 e #4 (datas passadas) — tem pastas reais em C:\Projetos\?
- [ ] Planejar arquitetura v2 (separacao Apresentacao + Gestao)
- [ ] Definir estrutura do Azure Blob Storage

---

## Preferences

**Model Guidance Shown:** never
