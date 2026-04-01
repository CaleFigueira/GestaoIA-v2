# Roadmap

**Current Milestone:** M2 — Separacao Apresentacao + Gestao
**Status:** Planning

---

## M1 — Core Dashboard v1 (COMPLETE)

**Goal:** Dashboard funcional com todas as secoes, scanner e servidor local
**Status:** COMPLETE

### Features (all COMPLETE)

- **Scanner de Projetos (RF-S01)** — Le pastas + JSONs, monta EAP, gera data/projects.json
- **Hero + KPIs (RF-A02)** — 6 cards KPI animados, glassmorphism
- **Secao Institucional (RF-A01)** — Texto, metodologia scoring, grid areas, cronograma
- **Timeline (RF-A03)** — Timeline vertical Fev/2026-Jun/2027, filtro por area
- **Lista de Processos + Modal EAP** — Grid filtravel, modal com stepper, radar, horas
- **Alertas Automaticos (RF-G06)** — 6 tipos de alerta
- **Kanban Board (RF-G03)** — 8 colunas, drag-and-drop, gates, localStorage
- **Dashboard/Graficos** — 7 charts Chart.js
- **VEP (RF-A02)** — Calculo, meta, gauge
- **Servidor Local** — serve.mjs + POST /api/save
- **Painel de Gestao basico** — CRUD, auto-save, pastas orfas

---

## M2 — Separacao Apresentacao + Gestao

**Goal:** Separar em duas aplicacoes distintas com dados compartilhados via Blob
**Status:** Planning

### Features — Apresentacao

**Landing Page (RF-A01)** - PLANNED
- O que e o programa + metodologia + grid areas
- Navegacao para as 3 visoes

**Visao Executiva (RF-A02)** - PLANNED
- KPIs de impacto, semaforo do mes, card ROI, tendencia, top 3 entregas
- Status donut, gauge VEP, cronograma macro
- Sem kanban, sem alertas tecnicos

**Visao por Area (RF-A03)** - PLANNED
- Filtro automatico por URL (?area=X)
- Cards da area, cronograma filtrado, ganhos da area, radar

**Visao de Processo (RF-A04)** - PLANNED
- Link direto (?processo=X)
- Ficha completa, EAP, previsao, ganhos

**Compartilhamento (RF-A05)** - PLANNED
- URLs compartilhaveis, servido do Azure Blob

### Features — Gestao

**CRUD Completo (RF-G01)** - IN PROGRESS (basico existe)
- Formulario com 5 fieldsets, scoring automatico

**Funil de Entrada (RF-G02)** - PLANNED
- Link com formulario para gestores, status "Proposto", fila de validacao

**Kanban PMO (RF-G03)** - COMPLETE (evoluir)
- 8 colunas, gates, reconciliacao com scanner

**Mapeamento 1:N (RF-G04)** - IN PROGRESS
- 1 de 38 processos mapeados

**Overrides Manuais (RF-G05)** - COMPLETE (basico)

**Alertas (RF-G06)** - COMPLETE (evoluir com "Pendente validacao")

**Checklist de Tarefas (RF-G07)** - PLANNED
- Sincronizado com roadmap.md/todo.md, tarefas manuais

**Comentarios e Atividade (RF-G08)** - PLANNED
- Timeline por processo, acoes automaticas + manuais

**Modelo de ROI (RF-G09)** - PLANNED
- Estimativa no cadastro + real na entrega, calculo automatico

**Gestao de Recursos (RF-G10)** - PLANNED
- 1 recurso (Alexandre), 2 slots, alerta se >2

**Anexos (RF-G11)** - PLANNED
- Link local + upload Blob (limite 10MB/arquivo, 50MB/processo)

**Audit Trail (RF-G12)** - PLANNED
- Blob versionado + audit-log.json append-only

**Automacoes (RF-G13)** - PLANNED
- On-save + on-scan, scanner agendavel

**Publicacao no Blob (RF-G14)** - PLANNED
- Botao "Publicar" -> PUT snapshot no Azure Blob

### Features — Scanner

**Scanner como agente de sinais (RF-S01)** - IN PROGRESS (evoluir)
- Atualiza automaticamente + registra no audit trail
- Lider pode reverter

---

## M3 — Propose & Approve

**Goal:** Gestores participam via formulario e propostas
**Status:** PLANNED

### Features

**Formulario de intake (RF-G02)** - PLANNED
**Propose & approve workflow (RN12)** - PLANNED
**Fila de pendencias do lider (RF-G02)** - PLANNED

---

## Future Considerations

- Autenticacao e controle de acesso por perfil
- Multi-usuario simultaneo (edicao concorrente)
- Integracao com OData / SAP / ME
- Notificacoes automaticas (e-mail/Teams)
- Historico com diff visual
- Dashboards customizaveis
- Mobile app nativo
