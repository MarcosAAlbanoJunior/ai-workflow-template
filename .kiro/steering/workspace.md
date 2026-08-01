---
inclusion: always
---

# Steering: modo workspace

> Reforço curto das regras críticas. A fonte de verdade completa é o
> [`AGENTS.md`](../../AGENTS.md) — leia-o antes de qualquer ação.

- **⚠️ Esta pasta (`.kiro/specs/`) é uma VIEW GERADA, não a fonte.** O
  canônico vive em [`work/active/`](../../work/active/). Editar aqui é perdido
  no próximo sync.
- **Comece a sessão com `node automation/start-story.js <ID>`** — aceita o ID
  de um work item ou de uma **sub-task**. Ele grava
  `.context/resolved-context.yaml`; **leia esse arquivo** em vez de resolver o
  contexto por conta própria.
- **Dois repositórios.** Neste (specs): `start-story` → edita `work/active/` →
  `finish-story`. No repo de **código**: **NUNCA** commite nem faça push.
- **Um item por vez.** Um work item **ou** uma sub-task por sessão.
- **Jira é a verdade do status.** Não atue em item de outra pessoa e não copie
  status para os `.md`.
- **Onde codar:** `code_map` e `commands` em
  [`applications/<id>/application.yaml`](../../applications/) — não redescubra
  a estrutura do repositório com `ls`/`grep`.
