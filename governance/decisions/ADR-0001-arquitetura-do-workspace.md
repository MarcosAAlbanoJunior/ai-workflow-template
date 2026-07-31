# ADR-0001 — Arquitetura do workspace: camadas permanente/temporário e specs fora de `.kiro/`

**Status:** aceito
**Data:** 2026-07-31
**Contexto de origem:** revisão arquitetural completa do workspace, feita para
que ele deixasse de ser centrado em uma ferramenta (Kiro) e passasse a
suportar dezenas de aplicações, centenas de épicos e múltiplos agentes de IA
trabalhando em paralelo.

## Contexto

A estrutura anterior guardava o conteúdo canônico (specs de épico/história)
dentro de `.kiro/specs/`, porque o Kiro só reconhece specs nesse caminho. Isso
tornava o workspace, na prática, centrado no Kiro: as demais ferramentas
(Copilot, Claude Code, Cursor, futuros agentes) "chegavam via ponteiro" a um
conteúdo hospedado em pasta de outra ferramenta.

Além disso, não existia separação entre **conhecimento permanente**
(arquitetura de uma aplicação, práticas de uma tecnologia) e **trabalho
temporário** (o épico/história em andamento) — cada história reexplicava
convenções e contexto técnico que deveriam ser reutilizados.

## Decisão

1. **Todo conteúdo canônico e agnóstico de ferramenta vive em pastas de
   topo neutras** (`applications/`, `knowledge/`, `work/`, `playbooks/`,
   `agents/`, `templates/`, `governance/`, `prompts/`), nunca dentro de uma
   pasta de ferramenta.
2. **Separação explícita entre permanente e temporário:** `applications/` e
   `knowledge/` mudam devagar e são reutilizados por muitas histórias; `work/`
   é temporário e tem ciclo de vida (`active/` → `archive/`).
3. **`work/` é aninhado de verdade** (épico → história como subpasta) — mais
   navegável que uma lista flat quando o workspace cresce para centenas de
   histórias.
4. **`.kiro/specs/` deixa de ser canônico e passa a ser uma *view gerada*** a
   partir de `work/active/`, produzida por `automation/sync-kiro.js`. Isso
   preserva o fluxo nativo do Kiro (painel, checkboxes) sem fazer dele o dono
   do conteúdo.
5. **Ferramentas são consumidoras via adapters finos** (`.kiro/`, `.github/`,
   `.cursor/`) que apontam para o conteúdo — nunca o hospedam.
6. **Metadados estruturados (`*.yaml`) acompanham cada nível** (`workspace.yaml`,
   `application.yaml`, `epic.yaml`, `story.yaml`) para permitir automação e
   uma estratégia de carregamento de contexto seletiva (ver seção "Estratégia
   de contexto" no `AGENTS.md`).

## Alternativas consideradas

- **Manter specs em `.kiro/specs/` (status quo)** — descartada porque mantém o
  acoplamento a uma ferramenta específica, o oposto do objetivo declarado do
  workspace.
- **Mover specs para pasta neutra sem gerar view para o Kiro** — descartada
  porque tira do usuário Kiro o fluxo nativo de specs sem necessidade; gerar a
  view resolve os dois lados.
- **Manter `work/` flat (como era `.kiro/specs/`)** — descartada porque não
  escala para centenas de histórias sem virar um diretório ilegível; a
  restrição de "flat" só existe no Kiro, não precisa contaminar o canônico.

## Consequências

- Ganha-se independência de ferramenta real, não apenas nominal.
- Passa a existir uma camada de conhecimento reutilizável, reduzindo repetição
  entre histórias.
- Custo: existe agora um passo de geração (`sync-kiro.js`) que precisa rodar
  para o painel do Kiro refletir `work/active/` — é automação a manter, ainda
  que simples e sem dependências externas.
- Migração de conteúdo existente é mecânica (mover pastas, ajustar caminhos
  relativos), documentada no histórico desta branch (`feature/enterprise-workspace`).
