---
name: project-mapping
description: "Painel de Gestão de Mapeamento — vincular processos a pastas, overrides manuais, pastas órfãs e exportar projects-map.json. Usage: /project-mapping"
context: fork
---

# Painel de Gestão de Mapeamento

Implementar o Painel de Gestão no `index.html` do GestaoIA.

**Leia o plano completo primeiro:**
- `.claude/plans/floofy-tinkering-wave.md` — seção "Plano: Painel de Gestão de Mapeamento"

**Leia os arquivos de referência:**
- `index.html` — entender padrões existentes (modal, toast, chips, glass, dark mode, localStorage)
- `scan-projects.mjs` — entender lógica de status (linhas 368-374), alertas, e como ler projects-map.json
- `projects-map.json` — estrutura atual (38 processos, campos: id, nome, area, gestor, nota, quando, termino, pasta)
- `data/projects.json` — output do scanner (kpis, alertas, processos com EAP)

## Contexto

O scanner determina status **apenas** pela localização da pasta do projeto:
- `07_Entregues/` → status "entregue"
- `08-Concluidos/` → status "concluido"
- Sem pasta → status "nao_iniciado" ou "atrasado_inicio"

**Problema**: 37 de 38 processos têm `pasta: ""`. Processos entregues sem pasta (feitos diretamente em sistemas como Mantis/SAP) aparecem como "não iniciado". 5 pastas órfãs não estão vinculadas.

**Solução**: Painel de Gestão no HTML que permite vincular, marcar overrides e exportar o JSON atualizado.

## O que implementar

### 1. CSS (~80 linhas)
Adicionar ao bloco `<style>` existente:
- `.mgmt-table` — tabela com header sticky, bordas glass
- `.mgmt-row-unmapped` — fundo amarelo sutil para processos sem pasta
- `.mgmt-fab` — botão flutuante fixo (bottom-right, gradient-hero, shadow)
- `.mgmt-select`, `.mgmt-textarea` — extensões de `.proc-select`, `.proc-input`
- `.mgmt-slider` — range input com thumb gradient roxo→teal
- `.mgmt-diff-add`, `.mgmt-diff-remove` — destaques no diff view
- Dark mode variants para todos

### 2. HTML (~180 linhas)
Adicionar antes de `</main>`:
```html
<div id="mgmt-panel" class="proc-modal-overlay hidden" role="dialog" aria-modal="true">
  <!-- Backdrop -->
  <!-- Container max-width:1200px -->
  <!-- Panel .glass com: -->
  <!--   Header: título + 4 summary cards + botão fechar -->
  <!--   Tab bar: 3 chips (Mapear | Pastas Órfãs | Overrides) -->
  <!--   Tab content panels (3 divs, show/hide) -->
  <!--   Export footer fixo -->
</div>
```

Adicionar na navbar (desktop e mobile):
```html
<a href="#" id="nav-gestao" class="..."><i data-lucide="settings"></i>Gestão</a>
```

Adicionar após footer:
```html
<button id="mgmt-fab" class="mgmt-fab" title="Painel de Gestão">
  <i data-lucide="settings" class="w-6 h-6 text-white"></i>
</button>
```

### 3. JavaScript (~600 linhas)
Adicionar ao bloco `<script>`:

#### 3.1 Core (`renderManagementPanel()`)
- Fetch `projects-map.json` (com fallback XHR para file://)
- Merge com edits de `localStorage('gestaoIA_mgmt')`
- Computar: mapeados, não mapeados, órfãs, entregues sem pasta
- Render summary cards
- Render tab bar
- Render tab content ativo
- Bind eventos

#### 3.2 Aba "Mapear Processos"
- Tabela HTML dos 38 processos
- Coluna "Pasta": `<select>` com pastas órfãs + opção custom
- Botão "Vincular" → salva no state
- Botão "Marcar Entregue (sem pasta)" → seta override
- Toolbar: "Auto-mapear por nome" (fuzzy match)
- Unmapped = fundo amarelo

#### 3.3 Fuzzy Auto-map
```javascript
function fuzzyMatch(processName, folderName) {
  const pNorm = processName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const fNorm = folderName.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (pNorm.includes(fNorm) || fNorm.includes(pNorm)) return 0.8;
  const pWords = processName.toLowerCase().split(/\s+/);
  const fWords = folderName.toLowerCase().split(/[_\-\s]+/);
  const overlap = pWords.filter(w => fWords.some(fw => fw.includes(w) || w.includes(fw)));
  return overlap.length / Math.max(pWords.length, 1);
}
```

#### 3.4 Aba "Pastas Órfãs"
- Lista de pastas em `_pastas_disponiveis` não vinculadas
- Cada item: path, fase detectada, ações (vincular a processo / ignorar)
- "Ignorar" → adiciona a `_pastas_ignoradas`

#### 3.5 Aba "Overrides Manuais"
- Form cards para processos sem pasta ou com overrides existentes
- `status_manual`: `<select>` (7 opções)
- `fase_manual`: `<select>` (8 opções)
- `progresso_manual`: `<input type="range">` 0-100
- `ganhos`: `<textarea>`
- `notas`: `<textarea>`
- Auto-save no state em memória

#### 3.6 Export
- "Exportar": `Blob` + `URL.createObjectURL` + `<a download="projects-map.json">`
- "Copiar": `navigator.clipboard.writeText()` + `showToast()`
- "Ver Diff": mini-modal listando campos alterados por processo
- Footer mostra instrução: "Salve como projects-map.json e execute node scan-projects.mjs"

#### 3.7 Wiring
- `nav-gestao` click → abre painel
- `mgmt-fab` click → abre painel
- ESC → fecha painel
- Backdrop click → fecha painel
- `body.style.overflow = 'hidden'` quando aberto

### 4. Scanner (~45 linhas em scan-projects.mjs)

#### 4.1 Ler novos campos (~15 linhas, no loop de processos):
```javascript
const statusManual = mp.status_manual || '';
const faseManual = mp.fase_manual || '';
const progressoManual = mp.progresso_manual ?? null;
const ganhosTxt = mp.ganhos || '';
const notasTxt = mp.notas || '';
```

#### 4.2 Override de status (~15 linhas, substituir bloco de status):
```javascript
if (statusManual && !folderExists) {
  status = statusManual;
  if (faseManual) faseAtual = faseManual;
} else {
  // lógica original
}
```

#### 4.3 Filtrar alertas (~10 linhas):
- Ler `_pastas_ignoradas` do map
- Filtrar alertas `novaPasta` para pastas ignoradas
- Suprimir `reprogramacao` para processos com `status_manual`

#### 4.4 Output (~5 linhas):
- Incluir `ganhos` e `notas` no JSON de output

## Padrões a seguir (do index.html existente)

- **Modal**: usar mesmas classes `proc-modal-overlay`, `proc-modal-backdrop`, `proc-modal-container`, `proc-modal-panel`
- **Animação**: `modal-entering` / `modal-exiting` (350ms / 200ms)
- **Glass**: classe `.glass` para glassmorphism
- **Tabs**: padrão `.tl-chip` + `.tl-chip.active`
- **Botões**: padrão `.kb-action-btn`
- **Inputs**: padrão `.proc-select`, `.proc-input`
- **Toast**: reusar `showToast()` ou criar toast dedicado
- **localStorage**: key `gestaoIA_mgmt`, estrutura `{ version, edits, ignoredFolders }`
- **Dark mode**: usar CSS vars `--pf-*`, `--glass-*`, variantes `.dark`
- **Icons**: Lucide via `data-lucide` attribute

## Skills a executar

- **PRÉ**: `/frontend-design Painel de gestão de mapeamento — modal fullscreen com 3 abas, tabela, forms, export. Visual Profarma premium.`
- **PÓS**: `/ui-ux painel de gestão` → acessibilidade
- **PÓS**: `/simplify` → revisar código
- **PÓS**: Agent `code-reviewer` → qualidade

## Verificação

1. Botão "Gestão" visível na navbar + FAB no canto inferior direito
2. Clicar → painel abre com animação, 4 cards-resumo corretos
3. Aba Mapear: 38 processos listados, 37 com fundo amarelo
4. Selecionar pasta → "Vincular" → card "Mapeados" incrementa
5. "Marcar Entregue" → override criado → card "Entregues s/ Pasta" incrementa
6. Aba Pastas Órfãs: 5 pastas listadas, vincular/ignorar funcionam
7. Aba Overrides: selects, slider e textareas funcionam
8. "Exportar" → JSON baixa com alterações
9. "Copiar" → JSON no clipboard + toast "Copiado!"
10. "Ver Diff" → mostra mudanças
11. Salvar JSON exportado → rodar scanner → scanner respeita overrides
12. Reabrir dashboard → dados refletem overrides (entregues > 0)
13. Dark mode: painel legível em dark
14. Responsivo: funciona em mobile (scroll vertical nas tabelas)
15. ESC fecha painel, focus trap funciona
