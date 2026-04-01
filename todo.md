# Todo — M2: Separacao Apresentacao + Gestao

> Tracker de tarefas para o milestone M2.
> Atualizado manualmente e verificado via `task-completion-gate`.
> Referencia: `.specs/project/ROADMAP.md`

---

## Fase 0 — Pre-requisitos

### 0.1 — Estrutura de pastas e CLAUDE.md por modulo
> Criar PRIMEIRO, antes de qualquer implementacao. Cada pasta recebe um `CLAUDE.md`
> com o escopo permitido — a IA so pode fazer naquela pasta o que o CLAUDE.md autoriza.

- [ ] Criar estrutura de pastas do projeto:
  - `apresentacao/` — app read-only (landing + 3 visoes)
  - `apresentacao/css/` — estilos da apresentacao
  - `apresentacao/js/` — scripts da apresentacao
  - `gestao/` — app do lider/PMO (CRUD, kanban, funil, ROI)
  - `gestao/css/` — estilos da gestao
  - `gestao/js/` — scripts da gestao
  - `shared/` — CSS e JS compartilhados entre as duas apps
  - `server/` — serve.mjs + API endpoints
- [ ] Criar `apresentacao/CLAUDE.md` — escopo: HTML read-only, 3 visoes (Executiva, Area, Processo), landing page. Consome JSON do Blob. NAO faz CRUD, NAO salva dados, NAO acessa filesystem local.
- [ ] Criar `gestao/CLAUDE.md` — escopo: CRUD completo, Kanban PMO, funil de entrada, mapeamento, overrides, alertas, ROI, audit trail, publicacao no Blob. Fonte de verdade dos dados.
- [ ] Criar `shared/CLAUDE.md` — escopo: SOMENTE codigo reutilizado por ambas as apps (brand CSS, utils JS, componentes comuns). NAO contem logica de negocio especifica.
- [ ] Criar `server/CLAUDE.md` — escopo: serve.mjs, API REST (save, publish, scan). NAO contem UI. NAO acessa Azure diretamente (usa modulo de upload).
- [ ] Criar `scanner/CLAUDE.md` — escopo: agente de sinais, le filesystem + JSONs, gera data/projects.json. NAO altera dados do usuario, NAO faz UI. Registra tudo no audit trail.
- [ ] Criar `data/CLAUDE.md` — escopo: JSON files sao fonte de verdade. NAO editar manualmente. Alteracoes via Gestao ou Scanner apenas.

### 0.2 — Planejamento e mapeamento

- [ ] Completar mapeamento processo→pasta via `/project-mapping` (1/38 feito)
- [ ] Verificar processos #2 e #4 (datas passadas) — confirmar pastas em C:\Projetos\
- [ ] Planejar arquitetura v2: separacao Apresentacao + Gestao (`/system-design`)
- [ ] Definir estrutura do Azure Blob Storage (diretorio, versionamento, URL pattern)
- [ ] Definir data model v2 (campos novos: ROI, ganhos, audit, comentarios)
- [ ] Criar estrutura base dos dois HTMLs (`apresentacao/index.html`, `gestao/index.html`)

---

## Fase 1 — Infraestrutura Compartilhada

- [ ] Extrair CSS compartilhado (Profarma brand, glass, dark mode, componentes base)
- [ ] Extrair JS compartilhado (utils, fetch helpers, toast, modal pattern)
- [ ] Configurar serve.mjs para servir ambas as apps (rotas /apresentacao, /gestao)
- [ ] Implementar POST /api/save com audit trail (append-only audit-log.json)
- [ ] Implementar PUT /api/publish para snapshot no Azure Blob
- [ ] Atualizar scanner para gerar output compativel com ambas as apps

---

## Fase 2 — Gestao: CRUD Completo (RF-G01)

- [ ] Formulario com 5 fieldsets (identificacao, scoring, cronograma, ROI, notas)
- [ ] Scoring automatico (4 dimensoes com pesos)
- [ ] Validacao de campos obrigatorios
- [ ] Auto-save com debounce (on-blur ou 3s idle)
- [ ] Criar/editar/excluir processo
- [ ] Atualizar Kanban existente para usar novo data model

---

## Fase 3 — Gestao: Mapeamento e Overrides (RF-G04, RF-G05)

- [ ] Evoluir painel de mapeamento (`/project-mapping` com novo layout)
- [ ] Override de status manual com justificativa
- [ ] Override de fase manual
- [ ] Progresso manual (slider 0-100) para processos sem pasta
- [ ] Campos ganhos e notas por processo

---

## Fase 4 — Gestao: PMO Operacional (RF-G02, RF-G06, RF-G07, RF-G08, RF-G10)

- [ ] Funil de entrada: formulario para gestores proporem processos (RF-G02)
- [ ] Status "Proposto" para processos submetidos via funil
- [ ] Fila de validacao do lider para processos propostos
- [ ] Evoluir alertas com tipo "Pendente validacao"
- [ ] Checklist de tarefas por processo (sync com roadmap/todo)
- [ ] Timeline de comentarios e atividade por processo
- [ ] Acoes automaticas no timeline (scanner, save, override)
- [ ] Gestao de recursos (1 recurso, 2 slots, alerta se >2)

---

## Fase 5 — Gestao: Modelo de ROI (RF-G09)

- [ ] Campos de estimativa no cadastro (horas_antes, horas_depois, custo_hora)
- [ ] Campos de ganho real na entrega (horas_reais, valor_real)
- [ ] Calculo automatico: ROI = (ganho - investimento) / investimento
- [ ] Card de ROI no dashboard (projetado vs real)
- [ ] Export ROI para Apresentacao (snapshot)

---

## Fase 6 — Gestao: Anexos e Audit Trail (RF-G11, RF-G12)

- [ ] Link local para anexos por processo
- [ ] Upload para Azure Blob (limite 10MB/arquivo, 50MB/processo)
- [ ] Audit trail: audit-log.json append-only
- [ ] Blob versionado com historico
- [ ] Visualizacao do audit trail no painel

---

## Fase 7 — Gestao: Automacoes e Publicacao (RF-G13, RF-G14)

- [ ] Automacao on-save (recalcular KPIs, alertas, ROI)
- [ ] Automacao on-scan (scanner agendavel, registra no audit)
- [ ] Botao "Publicar" → PUT snapshot no Azure Blob
- [ ] Feedback visual de publicacao (progresso, sucesso, erro)
- [ ] Lider pode reverter alteracao do scanner

---

## Fase 8 — Apresentacao: Landing Page (RF-A01)

- [ ] Design da landing page (`/frontend-design`)
- [ ] Texto institucional do programa + metodologia
- [ ] Grid de areas atendidas (10 departamentos)
- [ ] Navegacao para as 3 visoes
- [ ] Responsivo + dark mode

---

## Fase 9 — Apresentacao: Visao Executiva (RF-A02)

- [ ] KPIs de impacto (processos entregues, horas economizadas, ROI acumulado)
- [ ] Semaforo do mes (verde/amarelo/vermelho)
- [ ] Card ROI consolidado + tendencia
- [ ] Top 3 entregas recentes
- [ ] Status donut + gauge VEP + cronograma macro
- [ ] SEM kanban, SEM alertas tecnicos (visao para diretoria)

---

## Fase 10 — Apresentacao: Visao por Area (RF-A03)

- [ ] Filtro automatico por URL (?area=X)
- [ ] Cards da area (processos, status, progresso)
- [ ] Cronograma filtrado pela area
- [ ] Ganhos da area (ROI parcial)
- [ ] Radar de complexidade da area

---

## Fase 11 — Apresentacao: Visao de Processo (RF-A04)

- [ ] Link direto por URL (?processo=X)
- [ ] Ficha completa do processo (dados, scoring, status)
- [ ] EAP visual (stepper com marcos)
- [ ] Previsao de conclusao
- [ ] Ganhos estimados vs reais

---

## Fase 12 — Apresentacao: Compartilhamento (RF-A05)

- [ ] URLs compartilhaveis para cada visao
- [ ] Servido do Azure Blob (HTML + JSON snapshot)
- [ ] Meta tags para preview em Teams/WhatsApp
- [ ] Fallback offline (ultimo snapshot)

---

## Fase 13 — Scanner Evoluido (RF-S01)

- [ ] Scanner como agente de sinais (atualiza + registra audit)
- [ ] Reconciliacao scanner vs overrides manuais
- [ ] Lider reverte alteracao do scanner (1 clique)
- [ ] Scanner agendavel (cron ou manual)
- [ ] Output compativel com ambas as apps

---

## Fase 14 — Polish e Integracao

- [ ] Testes end-to-end: Gestao → Publicar → Apresentacao atualizada
- [ ] Performance: lazy load de sections, cache de JSON
- [ ] Acessibilidade: WCAG AA nos dois apps (`/accessibility`)
- [ ] Code review final (`code-reviewer` + `security-reviewer`)
- [ ] Documentacao: atualizar STATE.md, ROADMAP.md com status final
- [ ] Simplificacao final (`/simplify`)

---

## Notas

- **Ordem sugerida**: Fase 0 → 1 → 2 → 3 → 4 → 5 → (6,7 paralelo) → 8 → (9,10,11 paralelo) → 12 → 13 → 14
- **Dependencias**: Fase 0 bloqueia todas. Fases 8-12 dependem de Fase 7 (publicacao). Fase 13 pode comecar apos Fase 1.
- **Context limit**: Se atingir ~60% do contexto, parar e reportar progresso (ver `phase-execution.md`).
- **Cada tarefa marcada `[x]`**: Deve ter evidencia verificada via Glob/Grep (ver `task-completion-gate.md`).
