---
inclusion: always
---

# Steering: modo workspace

> Reforço curto das regras críticas deste workspace de **specs**. A fonte de
> verdade completa é o [`AGENTS.md`](../../AGENTS.md) — leia-o antes de qualquer
> ação. Aqui ficam só os lembretes que valem em toda interação.

- **⚠️ Esta pasta (`.kiro/specs/`) é uma VIEW GERADA, não a fonte.** O
  canônico vive em [`work/active/`](../../work/active/). Edite lá, depois rode
  `node automation/sync-kiro.js` para atualizar esta view. Editar aqui
  diretamente é perdido no próximo sync.
- **Dois repositórios.** Neste (specs): `pull` → edita `work/active/` → roda
  `sync-kiro.js` → `push`. No repo de **código**: **NUNCA** commite nem faça
  push — deixe as alterações no working tree para o dev humano revisar.
- **Um item por vez.** Atue em **uma** história **ou** **uma** task **ou** **uma**
  sub-task por sessão.
- **Jira é a verdade do status.** Leia o Jira para atribuição/status; **não atue
  em item de outra pessoa** e não copie status para os `.md`.
- **Onde codar:** consulte [`applications/<id>/application.yaml`](../../applications/)
  para achar o repo de cada app.
