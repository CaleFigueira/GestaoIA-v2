---
paths:
  - "**/*"
---

# Project Documentation

## CLAUDE.md — Leitura obrigatoria

O arquivo `CLAUDE.md` e o bootstrap da IA. Ele existe na **raiz** e pode existir em **cada subpasta** do projeto. A IA DEVE:

1. **Inicio de sessao**: Ler `CLAUDE.md` da raiz. Ele orienta o que carregar e quando.
2. **Ao entrar em uma pasta** (ex: `apresentacao/`, `gestao/`, `scanner/`): Verificar se existe `CLAUDE.md` nessa pasta. Se existir, ler e seguir as instrucoes locais.
3. **Hierarquia**: Instrucoes do `CLAUDE.md` local complementam (nunca substituem) o da raiz. Em caso de conflito, o local prevalece para aquele escopo.
4. **Criar quando necessario**: Ao criar uma nova pasta principal do projeto, considerar criar um `CLAUDE.md` local com instrucoes especificas daquele modulo.

## Documentacao do projeto

Before creating new features or making architectural changes:
- Check `.specs/project/PROJECT.md` para visao, personas, goals, arquitetura.
- Check `.specs/project/ROADMAP.md` para milestones e features (M1/M2/M3).
- Check `.specs/project/STATE.md` para decisoes, blockers, lessons learned.
- Check `todo.md` para tracker de tarefas detalhado do milestone atual.
- Check `docs/prd_requisitos.md` for PRD completo com requisitos, user stories e regras de negócio do Gestão IA.
- Check `docs/spec.md` for requisitos funcionais v1 (referencia historica).
- Check `docs/stack-decisions.md` for ADRs de stack: escolhas aprovadas, rejeitadas, e em avaliação.
- Use `/load-docs <name>` if the doc is large (avoids context bloat).

Before creating or overwriting documentation files:
- Read the existing file first (if it exists) to avoid losing valid content.
- When a skill generates a design, use it as INPUT for docs — don't just copy/paste.
- Ensure new docs are consistent with existing docs (terms, models, decisions).
