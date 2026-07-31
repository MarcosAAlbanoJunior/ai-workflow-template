# Tasks — `<PROJ-YY · título da história>`

> Passos da história, quebrados em **sub-tasks** atômicas. Cada sub-task carrega
> a etiqueta de **onde** ela atua: `app`, `camada` (front/back) e `repo` (o
> repositório de código, do [`apps.yml`](../../../apps.yml)).
>
> **Regras (do [`AGENTS.md`](../../../AGENTS.md)):**
> - A IA atua em **uma sub-task por vez**.
> - **Status/atribuição é do Jira** — não marque responsável aqui.
> - Ao concluir, marque `- [x]`, faça **`pull` e `push` desta spec**.
> - No **repo de código**, **não** commite nem faça push.
>
> Formato: `- [ ] <ID> <descrição> · app: <app> · camada: <front|back> · repo: <repo-alvo>`

## Sub-tasks

- [ ] `<PROJ-105>` `<descrição da sub-task de back>` · app: `<app-api>` · camada: back · repo: `<repo do apps.yml>`
- [ ] `<PROJ-106>` `<descrição da sub-task de front>` · app: `<app-web>` · camada: front · repo: `<repo do apps.yml>`

> Uma história pode ter só uma sub-task, ou várias feitas uma por vez. Front e
> back podem coexistir na mesma história, cada sub-task no seu repo-alvo.

## Fechamento

- [ ] `<verificação final da história>`
- [ ] Atualizar o [`HANDOFF.md`](HANDOFF.md) desta pasta com o estado da sessão.
