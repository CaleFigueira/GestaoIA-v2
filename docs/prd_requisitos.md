<!-- Use /load-docs prd_requisitos to load this efficiently -->

# PRD — Gestao IA: Programa de Transformacao Digital

> Documento vivo. Atualizado conforme o projeto evolui.
> Ultima atualizacao: 2026-04-01

---

## 1. Visao do Produto

Plataforma web composta por **duas aplicacoes** que atendem o Programa de Transformacao Digital do Grupo Profarma:

1. **Aplicacao de Apresentacao** — read-only, acessivel por URL (Azure Blob), com tres visoes adaptadas por persona (Executiva, Area, Processo). Funciona como landing page institucional + dashboard + status report.

2. **Aplicacao de Gestao** — restrita ao lider/PMO, com CRUD completo, funil de entrada, PMO operacional, scanner de projetos e controle de ROI.

### 1.1 Problema

O Grupo Profarma esta implementando 38+ processos de automacao com IA em 10 departamentos. Hoje nao existe uma ferramenta unificada que:
- Mostre o progresso geral do programa para a diretoria (com ROI)
- Permita gestores acompanharem os processos de suas areas
- Centralize o controle operacional (cronograma, EAP, alertas, mapeamento)
- Gerencie o funil de entrada de novos processos
- Calcule e acompanhe ganhos de produtividade e ROI
- Sirva como apresentacao executiva do programa

### 1.2 Solucao

| Aplicacao | Proposito | Acesso | Stack |
|-----------|-----------|--------|-------|
| **Apresentacao** | Landing page + dashboard + status report | URL publica (Blob) — qualquer um com o link | HTML estatico gerado + Azure Blob |
| **Gestao** | CRUD + PMO + funil + scanner + ROI | Local (lider) | Node.js + JSON + serve.mjs |

A **Gestao** e a fonte de verdade. A **Apresentacao** e um snapshot publicado no Blob a cada save/scan.

---

## 2. Usuarios e Personas

### 2.1 Alexandre — Lider do Programa de IA

- **Papel**: Coordena e entrega os 38+ projetos de automacao. Unico recurso de implementacao.
- **Acesso**: Gestao (leitura + escrita) + Apresentacao (leitura)
- **Necessidades**: CRUD, funil de processos, mapeamento pasta<->processo, overrides, alertas operacionais, visao consolidada, controle de ROI
- **Capacidade**: Maximo 2 iniciativas simultaneas em implementacao
- **Frequencia**: Diario

### 2.2 Diretoria / C-Level

- **Papel**: Acompanha ROI e progresso estrategico do programa
- **Acesso**: Apresentacao — Visao Executiva (read-only)
- **Necessidades**: KPIs de impacto, VEP vs meta, ROI acumulado, tendencia, semaforo do mes
- **Frequencia**: Semanal / sob demanda (apresentacoes)

### 2.3 Gestores de Area

- **Papel**: Responsaveis pelos processos em suas areas (ADP, Tesouraria, Manutencao, etc.)
- **Acesso**: Apresentacao — Visao por Area (read-only) + formulario de intake (link)
- **Permissoes na Gestao (modelo "propose & approve")**:
  - **Pode**: editar conteudo/PRD do processo, reportar progresso, registrar bloqueios, informar ganhos, submeter novo processo via formulario
  - **Nao pode**: mudar fase, excluir processo, alterar scoring
  - Alteracoes ficam com badge **"Pendente validacao"** ate o lider confirmar
  - Lider tem fila de "atualizacoes pendentes" no painel
- **Frequencia**: Semanal

### 2.4 Clientes dos Processos

- **Papel**: Equipes afetadas pela automacao (usuarios finais dos processos)
- **Acesso**: Apresentacao — Visao de Processo (read-only, link direto)
- **Necessidades**: Ver andamento da iniciativa que os afeta, entender o que muda
- **Frequencia**: Sob demanda

---

## 3. Requisitos Funcionais — Aplicacao de Apresentacao

A Apresentacao e uma aplicacao read-only acessivel por URL. Composta por landing page + tres visoes adaptadas.

### RF-A01 — Landing Page

**Como** qualquer usuario,
**quero** ver uma apresentacao do Programa de Transformacao Digital,
**para** entender o que e, como funciona e como esta progredindo.

**Criterios de aceite:**
- Hero com gradient Profarma, titulo, subtitulo
- Secao "Sobre o Programa" com texto institucional
- Explicacao visual da metodologia de scoring (4 dimensoes com pesos)
- Grid das 10 areas atendidas com icones e contadores
- Navegacao para as tres visoes (Executiva, Area, Processo)

### RF-A02 — Visao Executiva (default apos landing)

**Como** diretor ou C-Level,
**quero** ver o status do programa em 30 segundos,
**para** avaliar se estamos no ritmo e qual o retorno.

**Criterios de aceite:**
- 6 KPI cards animados: Total Processos, Entregues, Em Andamento, Areas Atendidas, % Concluido, VEP
- Barra de progresso geral — "X% do programa concluido" (gradient roxo->teal)
- **Semaforo do mes** — verde/amarelo/vermelho com 1 frase:
  - Verde: "No ritmo — X entregas este mes"
  - Amarelo: "Atencao — X atrasos detectados"
  - Vermelho: "Bloqueio critico — acao necessaria"
- **Card de ROI acumulado**:
  - Economia projetada: X h/mes (R$ Y/mes)
  - Economia realizada: X h/mes (R$ Y/mes) — N processos entregues
  - Projecao ate Jun/27: X h/mes (R$ Y/mes)
- **Grafico de tendencia** — entregas mensais vs meta (linha + barras combo)
- **Top 3 entregas recentes** — cards com ganho real ("Processo X economizou Y h/mes")
- **Status Donut** — distribuicao por fase
- **Gauge VEP** — meta mensal 6.5 pts vs realizado
- Cronograma macro: barra Fev/2026 -> Jun/2027 com marcador "HOJE"

**Nao inclui:** Kanban, alertas tecnicos, EAP detalhado, filtros avancados.

### RF-A03 — Visao por Area

**Como** gestor de area,
**quero** ver o status dos processos da minha area,
**para** acompanhar o que me afeta sem ver o portfólio inteiro.

**Criterios de aceite:**
- Filtragem automatica por parametro URL: `/apresentacao?area=Manutencao`
- Cards dos processos da area: nome, status, EAP simplificado, proximo marco, prazo
- Cronograma filtrado (timeline so da area)
- Ganhos acumulados da area (horas economizadas, custo evitado)
- Barra de progresso da area
- **Processos por Area** — barras horizontais (concluidos vs pendentes) — so da area selecionada
- **Radar da area** — medias das 4 dimensoes de scoring

### RF-A04 — Visao de Processo (link direto)

**Como** cliente de um processo,
**quero** ver o status e detalhes de um processo especifico,
**para** saber quando sera entregue e o que muda para mim.

**Criterios de aceite:**
- Acesso via URL direta: `/apresentacao?processo=4`
- Ficha completa: nome, area, gestor, status, fase
- EAP Stepper visual (7 etapas com cores)
- Previsao de entrega
- Descricao do processo
- Ganhos estimados / realizados
- **Sem** contexto de portifolio — foco no "quando e o que"

### RF-A05 — Compartilhamento

**Como** lider do programa,
**quero** compartilhar links diretos para visoes especificas,
**para** que cada stakeholder veja exatamente o que precisa.

**Criterios de aceite:**
- URLs compartilhaveis: `/apresentacao`, `/apresentacao?area=ADP`, `/apresentacao?processo=12`
- Link copiavel (botao "Copiar link")
- Dados servidos do Azure Blob Storage (acessivel sem VPN/servidor)

---

## 4. Requisitos Funcionais — Aplicacao de Gestao

A Gestao e restrita ao lider/PMO. E a fonte de verdade do programa.

### RF-G01 — CRUD de Processos

**Como** lider do programa,
**quero** cadastrar, editar e excluir processos do portifolio,
**para** manter a lista atualizada.

**Criterios de aceite:**
- Lista com busca textual, filtros por area/fase/status
- Formulario com 5 fieldsets visuais:
  - **Identificacao**: Nome*, Area* (select + "Outro"), Responsavel* (vinculado a area + "Outro")
  - **Scoring**: Impacto (1-5), Volume (1-5), Complexidade (1-5), Potencial IA (1-5) — nota calculada automaticamente
  - **Metricas & Cronograma**: Horas/Mes baseline, Inicio, Termino
  - **Projeto & Descricao**: Pasta do projeto, Descricao do processo
  - **Resultados**: Ganhos obtidos, Notas/Observacoes
- Double-click para editar, botao excluir (com confirmacao)
- Botao "+ Novo Processo"

### RF-G02 — Funil de Entrada de Novos Processos

**Como** lider ou gestor de area,
**quero** submeter um novo processo via formulario acessivel por link,
**para** que qualquer gestor possa propor uma automacao.

**Criterios de aceite:**
- Link compartilhavel com formulario de intake
- Campos do formulario = mesmos campos do Excel original + perguntas de ROI (ver RF-G09)
- Scoring preenchido pelo gestor (calibrado depois pelo lider + diretor em reuniao)
- Processo entra com status "Proposto" e badge "Pendente validacao"
- Lider ve fila de processos propostos no painel
- Lider pode: aprovar (entra no backlog), rejeitar (com motivo), ou editar e aprovar
- Processos aprovados podem resolver mais de um processo existente (sugestao automatica)

### RF-G03 — Kanban Board

**Como** lider do programa,
**quero** ver e reorganizar processos em um quadro Kanban por fase,
**para** ter visao operacional e replanejamento rapido.

**Criterios de aceite:**
- 8 colunas: Iniciar, PRD, Spec Tecnica, Implementacao, Entrega, Concluido, Acompanhamento, Hold
- Cards com: nome, tag area (cor), barra progresso, checklist marcos, prazo, gestor, nota
- Drag-and-drop (Sortable.js) entre colunas
- **Gates de validacao**: ao mover, verifica artefato obrigatorio da fase destino:
  - PRD -> precisa de `docs/spec.md` ou `*prd*`
  - Spec Tecnica -> precisa de `blueprint.md`
  - Implementacao -> precisa de spec tecnica concluida
  - Entrega -> precisa de implementacao concluida
  - Bloqueia + tooltip se falta artefato
- Movimentacao para tras -> confirmacao "Isso indica retrabalho. Confirma?"
- Reconciliacao com scanner (badge "Atualizado por scanner" / "Override manual")
- Filtro por area

### RF-G04 — Mapeamento Processo <-> Pasta

**Como** lider do programa,
**quero** vincular processos a pastas de projeto no filesystem,
**para** que o scanner detecte o status automaticamente.

**Criterios de aceite:**
- Tabela de processos com coluna "Pasta" (dropdown)
- Dropdown mostra todas as pastas disponiveis com indicador "(X proc.)" se ja usada
- Relacao 1:N — uma pasta pode atender multiplos processos
- Botao "Auto-mapear por nome" (fuzzy match)
- Botao "Marcar Entregue (sem pasta)" para processos sem projeto de codigo
- Processos sem pasta destacados com fundo amarelo
- Aba "Pastas Orfas" — pastas sem vinculo: vincular, ignorar, ou criar novo processo

### RF-G05 — Overrides Manuais

**Como** lider do programa,
**quero** sobrescrever dados detectados pelo scanner,
**para** corrigir situacoes que o scanner nao consegue detectar.

**Criterios de aceite:**
- Para qualquer processo: status_manual, fase_manual, progresso_manual (slider), ganhos (textarea), notas (textarea)
- Override tem prioridade sobre scanner
- Badge visual "Override manual" no card
- Lider pode reverter override (volta para dados do scanner)
- Registrado no audit trail

### RF-G06 — Alertas Automaticos

**Como** lider do programa,
**quero** ser alertado sobre problemas e acoes necessarias,
**para** agir proativamente.

**Tipos de alerta:**

| Tipo | Condicao | Cor |
|------|----------|-----|
| Atraso | Data termino < hoje e status != entregue/concluido | Vermelho |
| Reprogramacao | Data inicio passada sem pasta criada | Amarelo |
| Excesso paralelo | 3+ projetos em implementacao simultanea | Amarelo |
| Bloqueio | Warning detectado em roadmap.md/todo.md | Vermelho |
| Nova pasta | Pasta em C:\Projetos\ sem vinculo no mapeamento | Azul |
| Sem roadmap | Projeto em implementacao sem roadmap.md | Amarelo |
| Pendente validacao | Gestor submeteu atualizacao aguardando aprovacao | Azul |

**Criterios de aceite:**
- Cards coloridos por tipo com icone e acao sugerida
- Contador de alertas ativos
- Se nao ha alertas: card verde "Tudo em dia!"
- Alertas suprimidos para processos com override manual
- Pastas ignoradas nao geram alertas

### RF-G07 — Checklist de Tarefas por Processo

**Como** lider do programa,
**quero** gerenciar tarefas dentro de cada processo,
**para** acompanhar o progresso granular.

**Criterios de aceite:**
- Cada processo tem lista de tarefas (checkboxes)
- Ferramenta e a fonte de verdade, mas **consome** informacoes do projeto na pasta:
  - Le `[x]` e `[ ]` de `roadmap.md` / `todo.md` da pasta vinculada
  - Sincroniza: se `roadmap.md` marca `[x]`, ferramenta marca tambem
  - **Nao pode** marcar tarefa como concluida na ferramenta se o arquivo nao tem `[x]`
- Tarefas podem ser adicionadas manualmente (sem vinculo com arquivo)
- Progresso calculado: % de tarefas concluidas

### RF-G08 — Comentarios e Atividade por Processo

**Como** lider do programa,
**quero** registrar comentarios e ver historico de atividade em cada processo,
**para** manter contexto e rastreabilidade.

**Criterios de aceite:**
- Timeline de atividade por processo: comentarios manuais + acoes automaticas
- Acoes automaticas registradas: mudanca de fase (scanner ou manual), override, alerta gerado/resolvido
- Comentarios do gestor (via modelo "propose & approve") com badge "Pendente validacao"
- Timestamp + autor em cada entrada
- Atividade faz parte do audit trail

### RF-G09 — Modelo de ROI (Cadastro + Acompanhamento)

**Como** lider do programa,
**quero** calcular e acompanhar o ROI de cada processo,
**para** demonstrar o valor do programa para a diretoria.

**Criterios de aceite:**

#### No cadastro (estimativa — antes de implementar):
- Perguntas inteligentes para determinar baseline:
  - "Quantas horas/mes sao gastas neste processo hoje?" (obrigatorio)
  - "Quantas pessoas estao envolvidas?" (opcional)
  - "Qual a frequencia? (diaria/semanal/mensal)" (opcional)
- Tipo de ganho esperado (multi-select):
  - [ ] Reducao de horas (informar % esperado de reducao)
  - [ ] Eliminacao de custo direto (informar valor ou descricao)
- Custo medio (select):
  - Salario medio global da empresa
  - Salario medio da area do processo
  - Salario medio dos envolvidos no processo (informar valor)
- Campos nao obrigatorios para carga inicial incompleta — flag "ROI pendente" para o lider buscar preenchimento

#### Na entrega (real — depois de implementar):
- Mesmas perguntas, agora com dados reais:
  - "Quantas horas/mes o processo consome APOS a automacao?"
  - "Houve eliminacao de custo direto? Qual?"
- Calculo automatico:
  - Horas economizadas = baseline - horas pos-automacao
  - Economia mensal (R$) = horas economizadas x custo medio hora
  - Economia anual (R$) = economia mensal x 12
  - ROI % = (economia anual / custo do projeto) x 100 _(se custo do projeto informado)_

#### Consolidado (dashboard):
- Economia projetada total (soma das estimativas)
- Economia realizada total (soma dos reais)
- Projecao ate Jun/27
- Comparativo temporal mensal (tendencia)

### RF-G10 — Gestao de Recursos e Capacidade

**Como** lider do programa,
**quero** visualizar a alocacao de recursos,
**para** nao sobrecarregar a capacidade de implementacao.

**Criterios de aceite:**
- Recurso atual: Alexandre (unico implementador)
- Capacidade: maximo 2 iniciativas simultaneas em implementacao
- Visualizacao: quais processos estao em implementacao agora, quantos slots livres
- Alerta se tentar iniciar implementacao com 2 slots ocupados
- Configuravel: se time crescer, adicionar recursos com capacidade individual

### RF-G11 — Anexos e Documentos por Processo

**Como** lider do programa,
**quero** anexar documentos a cada processo,
**para** centralizar referencias e evidencias.

**Criterios de aceite:**
- Dois tipos de anexo:
  - **Link local**: caminho para arquivo na pasta do projeto (ex: `C:\Projetos\01_Implementando\ai.mantis\docs\spec.md`)
  - **Upload**: arquivo enviado para Azure Blob Storage (compartilhavel por URL)
- Limite de tamanho por upload: 10 MB (configuravel)
- Limite total por processo: 50 MB
- Tipos permitidos: PDF, DOCX, XLSX, PNG, JPG, MD, TXT
- Lista de anexos na ficha do processo com: nome, tipo (local/upload), tamanho, data

### RF-G12 — Audit Trail

**Como** lider do programa,
**quero** ver o historico de todas as mudancas,
**para** rastrear quem mudou o que e quando.

**Criterios de aceite:**
- Registro automatico de toda alteracao: CRUD, override, scanner update, comentario, aprovacao/rejeicao
- Cada entrada: timestamp, autor (lider/scanner/gestor), acao, valor anterior, valor novo
- Blob versionado (cada write cria versao automatica)
- Arquivo `audit-log.json` append-only para mudancas
- Visualizacao no painel: timeline filtravel por processo, por autor, por tipo de acao

### RF-G13 — Automacoes

**Como** lider do programa,
**quero** que acoes repetitivas acontecam automaticamente,
**para** reduzir trabalho manual de atualizacao.

**Criterios de aceite:**
- Modelo de disparo: **on-save** (ao salvar no painel) + **on-scan** (ao rodar scanner)
- Scanner agendavel via Windows Task Scheduler (ex: a cada 30 min)
- Automacoes built-in:
  - Scanner detecta pasta movida -> atualiza fase automaticamente + marca "Atualizado por scanner" no audit trail
  - Processo passa para "Concluido" -> solicita preenchimento de ganhos reais (RF-G09)
  - Processo atrasado -> gera alerta automatico
  - 3+ em implementacao -> alerta de excesso de paralelo
  - Gestor submete atualizacao -> notificacao na fila do lider
- Lider pode reverter qualquer atualizacao automatica

### RF-G14 — Persistencia e Publicacao

**Como** lider do programa,
**quero** que os dados sejam salvos localmente e publicados no Blob,
**para** que stakeholders acessem a Apresentacao por URL.

**Criterios de aceite:**
- Dados salvos localmente em JSON (fonte de verdade)
- Botao "Salvar": grava localmente + roda scanner + gera snapshot para Blob
- Botao "Publicar": PUT do snapshot no Azure Blob Storage
- Se Blob indisponivel: fallback para download do JSON
- Botao "Exportar": download do `projects-map.json`
- Carga inicial: importar dados do Excel (unica vez)

---

## 5. Requisitos Funcionais — Scanner

### RF-S01 — Scanner de Projetos

**Como** sistema,
**quero** ler automaticamente as pastas de desenvolvimento e os dados da ferramenta,
**para** manter o status atualizado sem input manual.

**Criterios de aceite:**
- Buscar pasta do projeto em **todas** as pastas de fase:
  - `04_Iniciar/`, `06_Especeficando/`, `01_Implementando/`, `07_Entregues/`, `08-Concluidos/`, `09_Hold/`
  - Tambem na raiz de `C:\Projetos\`
- Determinar fase pela localizacao da pasta (mover pasta = mudar status)
- Contar checkboxes `[x]` vs `[ ]` em roadmap.md/todo.md
- Detectar bloqueios (warnings em docs)
- Verificar existencia de artefatos (spec.md, blueprint.md, PRDs)
- Montar EAP de 7 marcos com evidencias
- Detectar pastas orfas (sem vinculo no mapeamento)
- Calcular KPIs agregados
- Gerar `data/projects.json`
- Exibir resumo e alertas coloridos no terminal
- **Atualizar automaticamente** a ferramenta de Gestao, marcando "Atualizado por scanner" no audit trail
- Lider pode reverter qualquer mudanca do scanner

**Regra: relacao 1:N** — uma pasta pode ser vinculada a multiplos processos.
**Regra: campo `pasta`** — contem apenas o nome do projeto (sem prefixo de fase). Scanner busca em todos os diretorios de fase.
**Regra: fonte de verdade** — a ferramenta de Gestao e a fonte de verdade. Scanner e um agente de sinais que propoe/aplica atualizacoes.

---

## 6. Requisitos Nao-Funcionais

### RNF01 — Performance
- Apresentacao carrega em < 3s
- Animacoes a 60fps sem jank
- Scroll suave entre secoes

### RNF02 — Responsividade
- Mobile: 375px (visualizacao limitada OK, foco em leitura)
- Tablet: 768px (todas as secoes funcionais)
- Desktop: 1440px (experiencia completa)

### RNF03 — Acessibilidade
- Dark mode + light mode com toggle manual + deteccao automatica do sistema
- ESC fecha modais, focus trap no modal
- Aria-labels nos filtros e controles
- Contraste adequado em ambos os temas

### RNF04 — Identidade Visual
- Cores Profarma: roxo escuro #3c1469, roxo medio #502d91, teal #00aaaf, teal claro #78cdd2
- Semaforo: verde #22C55E, amarelo #F59E0B, vermelho #EF4444
- Gradient hero: 135deg #3c1469 -> #502d91 -> #00aaaf
- Font: Nunito Sans (Google Fonts) — 300, 400, 600, 700, 800
- Glassmorphism, staggered animations, scroll reveals
- Referencia visual: `C:\Projetos\08-Concluidos\LPBemEstar\index.html`

### RNF05 — Hospedagem e Acesso
- **Apresentacao**: URL publica via Azure Blob Storage — qualquer um com o link
- **Gestao**: local no PC do lider (serve.mjs)
- **Scanner**: roda localmente, agendavel
- **Dados**: JSON local (fonte de verdade) + Blob (snapshot para leitura)
- Sem autenticacao na v1 (acesso por link)

### RNF06 — Compartilhamento
- URLs compartilhaveis substituem print (link > PDF)
- Links diretos para: visao executiva, visao por area, visao por processo

---

## 7. Regras de Negocio

### RN01 — Scoring de Processos
```
Nota = (Impacto x 0.30) + (Volume x 0.20) + (Complexidade x 0.30) + (Potencial IA x 0.20)
```
Cada dimensao e avaliada de 1 a 5. Nota final de 1.0 a 5.0.
Scoring preenchido pelo gestor, calibrado pelo lider + diretor em reuniao.

### RN02 — EAP (Estrutura Analitica do Projeto) — 7 Marcos

| # | Marco | Evidencia do Scanner |
|---|-------|---------------------|
| 1 | Iniciar | Pasta existe em qualquer local |
| 2 | Especificacao (PRD) | Existe `*prd*` ou `spec*.md` em `docs/` |
| 3 | Spec Tecnica | Existe `blueprint.md` ou `*tech*spec*` em `docs/` |
| 4 | Implementacao | Pasta em `01_Implementando/` + checkboxes em roadmap/todo |
| 5 | Entrega | Pasta em `07_Entregues/` |
| 6 | Concluido | Pasta em `08-Concluidos/` |
| 7 | Acompanhamento | Campo `ganhos` preenchido + tempo desde conclusao |

### RN03 — Determinacao de Fase pela Pasta

| Pasta Pai | Fase |
|-----------|------|
| `04_Iniciar/` | Iniciar |
| `06_Especeficando/` | Especificacao |
| `01_Implementando/` | Implementacao |
| `07_Entregues/` | Entrega |
| `08-Concluidos/` | Concluido |
| `09_Hold/` | Hold |
| Raiz `C:\Projetos\` | Derivado dos docs |

**Regra**: mover a pasta entre diretorios muda o status automaticamente no proximo scan.

### RN04 — Relacao Processo <-> Pasta (1:N)
- Uma pasta de projeto pode atender **multiplos processos** do portifolio
- Exemplo: pasta `ai.mantis` resolve "Fila de chamados", "Chamados duplicados" e "Alerta de chamados"
- O campo `pasta` contem apenas o **nome** do projeto (sem prefixo de fase)

### RN05 — Processos Entregues sem Pasta
- Processos podem ser automatizados diretamente nos sistemas (Mantis, SAP, etc.) sem projeto de codigo
- Nesses casos, usar `status_manual: "entregue"` + `fase_manual: "entrega"` no mapeamento

### RN06 — Paralelismo
- Maximo 2 iniciativas simultaneas em `01_Implementando/`
- Scanner gera alerta se 3+ projetos estao em implementacao ativa
- Configuravel se time crescer

### RN07 — Valor Entregue Ponderado (VEP)
```
VEP = Soma (Nota_i x %Conclusao_i) para todos os processos
Meta anual: 72 pts
Meta mensal: 6.5 pts
Maximo possivel: Soma de todas as notas = ~124 pts
```

### RN08 — Area -> Gestor (vinculo)
- Cada processo tem um gestor responsavel
- O gestor pertence a uma area
- Ao criar/editar processo: selecionar area filtra os gestores disponiveis
- Opcao "Outro" permite criar nova area ou novo gestor
- Se area tem 1 gestor -> auto-preenche. Se tem varios -> select.

### RN09 — Horas/Mes
- Campo numerico: horas mensais que o processo consome manualmente
- Usado como baseline para calculo de ROI
- Pode derivar custo monetario via salario medio (global, area ou processo)

### RN10 — Fonte de Verdade
- Carga inicial: Excel (`refs/Mapeamento_Processos.xlsx`)
- Apos carga: **ferramenta de Gestao e a fonte de verdade**
- Excel nao e mais atualizado/consultado apos importacao
- Scanner e agente de sinais — atualiza automaticamente, registra no audit trail, lider pode reverter

### RN11 — Modelo ROI
- Dois momentos: estimativa (cadastro) e real (entrega)
- Tipos de ganho: reducao de horas, eliminacao de custo direto
- Custo medio: salario medio global, da area ou dos envolvidos
- Campos nao obrigatorios na carga inicial — flag "ROI pendente"
- Calculo automatico quando dados disponiveis

### RN12 — Propose & Approve (Gestor)
- Gestor pode: editar conteudo, reportar progresso, registrar bloqueios, informar ganhos, submeter novo processo
- Gestor nao pode: mudar fase, excluir, alterar scoring
- Alteracoes do gestor ficam "Pendente validacao" ate aprovacao do lider
- Lider tem fila de pendencias no painel

---

## 8. Modelo de ROI

### 8.1 Dados de Entrada (por processo)

**No cadastro (estimativa):**

| Campo | Tipo | Obrigatorio |
|-------|------|-------------|
| Horas/mes baseline (manual) | Numerico | Sim |
| Pessoas envolvidas | Numerico | Nao |
| Frequencia (diaria/semanal/mensal) | Select | Nao |
| Tipo de ganho | Multi-select: reducao horas / eliminacao custo direto | Sim |
| % reducao esperado | Slider 0-100% | Se tipo = reducao horas |
| Custo direto eliminado | Texto/valor | Se tipo = eliminacao custo |
| Base de custo | Select: global / area / custom | Sim |
| Custo medio hora (se custom) | Numerico (R$) | Se base = custom |

**Na entrega (real):**

| Campo | Tipo | Obrigatorio |
|-------|------|-------------|
| Horas/mes pos-automacao | Numerico | Sim |
| Custo direto eliminado (real) | Texto/valor | Se aplicavel |

### 8.2 Calculos Automaticos

```
Horas economizadas    = horas_baseline - horas_pos_automacao
Custo hora            = salario_medio_mensal / 160  (ou custom)
Economia mensal (R$)  = horas_economizadas x custo_hora
Economia anual (R$)   = economia_mensal x 12
```

### 8.3 Consolidado (para dashboard executivo)

```
Economia projetada    = Soma(estimativas de todos os processos)
Economia realizada    = Soma(reais dos processos entregues)
Projecao ate Jun/27   = realizada + (projetada dos nao entregues)
Tendencia mensal      = serie temporal mes a mes
```

---

## 9. Modelo de Dados

### 9.1 projects-map.json (entrada — editavel pelo lider)
```json
{
  "_comentario": "Nome do projeto no campo pasta. Scanner busca em todas as pastas de fase.",
  "_pastas_disponiveis": ["ai.mantis", "FarolSuprimentos", "CashFlowApp"],
  "_pastas_ignoradas": ["GestaoIA"],
  "processos": [
    {
      "id": 1,
      "nome": "Fila de chamados",
      "area": "Manutencao",
      "gestor": "Felipe Bastos Pereira",
      "nota": 4.1,
      "scores": { "impacto": 3, "volume": 5, "complexidade": 4, "potencialIA": 5 },
      "descricao": "...",
      "quando": "04/fev/26",
      "termino": "18/fev/26",
      "pasta": "ai.mantis",
      "horas_baseline": 168,
      "horas_pos_automacao": null,
      "tipo_ganho": ["reducao_horas"],
      "reducao_esperada_pct": 70,
      "custo_direto_eliminado": "",
      "base_custo": "area",
      "custo_hora_custom": null,
      "pessoas_envolvidas": 3,
      "frequencia": "diaria",
      "status_manual": "",
      "fase_manual": "",
      "progresso_manual": null,
      "ganhos": "",
      "notas": "",
      "anexos": [
        { "tipo": "local", "caminho": "C:\\Projetos\\09_Hold\\ai.mantis\\docs\\spec.md", "nome": "spec.md" },
        { "tipo": "upload", "url": "https://blob.../anexo.pdf", "nome": "PRD aprovado.pdf", "tamanho": 245000 }
      ]
    }
  ],
  "config": {
    "custo_medio_global": 45.00,
    "custos_por_area": {
      "Manutencao": 42.00,
      "ADP": 38.00,
      "Suprimentos": 50.00
    },
    "recursos": [
      { "nome": "Alexandre Figueira", "capacidade": 2 }
    ]
  }
}
```

### 9.2 data/projects.json (saida — gerado pelo scanner)
```json
{
  "geradoEm": "2026-04-01T00:00:00Z",
  "kpis": {
    "total": 38,
    "entregues": 8,
    "emAndamento": 2,
    "areas": 10,
    "percentualConcluido": 21,
    "horasBaseline": 2014
  },
  "vep": { "atual": 15.2, "metaAnual": 72, "metaMensal": 6.5 },
  "roi": {
    "economiaProjetadaHoras": 450,
    "economiaProjetadaReais": 27000,
    "economiaRealizadaHoras": 120,
    "economiaRealizadaReais": 7200,
    "projecaoAteJun27Horas": 1800,
    "projecaoAteJun27Reais": 108000
  },
  "alertas": [
    {
      "tipo": "atraso",
      "mensagem": "texto descritivo",
      "processo": "nome do processo",
      "acao": "acao sugerida"
    }
  ],
  "processos": [
    {
      "id": 1,
      "nome": "Fila de chamados",
      "area": "Manutencao",
      "gestor": "Felipe Bastos Pereira",
      "nota": 4.1,
      "scores": { "impacto": 3, "volume": 5, "complexidade": 4, "potencialIA": 5 },
      "descricao": "...",
      "horas": 168,
      "hc": 0.96,
      "quando": "2026-02-04",
      "termino": "2026-02-18",
      "pasta": "09_Hold/ai.mantis",
      "faseAtual": "hold",
      "status": "hold",
      "progresso": 45,
      "eap": {
        "iniciar": { "status": "concluido", "evidencia": "pasta existe" },
        "especificacao": { "status": "concluido", "evidencia": "spec.md encontrado" },
        "specTecnica": { "status": "concluido", "evidencia": "blueprint.md encontrado" },
        "implementacao": { "status": "parcial", "evidencia": "45% tasks" },
        "entrega": { "status": "pendente", "evidencia": "" },
        "concluido": { "status": "pendente", "evidencia": "" },
        "acompanhamento": { "status": "pendente", "evidencia": "" }
      },
      "roi": {
        "estimativa": { "horasEconomizadas": 118, "economiaMensal": 5310, "economiaAnual": 63720 },
        "real": null
      },
      "bloqueios": ["T003: Drizzle ORM setup - BLOCKING"],
      "ganhos": "",
      "notas": "",
      "atividade": [
        { "timestamp": "2026-03-31T23:09:36Z", "autor": "scanner", "acao": "fase_atualizada", "de": "implementacao", "para": "hold" },
        { "timestamp": "2026-03-30T15:00:00Z", "autor": "lider", "acao": "comentario", "texto": "Movido para hold aguardando decisao ORM" }
      ]
    }
  ]
}
```

### 9.3 audit-log.json (append-only)
```json
[
  {
    "timestamp": "2026-04-01T10:00:00Z",
    "autor": "scanner",
    "acao": "fase_atualizada",
    "processoId": 4,
    "processoNome": "Fila de chamados",
    "campo": "faseAtual",
    "valorAnterior": "implementacao",
    "valorNovo": "hold"
  },
  {
    "timestamp": "2026-04-01T10:05:00Z",
    "autor": "lider",
    "acao": "override_revertido",
    "processoId": 4,
    "processoNome": "Fila de chamados",
    "campo": "faseAtual",
    "valorAnterior": "hold",
    "valorNovo": "implementacao",
    "motivo": "Pasta movida por engano"
  }
]
```

---

## 10. User Stories

### Epico 1: Apresentacao (todos os usuarios)

```
US-A01: Como diretor, quero ver KPIs de impacto e ROI acumulado em 30 segundos,
        para avaliar se o programa esta gerando retorno.

US-A02: Como diretor, quero ver o semaforo do mes (verde/amarelo/vermelho),
        para saber se preciso de atencao sem ler detalhes.

US-A03: Como diretor, quero ver a tendencia de entregas mensais vs meta,
        para projetar se atingiremos a meta anual.

US-A04: Como diretor, quero ver o card de ROI (projetado vs realizado vs projecao),
        para comunicar o valor do programa ao board.

US-A05: Como gestor de area, quero acessar um link filtrado pela minha area,
        para ver so os processos que me afetam.

US-A06: Como gestor de area, quero ver os ganhos acumulados da minha area,
        para entender o impacto da automacao no meu departamento.

US-A07: Como cliente de processo, quero acessar um link direto para o meu processo,
        para saber quando sera entregue e o que muda para mim.

US-A08: Como qualquer usuario, quero entender o programa (landing page),
        para saber o que e, a metodologia e quais areas sao atendidas.

US-A09: Como lider, quero compartilhar links diretos para visoes especificas,
        para que cada stakeholder veja o que precisa sem navegar.
```

### Epico 2: Gestao Operacional (lider/PMO)

```
US-G01: Como lider, quero cadastrar, editar e excluir processos,
        para manter o portfolio atualizado.

US-G02: Como lider, quero enviar um link de formulario para gestores proporem novos processos,
        para descentralizar o intake sem perder controle.

US-G03: Como lider, quero ver uma fila de "pendente validacao" com atualizacoes dos gestores,
        para aprovar/rejeitar mudancas propostas.

US-G04: Como lider, quero vincular processos a pastas de projeto (relacao 1:N),
        para que o scanner detecte o status automaticamente.

US-G05: Como lider, quero arrastar cards no Kanban entre fases com validacao de artefatos,
        para replanejar rapidamente.

US-G06: Como lider, quero ver alertas automaticos de atrasos, bloqueios e excesso de paralelo,
        para agir antes que problemas escalem.

US-G07: Como lider, quero preencher perguntas de ROI ao cadastrar um processo,
        para estimar o ganho antes de implementar.

US-G08: Como lider, quero preencher dados reais de ROI ao entregar um processo,
        para comparar estimativa vs realidade.

US-G09: Como lider, quero ver checklist de tarefas por processo sincronizado com roadmap.md,
        para acompanhar progresso granular.

US-G10: Como lider, quero adicionar comentarios e ver historico de atividade por processo,
        para manter contexto e rastreabilidade.

US-G11: Como lider, quero anexar documentos a processos (local + upload),
        para centralizar referencias.

US-G12: Como lider, quero ver audit trail de todas as mudancas,
        para rastrear quem mudou o que e quando.

US-G13: Como lider, quero que o scanner atualize automaticamente e eu possa reverter,
        para manter dados frescos sem perder controle.

US-G14: Como lider, quero publicar o snapshot no Azure Blob com um botao,
        para que stakeholders acessem a Apresentacao atualizada.

US-G15: Como lider, quero importar dados do Excel como carga inicial,
        para nao precisar digitar 38 processos manualmente.
```

### Epico 3: Gestao pelo Gestor (propose & approve)

```
US-P01: Como gestor, quero submeter um novo processo via formulario,
        para propor automacoes da minha area.

US-P02: Como gestor, quero editar o conteudo/PRD de um processo da minha area,
        para manter a documentacao atualizada.

US-P03: Como gestor, quero reportar progresso e bloqueios,
        para manter o lider informado sem depender de reunioes.

US-P04: Como gestor, quero informar ganhos realizados apos a entrega,
        para registrar o impacto real da automacao.
```

### Epico 4: Scanner (sistema)

```
US-S01: Como sistema, quero ler pastas e determinar a fase pelo diretorio,
        para automatizar tracking de status.

US-S02: Como sistema, quero buscar um projeto pelo nome em todas as pastas de fase,
        para que mover a pasta mude o status automaticamente.

US-S03: Como sistema, quero contar checkboxes em roadmap.md/todo.md,
        para calcular progresso sem input manual.

US-S04: Como sistema, quero detectar pastas novas sem vinculo,
        para alertar o lider sobre iniciativas nao rastreadas.

US-S05: Como sistema, quero registrar toda atualizacao no audit trail,
        para que o lider possa reverter se discordar.
```

---

## 11. Arquitetura

### 11.1 Modelo v1 (atual — implementado)
```
Excel + Pastas -> Scanner (Node.js local) -> data/projects.json -> index.html (browser)
                                           ^
                               projects-map.json (editado pelo painel)
                                           ^
                               serve.mjs (servidor local + save + scanner)
```

### 11.2 Modelo v2 (alvo — Cenario B)
```
                    Aplicacao de Gestao (local)
                    ┌─────────────────────────────┐
                    │  serve.mjs + painel          │
                    │  CRUD, funil, PMO, overrides │
                    │  Scanner (on-save + on-scan) │──── C:\Projetos\ (filesystem)
                    │  JSON local (fonte verdade)  │
                    └──────────┬──────────────────┘
                               │ PUT snapshot
                               v
                    ┌─────────────────────────────┐
                    │  Azure Blob Storage          │
                    │  (versionado = audit trail)  │
                    │  estado.json + uploads       │
                    └──────────┬──────────────────┘
                               │ GET
                               v
                    ┌─────────────────────────────┐
                    │  Aplicacao de Apresentacao   │
                    │  HTML estatico (URL publica) │
                    │  3 visoes: Exec/Area/Proc    │
                    │  Landing page + dashboards   │
                    └─────────────────────────────┘
```

**Referencia:** `C:\Projetos\HierarquiaApp` (mesmo modelo Blob, ja em producao).

---

## 12. Fora de Escopo (v1)

- Autenticacao / controle de acesso por perfil (acesso por link)
- Multi-usuario simultaneo (edicao concorrente)
- Integracao com OData / Mercado Eletronico / SAP
- Notificacoes push / e-mail / Teams
- Historico de versoes com diff visual
- Mobile app nativo
- Dashboards customizaveis pelo usuario (graficos fixos, ajustaveis pelo lider)

---

## 13. Metricas de Sucesso

| Metrica | Meta |
|---------|------|
| Processos mapeados e rastreados | 38/38 (100%) |
| Processos com pasta vinculada | > 80% |
| VEP mensal | >= 6.5 pts/mes |
| Frequencia de atualizacao do dashboard | Semanal |
| Tempo para apresentar status a diretoria | < 1 minuto (abrir URL) |
| ROI projetado documentado | 100% dos processos |
| ROI real documentado | 100% dos processos entregues |

---

## 14. Glossario

| Termo | Definicao |
|-------|-----------|
| **EAP** | Estrutura Analitica do Projeto — 7 marcos fixos que todo processo percorre |
| **VEP** | Valor Entregue Ponderado — Soma(Nota x %Conclusao) |
| **ROI** | Return on Investment — economia gerada pela automacao vs custo |
| **Scanner** | Script Node.js que le pastas e dados para atualizar o status |
| **Pasta de fase** | Diretorio em `C:\Projetos\` que indica o estagio (04_Iniciar, 01_Implementando, etc.) |
| **Override manual** | Campos preenchidos pelo lider para sobrescrever dados do scanner |
| **Pasta orfa** | Pasta de projeto sem vinculo no mapeamento |
| **Gate de validacao** | Verificacao de artefato obrigatorio antes de mover no Kanban |
| **Propose & approve** | Modelo onde gestor propoe e lider aprova mudancas |
| **Snapshot** | Versao publicada dos dados no Azure Blob para leitura |
| **Baseline** | Horas/mes que o processo consome antes da automacao |
| **Carga inicial** | Importacao unica dos dados do Excel para a ferramenta |
