# Tasks — `<PROJ-YY · título da história>`

> Passos da história, quebrados em **sub-tasks** atômicas. Cada sub-task carrega
> a etiqueta de **onde** ela atua: aplicação e camada (front/back). O `id` de
> cada aplicação bate com [`applications/<id>/`](../../../../applications/);
> os mesmos ids devem estar espelhados em [`story.yaml`](story.yaml).
>
> Siga o fluxo descrito no playbook referenciado em `story.yaml` (ex.:
> [`playbooks/implement-feature/`](../../../../playbooks/implement-feature/)).
>
> **Regras (do [`AGENTS.md`](../../../../AGENTS.md)):**
> - A IA atua em **uma sub-task por vez**.
> - **Status/atribuição é do Jira** — não marque responsável aqui.
> - Ao concluir, marque `- [x]`, faça **`pull` e `push` deste repo de specs**.
> - No **repo de código** do app, **não** commite nem faça push.
>
> Formato: `- [ ] <ID> <descrição> · app: <app> · camada: <front|back>`

## Sub-tasks

- [ ] `<PROJ-105>` `<descrição da sub-task de back>` · app: `<example-app>` · camada: back
- [ ] `<PROJ-106>` `<descrição da sub-task de front>` · app: `<outro-app>` · camada: front

> Uma história pode ter só uma sub-task, ou várias feitas uma por vez. Front e
> back podem coexistir na mesma história, cada sub-task na sua aplicação.

## Fechamento

- [ ] `<verificação final da história>`
- [ ] Atualizar o [`handoff.md`](handoff.md) desta pasta com o estado da sessão.
