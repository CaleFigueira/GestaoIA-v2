# Gestao IA — Programa de Transformacao Digital

**Vision:** Plataforma web com duas aplicacoes — **Apresentacao** (read-only, URL publica via Blob) e **Gestao** (lider/PMO, local) — que consolida 38+ processos de automacao com IA em 10 departamentos do Grupo Profarma, com CRUD, funil de entrada, PMO operacional, ROI tracking e scanner de projetos.
**For:** Lider do programa (Alexandre), diretoria/C-Level, gestores de area e clientes dos processos
**Solves:** Visibilidade centralizada + gestao operacional do portfolio de transformacao digital

## Aplicacoes

| Aplicacao | Proposito | Acesso |
|-----------|-----------|--------|
| **Apresentacao** | Landing page + dashboards + status report (3 visoes: Executiva, Area, Processo) | URL publica (Azure Blob) — read-only |
| **Gestao** | CRUD + funil + PMO + scanner + ROI | Local (lider/PMO) |

## Personas

| Persona | Papel | Acesso | Frequencia |
|---------|-------|--------|------------|
| Alexandre (Lider) | Coordena e entrega os 38+ projetos. Unico recurso (2 slots paralelos) | Gestao (R+W) + Apresentacao (R) | Diario |
| Diretoria / C-Level | Acompanha ROI e progresso estrategico | Apresentacao — Visao Executiva | Semanal |
| Gestores de Area | Acompanham processos; propoem novos via formulario (propose & approve) | Apresentacao — Visao Area + formulario intake | Semanal |
| Clientes dos Processos | Veem andamento do que os afeta | Apresentacao — Visao Processo (link direto) | Sob demanda |

## Goals

- Separar Apresentacao (stakeholders) de Gestao (lider/PMO) com dados compartilhados via Blob
- CRUD completo + funil de entrada com formulario para gestores
- Calcular e acompanhar ROI (estimativa no cadastro + real na entrega)
- Automatizar status via scanner de filesystem + audit trail
- Apresentar status a diretoria em < 1 minuto (abrir URL)
- Acompanhar VEP com meta anual 72 pts / mensal 6.5 pts

## Success Metrics

| Metrica | Meta |
|---------|------|
| Processos mapeados e rastreados | 38/38 (100%) |
| Processos com pasta vinculada | > 80% |
| VEP mensal | >= 6.5 pts/mes |
| Frequencia de atualizacao | Semanal |
| Tempo para apresentar status | < 1 minuto |
| ROI projetado documentado | 100% dos processos |
| ROI real documentado | 100% dos processos entregues |

## Tech Stack

**Core:**
- Runtime: Node.js (ESM modules, .mjs)
- Frontend: HTML + Tailwind CSS (CDN), Chart.js 4.x, Sortable.js, Lucide Icons
- Font: Nunito Sans (Google Fonts)
- Data: JSON files (fonte de verdade) + Azure Blob Storage (snapshot)
- Carga inicial: Excel (xlsx) — morre apos importacao

**Key dependencies:** xlsx (carga inicial), Tailwind CDN, Chart.js CDN, Sortable.js CDN

## Scope

**v2 includes (alvo):**
- **Apresentacao:** Landing page + 3 visoes (Executiva, Area, Processo) + URLs compartilhaveis
- **Gestao:** CRUD, funil intake, Kanban 8 colunas, mapeamento 1:N, overrides, checklist, comentarios, anexos, audit trail, automacoes (on-save + on-scan), ROI model, gestao de recursos
- **Scanner:** Agente de sinais — atualiza automaticamente, registra no audit, lider reverte
- **Publicacao:** PUT snapshot no Azure Blob Storage
- **Propose & approve:** Gestor propoe, lider aprova

**Explicitly out of scope (v1/v2):**
- Autenticacao / controle de acesso por perfil
- Multi-usuario simultaneo (edicao concorrente)
- Integracao com OData / ME / SAP
- Notificacoes push / e-mail / Teams
- Historico com diff visual
- Mobile app nativo

## Constraints

- **Technical:** Gestao roda local (serve.mjs). Apresentacao via Azure Blob. Sem banco.
- **Business:** Gestores propoem (propose & approve); somente lider aprova/edita. Windows 11.
- **Data:** Ferramenta e fonte de verdade apos carga inicial do Excel. Scanner e agente de sinais. Relacao processo:pasta = 1:N.

## Architecture (v2)

```
Gestao (local)  -->  PUT snapshot  -->  Azure Blob (versionado)  <--  GET  <--  Apresentacao (URL publica)
      |                                        |
  Scanner (on-save + agendavel)         audit trail (versoes)
      |
  C:\Projetos\ (filesystem)
```

Referencia: `C:\Projetos\HierarquiaApp` (mesmo modelo, ja em producao).
