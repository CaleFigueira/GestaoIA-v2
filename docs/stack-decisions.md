<!-- Use /load-docs stack-decisions to load this efficiently -->
# Stack Decisions (ADRs)

Registro de decisões técnicas de stack. Cada ADR documenta o que foi escolhido, rejeitado, e por quê.

## Índice

| # | Decisão | Status | Data |
|---|---|---|---|
| 001 | Stack Core fixa (Camada 1) | ✅ Aprovada | 2026-03-16 |
| 002 | UI padrão com exceções (Camada 2) | ✅ Aprovada | 2026-03-16 |
| 003 | Serviços via adapter pattern (Camada 3) | ✅ Aprovada | 2026-03-16 |
| 004 | Perfis de projeto (máx 3) | ✅ Aprovada | 2026-03-16 |
| 005 | Cloudflare D1 (SQLite) para apps financeiras | ❌ Rejeitada | 2026-03-16 |
| 006 | Hono + Workers como stack principal | ❌ Rejeitada | 2026-03-16 |
| 007 | Better Auth como provider padrão | ❌ Rejeitada | 2026-03-16 |
| 008 | tRPC para type-safety end-to-end | 🔬 Em avaliação | 2026-03-16 |
| 009 | Drizzle ORM como alternativa ao Prisma | 🔬 Em avaliação | 2026-03-16 |
| 010 | PostHog para analytics | 🔬 Em avaliação | 2026-03-16 |

---

## ADR-001: Stack Core fixa (Camada 1)

**Status:** ✅ Aprovada
**Data:** 2026-03-16
**Contexto:** Negócio de consultoria com múltiplos clientes. Cada stack diferente multiplica custo de manutenção, tokens AI, e superfície de segurança.

**Decisão:** Fixar Camada 1 em todos os projetos:
- Next.js 14+ (App Router)
- TypeScript 5+ (strict mode)
- Prisma + PostgreSQL
- Biome (lint/format)
- Vitest (testes)
- Zod (validação end-to-end)

**Motivo:** São as tecnologias que mais geram rules, skills e patterns no template Claude. Trocar qualquer uma invalida ~70% do trabalho de otimização de contexto.

**Consequência:** Não trocar nenhum item da Camada 1 sem validação de 2+ semanas em lab separado.

---

## ADR-002: UI padrão com exceções (Camada 2)

**Status:** ✅ Aprovada
**Data:** 2026-03-16

**Decisão:** Manter como padrão, permitir exceção por exigência de cliente:
- shadcn/ui + Tailwind CSS
- Zustand (client state)
- TanStack Query v5 (server state)
- React Hook Form + Zod resolver

**Regra de exceção:** Só trocar se cliente exigir design system específico (ex: Material UI corporativo). Nunca trocar "para experimentar".

---

## ADR-003: Serviços via adapter pattern (Camada 3)

**Status:** ✅ Aprovada
**Data:** 2026-03-16

**Decisão:** Serviços externos sempre atrás de adapter em `src/lib/adapters/`. Service nunca importa SDK direto.

**Serviços intercambiáveis:**
- Auth: Supabase Auth → Clerk → Auth0
- Email: Resend → SendGrid → SES
- Hosting: Vercel → Coolify → Railway
- Storage: Supabase Storage → S3 → R2
- Monitoring: Sentry → Axiom
- Analytics: PostHog → Plausible → GA4

**Motivo:** Permite trocar vendor sem reescrever lógica de negócio. Reduz lock-in.

---

## ADR-004: Perfis de projeto (máximo 3 ativos)

**Status:** ✅ Aprovada
**Data:** 2026-03-16

**Decisão:** Template suporta perfis que ativam/desativam camadas:

| Perfil | Quando usar | Stack |
|---|---|---|
| **fullstack-web** | SaaS, dashboards, apps com auth e CRUD | Camadas 1+2+3 completas |
| **api-light** | APIs, webhooks, integrações | Hono + CF Workers + D1/Drizzle |
| **ai-tooling** | RAG, automações AI | Python/Go + Ollama (repo separado) |

**Regra:** Começar com fullstack-web. Outros perfis só com demanda real de cliente. NUNCA criar perfil "porque pode precisar".

**Core compartilhado (todos os perfis):** `.claude/`, TypeScript, Biome, Vitest, Zod, estrutura modular.

---

## ADR-005: Cloudflare D1 (SQLite) para apps financeiras

**Status:** ❌ Rejeitada
**Data:** 2026-03-16
**Contexto:** Stack "AI-Optimized" do mercado usa D1 para scale-to-zero.

**Motivo da rejeição:** SQLite é insuficiente para aplicações financeiras — falta JSON nativo, full-text search robusto, e queries complexas que PostgreSQL oferece.

**Alternativa:** Manter PostgreSQL (Supabase) na Camada 1.

---

## ADR-006: Hono + Workers como stack principal

**Status:** ❌ Rejeitada
**Data:** 2026-03-16
**Contexto:** Stack "AI-Optimized" propõe Hono em Cloudflare Workers para backend.

**Motivo da rejeição:** Adiciona complexidade de deploy (edge runtime) sem ganho claro para monolith fullstack. Next.js API Routes já cobre o caso. Vercel free tier é suficiente para micro SaaS.

**Alternativa:** Reservar Hono+Workers para futuro perfil "api-light" quando houver demanda real.

---

## ADR-007: Better Auth como provider padrão

**Status:** ❌ Rejeitada
**Data:** 2026-03-16
**Contexto:** Stack "AI-Optimized" sugere Better Auth por integração com Cloudflare.

**Motivo da rejeição:** Menos maduro e battle-tested que NextAuth/Supabase Auth. Para apps financeiras, maturidade de auth é crítica.

**Alternativa:** Manter Supabase Auth + NextAuth.js v5 na Camada 3 (intercambiável via adapter).

---

## ADR-008: tRPC para type-safety end-to-end

**Status:** 🔬 Em avaliação
**Data:** 2026-03-16
**Contexto:** Stack T3 é essencialmente nossa stack + tRPC. Elimina duplicação de tipos entre front/back e reduz arquivos de API route.

**Prós:** Reduz tokens (menos arquivos), type-safety automática, DX superior.
**Contras:** Adiciona conceitos (routers, procedures), curva de aprendizado.

**Próximo passo:** Experimentar em projeto pessoal por 2+ semanas. Medir impacto em tokens.

---

## ADR-009: Drizzle ORM como alternativa ao Prisma

**Status:** 🔬 Em avaliação
**Data:** 2026-03-16
**Contexto:** Drizzle usa sintaxe TypeScript nativa (sem schema DSL separado), o que consome menos tokens AI.

**Prós:** Mais AI-friendly, sintaxe TS-nativa, queries mais leves.
**Contras:** Ecossistema menor, menos plugins, mais novo que Prisma.

**Próximo passo:** POC comparando mesmas queries em Prisma vs Drizzle. Medir verbosidade e tokens.

---

## ADR-010: PostHog para analytics

**Status:** 🔬 Em avaliação
**Data:** 2026-03-16
**Contexto:** Nenhum analytics no template atual. PostHog oferece funis, events, e feature flags.

**Prós:** Open-source, self-hostable, free tier generoso.
**Contras:** Adiciona dependência. Alternativas mais leves existem (Plausible).

**Próximo passo:** Adicionar como opção na Camada 3 quando surgir necessidade de analytics.

---

## Processo para novas ADRs

1. Experimentar em repo lab separado (nunca em cliente)
2. Validar por 2+ semanas de uso real
3. Medir impacto em consumo de tokens
4. Registrar ADR com status "Em avaliação"
5. Aprovar/rejeitar após validação
6. Projetos existentes NÃO migram automaticamente
