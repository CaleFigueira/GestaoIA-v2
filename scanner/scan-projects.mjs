#!/usr/bin/env node
/**
 * scan-projects.mjs
 *
 * Scanner do Programa de Transformação Digital — Grupo Profarma
 * Lê JSONs de dados + projects-map.json + pastas em C:\Projetos\
 * Gera data/projects.json com EAP, alertas e KPIs
 *
 * Uso: node scan-projects.mjs
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// ─── Paths ───────────────────────────────────────────────────────────
const ROOT = dirname(fileURLToPath(import.meta.url));
const PROJETOS_ROOT = resolve('C:/Projetos');

const PATHS = {
  backlog:      join(ROOT, 'data', 'backlog.json'),
  processos:    join(ROOT, 'data', 'Processos.json'),
  indicadorPM:  join(ROOT, 'data', 'Indicador_PM.json'),
  projectsMap:  join(ROOT, 'projects-map.json'),
  output:       join(ROOT, 'data', 'projects.json'),
};

// ─── Phase mapping: folder prefix → phase code ──────────────────────
const PHASE_MAP = {
  '04_Iniciar':       'iniciar',
  '06_Especeficando': 'especificacao',
  '01_Implementando': 'implementacao',
  '07_Entregues':     'entrega',
  '08-Concluidos':    'concluido',
  '09_Hold':          'hold',
};

// Folders that contain projects (scan for orphans)
const PHASE_FOLDERS = Object.keys(PHASE_MAP);

// ─── EAP milestones in order ─────────────────────────────────────────
const EAP_MILESTONES = [
  'iniciar',
  'especificacao',
  'specTecnica',
  'implementacao',
  'entrega',
  'concluido',
  'acompanhamento',
];

// Phase hierarchy (higher index = more advanced)
const PHASE_ORDER = {
  'nenhuma':         0,
  'hold':            0,
  'iniciar':         1,
  'especificacao':   2,
  'implementacao':   3,
  'entrega':         4,
  'concluido':       5,
};

// ─── Helpers ─────────────────────────────────────────────────────────

/** Parse Brazilian date "dd/mmm/yy" or "dd/mmm/26" to ISO string */
function parseBrDate(str) {
  if (!str || str.trim() === '') return null;
  const months = {
    jan: '01', fev: '02', mar: '03', abr: '04', mai: '05', jun: '06',
    jul: '07', ago: '08', set: '09', out: '10', nov: '11', dez: '12',
  };
  // Format: "04/fev/26" or "04/fev/2026"
  const parts = str.trim().split('/');
  if (parts.length !== 3) return null;
  const day = parts[0].padStart(2, '0');
  const monthKey = parts[1].toLowerCase().substring(0, 3);
  const month = months[monthKey];
  if (!month) return null;
  let year = parts[2];
  if (year.length === 2) year = '20' + year;
  return `${year}-${month}-${day}`;
}

/** Parse Brazilian number "4,3" → 4.3 */
function parseBrNumber(str) {
  if (!str || str.trim() === '') return 0;
  return parseFloat(str.replace(',', '.')) || 0;
}

/** Parse Brazilian percentage "25%" → 25 */
function parseBrPercent(str) {
  if (!str || str.trim() === '') return 0;
  return parseFloat(str.replace('%', '').replace(',', '.')) || 0;
}

/** Safely read a JSON file */
function loadJson(path) {
  if (!existsSync(path)) {
    console.error(`  ⚠️  Arquivo não encontrado: ${path}`);
    return null;
  }
  const raw = readFileSync(path, 'utf-8');
  // Strip BOM if present
  const clean = raw.charCodeAt(0) === 0xFEFF ? raw.slice(1) : raw;
  try {
    return JSON.parse(clean);
  } catch (err) {
    console.error(`  ⚠️  JSON inválido em ${path}: ${err.message}`);
    return null;
  }
}

/** Check if a directory exists */
function dirExists(p) {
  try { return existsSync(p) && statSync(p).isDirectory(); } catch { return false; }
}

/** Check if a file exists */
function fileExists(p) {
  try { return existsSync(p) && statSync(p).isFile(); } catch { return false; }
}

/** List subdirectories of a path */
function listDirs(p) {
  if (!dirExists(p)) return [];
  try {
    return readdirSync(p, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);
  } catch { return []; }
}

/** List files in a directory (non-recursive) */
function listFiles(p) {
  if (!dirExists(p)) return [];
  try {
    return readdirSync(p, { withFileTypes: true })
      .filter(d => d.isFile())
      .map(d => d.name);
  } catch { return []; }
}

/** Count [x] and [ ] checkboxes in a markdown file */
function countCheckboxes(filePath) {
  if (!fileExists(filePath)) return { done: 0, total: 0 };
  const content = readFileSync(filePath, 'utf-8');
  const done = (content.match(/- \[x\]/gi) || []).length;
  const pending = (content.match(/- \[ \]/g) || []).length;
  return { done, total: done + pending };
}

/** Check for ⚠️ or blocker markers in a file */
function findBlockers(filePath) {
  if (!fileExists(filePath)) return [];
  const content = readFileSync(filePath, 'utf-8');
  const blockers = [];
  const lines = content.split('\n');
  for (const line of lines) {
    // Detect ⚠️ emoji or "BLOQUEIO" / "BLOCKED" markers
    if (line.includes('⚠️') || line.includes('⚠') ||
        /\b(BLOQUEIO|BLOCKED|BLOCKER)\b/i.test(line)) {
      const clean = line.replace(/^[-*#\s]+/, '').trim();
      if (clean) blockers.push(clean);
    }
  }
  return blockers;
}

// ─── Terminal colors (ANSI) ──────────────────────────────────────────
const c = {
  reset:   '\x1b[0m',
  bold:    '\x1b[1m',
  dim:     '\x1b[2m',
  red:     '\x1b[31m',
  green:   '\x1b[32m',
  yellow:  '\x1b[33m',
  blue:    '\x1b[34m',
  magenta: '\x1b[35m',
  cyan:    '\x1b[36m',
  white:   '\x1b[37m',
  bgRed:   '\x1b[41m',
  bgYellow:'\x1b[43m',
  bgBlue:  '\x1b[44m',
  bgGreen: '\x1b[42m',
};

// ═══════════════════════════════════════════════════════════════════════
// MAIN SCANNER
// ═══════════════════════════════════════════════════════════════════════

function main() {
  console.log(`\n${c.bold}${c.magenta}╔══════════════════════════════════════════════════╗${c.reset}`);
  console.log(`${c.bold}${c.magenta}║  Scanner — Programa de Transformação Digital     ║${c.reset}`);
  console.log(`${c.bold}${c.magenta}║  Grupo Profarma                                  ║${c.reset}`);
  console.log(`${c.bold}${c.magenta}╚══════════════════════════════════════════════════╝${c.reset}\n`);

  // ─── 1. Load data sources ──────────────────────────────────────────
  console.log(`${c.cyan}[1/6]${c.reset} Carregando dados...`);

  const backlogData = loadJson(PATHS.backlog);
  const processosData = loadJson(PATHS.processos);
  const indicadorData = loadJson(PATHS.indicadorPM);
  const mapData = loadJson(PATHS.projectsMap);

  if (!backlogData || !mapData) {
    console.error(`${c.red}ERRO: Dados essenciais não encontrados. Abortando.${c.reset}`);
    process.exit(1);
  }

  const mapProcessos = mapData.processos || [];
  console.log(`  ✓ backlog.json: ${backlogData.length} registros`);
  console.log(`  ✓ Processos.json: ${processosData ? processosData.length : 0} registros`);
  console.log(`  ✓ Indicador_PM.json: ${indicadorData ? indicadorData.length : 0} registros`);
  console.log(`  ✓ projects-map.json: ${mapProcessos.length} processos\n`);

  // ─── 2. Build lookup indexes ───────────────────────────────────────
  console.log(`${c.cyan}[2/6]${c.reset} Indexando dados...`);

  // Index backlog by process name
  const backlogByName = {};
  for (const item of backlogData) {
    const name = item['Nome do Processo'];
    if (name) backlogByName[name.trim()] = item;
  }

  // Index Processos by process name (skip header row)
  const processosByName = {};
  if (processosData) {
    for (const item of processosData) {
      const name = item['Nome do Processo'];
      if (name && name !== 'Título claro e objetivo do processo') {
        processosByName[name.trim()] = item;
      }
    }
  }

  // Index Indicador PM by process name (rows where Col2 has a process name)
  const indicadorByName = {};
  if (indicadorData) {
    for (const item of indicadorData) {
      const num = item['INDICADOR PM - VALOR ENTREGUE PONDERADO (VEP)'];
      const name = item['Col2'];
      // Skip header/meta rows — process rows have numeric IDs
      if (name && /^\d+$/.test(num?.toString().trim())) {
        indicadorByName[name.trim()] = item;
      }
    }
  }

  // Extract VEP monthly data
  const vepData = extractVepData(indicadorData);

  console.log(`  ✓ Backlog indexado: ${Object.keys(backlogByName).length} processos`);
  console.log(`  ✓ Processos indexado: ${Object.keys(processosByName).length} processos`);
  console.log(`  ✓ Indicador PM indexado: ${Object.keys(indicadorByName).length} processos\n`);

  // ─── 3. Scan project folders ───────────────────────────────────────
  console.log(`${c.cyan}[3/6]${c.reset} Escaneando pastas em C:\\Projetos\\...`);

  // Build a set of known project names from projects-map.json
  const knownProjects = new Set();
  for (const p of mapProcessos) {
    if (p.pasta) {
      // Support both "ai.mantis" and legacy "09_Hold/ai.mantis"
      const projectName = p.pasta.includes('/') ? p.pasta.split('/').pop() : p.pasta;
      knownProjects.add(projectName);
    }
  }

  // Scan phase folders for orphan detection
  const allProjectFolders = new Map(); // projectName → { relPath, phase }
  for (const phaseFolder of PHASE_FOLDERS) {
    const phaseDir = join(PROJETOS_ROOT, phaseFolder);
    const phase = PHASE_MAP[phaseFolder];
    const subdirs = listDirs(phaseDir);
    for (const sub of subdirs) {
      const relPath = `${phaseFolder}/${sub}`;
      allProjectFolders.set(sub, { relPath, phase });
    }
  }

  console.log(`  ✓ ${allProjectFolders.size} pastas de projeto encontradas\n`);

  // ─── 4. Build process records ──────────────────────────────────────
  console.log(`${c.cyan}[4/6]${c.reset} Montando processos...`);

  const processos = [];
  const alertas = [];
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  for (const mp of mapProcessos) {
    const nome = mp.nome;
    const backlog = backlogByName[nome] || {};
    const proc = processosByName[nome] || {};
    const indic = indicadorByName[nome] || {};

    // ── Merge data from all sources ──
    const scores = {
      impacto:        parseInt(backlog['Impacto no Negócio \n(peso 30%)'] || backlog['Impacto no Negócio (peso 30%)']) || 0,
      volume:         parseInt(backlog['Volume e Frequência (peso 20%)'] || backlog['Volume e Frequência \n(peso 20%)']) || 0,
      complexidade:   parseInt(backlog['Complexidade e Risco (peso 30%)'] || backlog['Complexidade e Risco \n(peso 30%)']) || 0,
      potencialIA:    parseInt(backlog['Potencial de Ganho com IA\n(peso 20%)'] || backlog['Potencial de Ganho com IA (peso 20%)']) || 0,
    };

    const quando = parseBrDate(mp.quando) || parseBrDate(backlog['Quando']);
    const termino = parseBrDate(mp.termino) || parseBrDate(backlog['Termino']);
    const horas = parseBrNumber(proc['Horas'] || '0');
    const hc = parseBrNumber(proc['HC'] || '0');

    // ── Scan folder ──
    // pasta can be just project name (e.g. "ai.mantis") or full path (e.g. "09_Hold/ai.mantis")
    // Scanner searches all phase folders to find the project automatically
    const pastaRaw = mp.pasta || '';
    let pasta = pastaRaw;
    let folderPath = null;
    let folderExists = false;

    if (pastaRaw) {
      // If it contains a slash, try as-is first (legacy full path)
      if (pastaRaw.includes('/')) {
        folderPath = join(PROJETOS_ROOT, pastaRaw);
        folderExists = dirExists(folderPath);
      }
      // If not found or no slash, search all phase folders + root
      if (!folderExists) {
        for (const phaseDir of PHASE_FOLDERS) {
          const candidate = join(PROJETOS_ROOT, phaseDir, pastaRaw);
          if (dirExists(candidate)) {
            folderPath = candidate;
            pasta = phaseDir + '/' + pastaRaw;
            folderExists = true;
            break;
          }
        }
        // Also check root of PROJETOS_ROOT
        if (!folderExists) {
          const rootCandidate = join(PROJETOS_ROOT, pastaRaw);
          if (dirExists(rootCandidate)) {
            folderPath = rootCandidate;
            pasta = pastaRaw;
            folderExists = true;
          }
        }
      }
    }

    let faseAtual = 'nenhuma';
    let progresso = 0;
    let bloqueios = [];
    let hasSpec = false;
    let hasBlueprint = false;
    let hasPrd = false;
    let hasRoadmap = false;
    let roadmapProgress = { done: 0, total: 0 };

    if (folderExists && pasta) {
      // Detect phase from folder prefix
      const phasePrefix = pasta.split('/')[0];
      faseAtual = PHASE_MAP[phasePrefix] || 'nenhuma';

      // Scan docs/
      const docsDir = join(folderPath, 'docs');
      if (dirExists(docsDir)) {
        const docFiles = listFiles(docsDir).map(f => f.toLowerCase());
        hasSpec = docFiles.some(f => f.startsWith('spec') && f.endsWith('.md'));
        hasBlueprint = docFiles.includes('blueprint.md');
        hasPrd = docFiles.some(f => f.includes('prd'));
      }

      // Scan roadmap.md / todo.md for progress
      const roadmapPath = join(folderPath, 'docs', 'roadmap.md');
      const roadmapRootPath = join(folderPath, 'roadmap.md');
      const todoPath = join(folderPath, 'docs', 'todo.md');
      const todoRootPath = join(folderPath, 'todo.md');

      // Try roadmap first, then todo
      for (const fp of [roadmapPath, roadmapRootPath, todoPath, todoRootPath]) {
        if (fileExists(fp)) {
          const cb = countCheckboxes(fp);
          // Only count as having roadmap if there are actual tasks
          if (cb.total > 0) {
            hasRoadmap = true;
            if (cb.total > roadmapProgress.total) {
              roadmapProgress = cb;
            }
          }
        }
      }

      if (roadmapProgress.total > 0) {
        progresso = Math.round((roadmapProgress.done / roadmapProgress.total) * 100);
      }

      // Detect blockers
      for (const fp of [roadmapPath, roadmapRootPath, todoPath, todoRootPath]) {
        bloqueios.push(...findBlockers(fp));
      }
    }

    // Indicador PM % conclusão
    const indicadorPercent = parseBrPercent(indic['Col6'] || '0');

    // ── Read manual override fields from projects-map ──
    const statusManual = mp.status_manual || '';
    const faseManual = mp.fase_manual || '';
    const progressoManual = mp.progresso_manual ?? null;
    const ganhosTxt = mp.ganhos || '';
    const notasTxt = mp.notas || '';

    // ── Determine status (with manual override support) ──
    let status = 'nao_iniciado';
    if (statusManual && !folderExists) {
      // Manual override takes precedence when no folder exists
      status = statusManual;
      if (faseManual) faseAtual = faseManual;
      if (progressoManual !== null) progresso = progressoManual;
    } else if (faseAtual === 'concluido') status = 'concluido';
    else if (faseAtual === 'entrega') status = 'entregue';
    else if (faseAtual === 'hold') status = 'hold';
    else if (faseAtual !== 'nenhuma') status = 'em_andamento';
    else if (quando && quando <= today) status = 'atrasado_inicio';

    // ── Build EAP ──
    const phaseLevel = PHASE_ORDER[faseAtual] || 0;

    const eap = {
      iniciar: {
        status: phaseLevel >= 1 ? 'concluido' : 'pendente',
        evidencia: phaseLevel >= 1 ? 'Pasta existe' : '',
      },
      especificacao: {
        status: (hasPrd || hasSpec)
          ? 'concluido'
          : phaseLevel >= 2 ? 'parcial' : 'pendente',
        evidencia: hasPrd ? 'PRD encontrado em docs/' :
                   hasSpec ? 'spec.md encontrado em docs/' :
                   phaseLevel >= 2 ? 'Pasta em Especificação mas sem PRD/spec' : '',
      },
      specTecnica: {
        status: hasBlueprint
          ? 'concluido'
          : phaseLevel >= 2 ? 'parcial' : 'pendente',
        evidencia: hasBlueprint ? 'blueprint.md encontrado em docs/' :
                   phaseLevel >= 2 ? 'Pasta em Especificação mas sem blueprint' : '',
      },
      implementacao: {
        status: phaseLevel >= 3
          ? (progresso >= 100 ? 'concluido' : 'parcial')
          : 'pendente',
        evidencia: phaseLevel >= 3
          ? `${progresso}% tasks concluídas${roadmapProgress.total > 0 ? ` (${roadmapProgress.done}/${roadmapProgress.total})` : ''}`
          : '',
      },
      entrega: {
        status: phaseLevel >= 4 ? 'concluido' : 'pendente',
        evidencia: phaseLevel >= 4 ? 'Pasta em Entregues' : '',
      },
      concluido: {
        status: phaseLevel >= 5 ? 'concluido' : 'pendente',
        evidencia: phaseLevel >= 5 ? 'Pasta em Concluídos' : '',
      },
      acompanhamento: {
        status: 'pendente', // Would need "ganhos" field to determine
        evidencia: '',
      },
    };

    // ── Build process record ──
    const record = {
      id: mp.id,
      nome,
      area: mp.area,
      gestor: mp.gestor || proc['Gestor do Processo'] || '',
      nota: mp.nota,
      scores,
      descricao: backlog['O que é feito no processo (passo a passo resumido)'] ||
                 proc['O que é feito no processo (passo a passo resumido)'] || '',
      tempoMedio: backlog['Tempo médio de execução e frequência'] ||
                  proc['Tempo médio de execução e frequência'] || '',
      entradas: proc['O que entra no processo (dados/documentos/informações)'] || '',
      saidas: proc['O que sai do processo (entregas/resultados)'] || '',
      sistemas: proc['Sistemas/Ferramentas utilizados'] || '',
      tipoProcesso: proc['Tipo Processo (Recorrencia / Demanda)'] || '',
      horas,
      hc,
      quando,
      termino,
      pasta,
      faseAtual,
      status,
      progresso,
      indicadorPercent,
      eap,
      bloqueios,
      ganhos: ganhosTxt,
      notas: notasTxt,
    };

    processos.push(record);

    // ── Generate alerts for this process ──

    // Alert: Atraso (deadline passed, not delivered)
    if (termino && termino < today &&
        !['concluido', 'entregue'].includes(status)) {
      alertas.push({
        tipo: 'atraso',
        mensagem: `Prazo expirado em ${termino}`,
        processo: nome,
        acao: 'Revisar cronograma ou atualizar status',
      });
    }

    // Alert: Reprogramação (start date passed, no folder) — suppress if manual status set
    if (quando && quando < today && !folderExists && status !== 'hold' && !statusManual) {
      alertas.push({
        tipo: 'reprogramacao',
        mensagem: `Data de início ${quando} já passou e projeto não possui pasta`,
        processo: nome,
        acao: 'Criar pasta do projeto ou reprogramar data de início',
      });
    }

    // Alert: Bloqueios detectados
    for (const bloq of bloqueios) {
      alertas.push({
        tipo: 'bloqueio',
        mensagem: bloq,
        processo: nome,
        acao: 'Resolver bloqueio identificado',
      });
    }

    // Alert: Sem roadmap (em implementação sem roadmap)
    if (faseAtual === 'implementacao' && !hasRoadmap) {
      alertas.push({
        tipo: 'semRoadmap',
        mensagem: 'Projeto em implementação sem roadmap.md ou todo.md',
        processo: nome,
        acao: 'Criar roadmap.md com tasks do projeto',
      });
    }
  }

  // ── Alert: Excesso de paralelo (3+ em implementação) ──
  const emImplementacao = processos.filter(p => p.faseAtual === 'implementacao');
  if (emImplementacao.length >= 3) {
    alertas.push({
      tipo: 'paralelo',
      mensagem: `${emImplementacao.length} projetos simultâneos em implementação (máximo recomendado: 2)`,
      processo: emImplementacao.map(p => p.nome).join(', '),
      acao: 'Priorizar e mover excedentes para hold ou aguardar conclusão',
    });
  }

  // ── Alert: Novas pastas (sem vínculo no Excel) ──
  // Read ignored folders from projects-map
  const ignoredFolders = new Set(mapData._pastas_ignoradas || []);

  for (const [projectName, info] of allProjectFolders.entries()) {
    if (!knownProjects.has(projectName) && !ignoredFolders.has(projectName) && !ignoredFolders.has(info.relPath)) {
      alertas.push({
        tipo: 'novaPasta',
        mensagem: `Pasta "${info.relPath}" encontrada em C:\\Projetos\\ sem vínculo no projects-map.json`,
        processo: projectName,
        pasta: projectName,
        acao: 'Adicionar ao projects-map.json ou remover pasta',
      });
    }
  }

  console.log(`  ✓ ${processos.length} processos montados`);
  console.log(`  ✓ ${alertas.length} alertas gerados\n`);

  // ─── 5. Calculate KPIs ─────────────────────────────────────────────
  console.log(`${c.cyan}[5/6]${c.reset} Calculando KPIs...`);

  const entregues = processos.filter(p =>
    ['concluido', 'entregue', 'entrega'].includes(p.status) ||
    ['concluido', 'entrega'].includes(p.faseAtual)
  ).length;

  const emAndamento = processos.filter(p =>
    p.status === 'em_andamento'
  ).length;

  const areas = new Set(processos.map(p => p.area));

  const totalHoras = processos.reduce((sum, p) => sum + p.horas, 0);

  const percentualConcluido = processos.length > 0
    ? parseFloat(((entregues / processos.length) * 100).toFixed(1))
    : 0;

  const kpis = {
    total: processos.length,
    entregues,
    emAndamento,
    areas: areas.size,
    percentualConcluido,
    horasBaseline: totalHoras,
  };

  console.log(`  Total: ${kpis.total} | Entregues: ${kpis.entregues} | Em andamento: ${kpis.emAndamento}`);
  console.log(`  Áreas: ${kpis.areas} | Concluído: ${kpis.percentualConcluido}% | Horas: ${kpis.horasBaseline}\n`);

  // ─── 6. Build and write output ─────────────────────────────────────
  console.log(`${c.cyan}[6/6]${c.reset} Gravando data/projects.json...`);

  const output = {
    geradoEm: new Date().toISOString(),
    kpis,
    vep: vepData,
    alertas,
    processos,
  };

  writeFileSync(PATHS.output, JSON.stringify(output, null, 2), 'utf-8');
  console.log(`  ✓ Gravado: ${PATHS.output}\n`);

  // ─── Print summary ─────────────────────────────────────────────────
  printSummary(output);
}

// ─── Extract VEP monthly data from Indicador_PM.json ─────────────────
function extractVepData(indicadorData) {
  if (!indicadorData) return null;

  const vep = {
    atual: 0,
    metaAnual: 72,
    metaMensal: 6.5,
    maximoPossivel: 124,
    processosConcluidos: 0,
    mensal: {
      meses: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      meta: [],
      realizado: [],
      percentAtingido: [],
    },
  };

  for (const item of indicadorData) {
    const label = item['INDICADOR PM - VALOR ENTREGUE PONDERADO (VEP)'];

    if (label === 'VEP Atual') {
      vep.atual = parseBrNumber(item['Col2'] || '0');
    } else if (label === 'Máximo Possível') {
      vep.maximoPossivel = parseBrNumber(item['Col2'] || '124');
    } else if (label === 'Meta') {
      // Monthly targets
      vep.mensal.meta = [
        parseBrNumber(item['Col2']),  parseBrNumber(item['Col3']),
        parseBrNumber(item['Col4']),  parseBrNumber(item['Col5']),
        parseBrNumber(item['Col6']),  parseBrNumber(item['Col7']),
        parseBrNumber(item['Col8']),  parseBrNumber(item['Col9']),
        parseBrNumber(item['Col10']), parseBrNumber(item['Col11']),
        parseBrNumber(item['Col12']), parseBrNumber(item['Col13']),
      ];
    } else if (label === 'Realizado') {
      vep.mensal.realizado = [
        parseBrNumber(item['Col2']),  parseBrNumber(item['Col3']),
        parseBrNumber(item['Col4']),  parseBrNumber(item['Col5']),
        parseBrNumber(item['Col6']),  parseBrNumber(item['Col7']),
        parseBrNumber(item['Col8']),  parseBrNumber(item['Col9']),
        parseBrNumber(item['Col10']), parseBrNumber(item['Col11']),
        parseBrNumber(item['Col12']), parseBrNumber(item['Col13']),
      ];
    } else if (label === '% Ating.') {
      vep.mensal.percentAtingido = [
        parseBrPercent(item['Col2']),  parseBrPercent(item['Col3']),
        parseBrPercent(item['Col4']),  parseBrPercent(item['Col5']),
        parseBrPercent(item['Col6']),  parseBrPercent(item['Col7']),
        parseBrPercent(item['Col8']),  parseBrPercent(item['Col9']),
        parseBrPercent(item['Col10']), parseBrPercent(item['Col11']),
        parseBrPercent(item['Col12']), parseBrPercent(item['Col13']),
      ];
    }

    // Extract header row info
    const col5 = item['Col5'];
    const col6 = item['Col6'];
    if (col5 === 'Meta Anual') vep.metaAnual = parseBrNumber(col6);
    if (col5 === 'Meta Mensal') vep.metaMensal = parseBrNumber(col6);
    if (col5 === 'Processos Concluídos') vep.processosConcluidos = parseInt(col6) || 0;
  }

  return vep;
}

// ─── Print colored summary ───────────────────────────────────────────
function printSummary(output) {
  const { kpis, alertas, processos } = output;

  console.log(`${c.bold}${c.magenta}═══════════════════════════════════════════════════${c.reset}`);
  console.log(`${c.bold}  RESUMO DO SCAN${c.reset}`);
  console.log(`${c.bold}${c.magenta}═══════════════════════════════════════════════════${c.reset}\n`);

  // KPIs
  console.log(`  ${c.bold}KPIs:${c.reset}`);
  console.log(`    Total de processos:    ${c.bold}${kpis.total}${c.reset}`);
  console.log(`    Entregues/Concluídos:  ${c.green}${kpis.entregues}${c.reset}`);
  console.log(`    Em andamento:          ${c.yellow}${kpis.emAndamento}${c.reset}`);
  console.log(`    Áreas atendidas:       ${kpis.areas}`);
  console.log(`    % Concluído:           ${kpis.percentualConcluido}%`);
  console.log(`    Horas baseline:        ${kpis.horasBaseline}h`);

  // Phase distribution
  const byPhase = {};
  for (const p of processos) {
    byPhase[p.faseAtual] = (byPhase[p.faseAtual] || 0) + 1;
  }
  console.log(`\n  ${c.bold}Distribuição por fase:${c.reset}`);
  for (const [phase, count] of Object.entries(byPhase).sort((a, b) => b[1] - a[1])) {
    const bar = '█'.repeat(count);
    console.log(`    ${phase.padEnd(16)} ${c.cyan}${bar}${c.reset} ${count}`);
  }

  // Alerts
  if (alertas.length > 0) {
    console.log(`\n  ${c.bold}Alertas (${alertas.length}):${c.reset}`);
    const alertColors = {
      atraso:        c.red,
      bloqueio:      c.red,
      reprogramacao: c.yellow,
      paralelo:      c.yellow,
      semRoadmap:    c.yellow,
      novaPasta:     c.blue,
    };
    const alertIcons = {
      atraso:        '🔴',
      bloqueio:      '🔴',
      reprogramacao: '🟡',
      paralelo:      '🟡',
      semRoadmap:    '🟡',
      novaPasta:     '🔵',
    };

    // Group by type
    const byType = {};
    for (const a of alertas) {
      if (!byType[a.tipo]) byType[a.tipo] = [];
      byType[a.tipo].push(a);
    }

    for (const [tipo, items] of Object.entries(byType)) {
      const color = alertColors[tipo] || c.white;
      const icon = alertIcons[tipo] || '⚪';
      console.log(`\n    ${icon} ${color}${c.bold}${tipo.toUpperCase()}${c.reset} (${items.length})`);
      for (const a of items) {
        console.log(`       ${color}${a.processo}${c.reset}: ${a.mensagem}`);
      }
    }
  } else {
    console.log(`\n  ${c.green}✓ Nenhum alerta detectado${c.reset}`);
  }

  console.log(`\n${c.bold}${c.magenta}═══════════════════════════════════════════════════${c.reset}`);
  console.log(`  Gerado em: ${output.geradoEm}`);
  console.log(`${c.bold}${c.magenta}═══════════════════════════════════════════════════${c.reset}\n`);
}

// ─── Run ─────────────────────────────────────────────────────────────
main();
