<!-- Use /load-docs spec to load this efficiently -->

# Especificação — Gestão IA (Programa de Transformação Digital)

## Purpose

Dashboard de gestão do Programa de Transformação Digital do Grupo Profarma. Consolida os 38 processos mapeados em 10 departamentos, exibindo status, EAP, cronograma, alertas e KPIs em um HTML único com visual premium. Ferramenta interna do líder do programa de IA.

## Scope

### Incluído (v1)
- Scanner Node.js que lê Excel + pastas de projetos e gera JSON
- Viewer HTML com 8 seções: Hero/KPIs, Sobre, Alertas, Timeline, Processos, Kanban, Dashboard
- EAP de 7 marcos com validação por artefato
- Kanban drag-and-drop com gates de validação
- 7 gráficos Chart.js
- Filtros por área, fase, busca textual
- Dark mode automático, responsivo, print-friendly
- Indicador PM — Valor Entregue Ponderado (VEP)

### Fora de Escopo (v1)
- Autenticação / multi-usuário
- Backend / API / banco de dados
- Edição de dados pelo viewer (read-only, exceto kanban localStorage)
- Integração com OData / ME / SAP
- Notificações push / e-mail

## Functional Requirements

### RF01 — Scanner de Projetos (`scan-projects.mjs`)
- Ler Excel `refs/Mapeamento_Processos.xlsx` (3 abas: backlog, Processos, Indicador PM)
- Ler `projects-map.json` para vincular processo → pasta
- Escanear pastas em `C:\Projetos\` (detectar fase pela pasta pai)
- Montar EAP de 7 marcos com evidências do filesystem
- Calcular progresso (% de tasks `[x]` em roadmap.md/todo.md)
- Detectar bloqueios (⚠️ em todo.md/roadmap.md)
- Gerar alertas automáticos (ver RF06)
- Calcular KPIs agregados
- Gravar `data/projects.json`
- Exibir resumo e alertas coloridos no terminal

### RF02 — Hero + KPIs
- 6 cards KPI: Total Processos, Entregues, Em Andamento, Áreas Atendidas, % Concluído, Horas Baseline
- Contadores animados com easing (Intersection Observer)
- Staggered entrance (100ms entre cards)
- Glassmorphism (bg-white/10, backdrop-blur-md)

### RF03 — Seção Institucional (Sobre)
- Texto institucional do programa
- Metodologia de scoring: 4 dimensões com pesos (Impacto 30%, Volume 20%, Complexidade 30%, Potencial IA 20%)
- Grid de 10 áreas atendidas: ADP, Contas a Receber, Tesouraria, Suprimentos, Manutenção, Segurança Ocupacional, Facilities, Cadastro, Contas a Pagar, Gestão de Serviços
- Cronograma macro: barra Fev/2026 → Jun/2027 com marcador "HOJE"
- Info de paralelismo: máximo 2 iniciativas simultâneas

### RF04 — Timeline/Roadmap Visual
- Timeline vertical com linha central
- Eixo cronológico Fev/2026 → Jun/2027
- Cards de processo com: nome, área (tag), nota (badge), período
- Cor por fase: verde (entregue), amarelo (em andamento), roxo (planejado), cinza (hold)
- Marcador "HOJE" na data atual
- Filtro por área (chips toggle)
- Indicação visual de sobreposição temporal

### RF05 — Lista de Processos + Modal/Ficha com EAP
- **Grid de cards** filtráveis:
  - Filtros: Área (dropdown), Fase (dropdown), Busca texto, Ordenação (Nota, Data, Área, Fase)
  - Contador: "Mostrando X de Y processos"
  - Card: nome, área (tag), fase (badge), nota (círculo colorido), barra progresso %, datas, gestor
- **Modal ao clicar**:
  - Header: nome + fase + nota
  - EAP Stepper visual (7 etapas): Iniciar → PRD → Spec → Implementação → Entrega → Concluído → Acompanhamento
  - Etapa: ícone circular + label + cor (verde=concluído, amarelo=parcial, cinza=pendente)
  - Scores Radar (Chart.js — 4 dimensões)
  - Barra de progresso com %
  - Horas: Baseline, Estimadas, Gastas
  - Datas: início, término, situação
  - Bloqueios (cards vermelhos)
  - Ganhos (card verde)
  - Descrição completa expandível

### RF06 — Alertas Automáticos
Tipos de alertas gerados pelo scanner:
- **Atraso**: data término < hoje e status ≠ entregue/concluído
- **Reprogramação**: data início passada sem pasta criada
- **Excesso de paralelo**: 3+ projetos em `01_Implementando/` simultâneos
- **Bloqueio**: ⚠️ detectado em roadmap.md/todo.md
- **Nova pasta**: pasta em `C:\Projetos\` sem vínculo no Excel
- **Sem roadmap**: projeto em implementação sem roadmap.md

Cores: vermelho (atraso/bloqueio), amarelo (reprogramação/paralelo), azul (nova pasta)

### RF07 — Kanban Board
- 7 colunas (marcos EAP): Iniciar | PRD | Spec Técnica | Implementação | Entrega | Concluído | Acompanhamento
- Cards posicionados na coluna da `faseAtual`
- **Drag-and-drop** (Sortable.js):
  - Gate de validação: ao dropar, verifica artefato obrigatório da coluna destino
  - Bloqueio + tooltip se artefato falta
  - Movimentação para trás: confirmação "Isso indica retrabalho. Confirma?"
- **localStorage**:
  - Salvar posição de cards movidos manualmente
  - Badge "Modificado manualmente" nos cards movidos
  - Botão "Resetar para dados do scanner"
- **Reconciliação**: comparar localStorage com JSON, badges "Divergente"
- Filtro por área

### RF08 — Dashboard / Gráficos (7 charts Chart.js)
1. **Status Donut** — fatias por fase, centro com total
2. **Processos por Área** — horizontal bar empilhado (concluídos + pendentes)
3. **Progresso Mensal** — line + bar combo (entregas/mês + acumulado)
4. **Distribuição de Notas** — bar histogram por faixa
5. **Radar por Área** — 4 eixos (Impacto, Volume, Complexidade, Potencial IA)
6. **Barra de Progresso Geral** — gradient roxo→teal, % concluído
7. **Gauge VEP** — meta mensal 6.5 pts vs realizado

### RF09 — Indicador PM (VEP)
- Valor Entregue Ponderado = Σ (Nota × % Conclusão) para processos concluídos
- Meta anual: 72 pts | Meta mensal: 6.5 pts
- Máximo possível: 124 pts (soma de todas as notas)
- Acompanhamento mensal: meta vs realizado

## Non-Functional Requirements
- **Performance**: index.html carrega em < 3s local, animações sem jank (60fps)
- **Responsividade**: mobile (375px), tablet (768px), desktop (1440px)
- **Dark mode**: `@media (prefers-color-scheme: dark)` automático
- **Print**: `@media print` — esconde navbar/kanban, gráficos visíveis
- **Acessibilidade**: ESC fecha modal, focus trap no modal, aria-labels nos filtros
- **Compatibilidade**: Funciona via `file:///` e via `npx serve .`

## Constraints
- **Técnicas**: Sem build step, sem servidor, sem banco — tudo local
- **Negócio**: Ferramenta para 1 usuário (líder do programa), roda em Windows 11
- **Dados**: Excel como fonte de verdade, scanner como transformador
