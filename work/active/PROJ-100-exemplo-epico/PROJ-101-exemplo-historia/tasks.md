# Tasks — `<PROJ-101 · título do item>`

> Sub-tasks atômicas, **agrupadas por aplicação**. O agrupamento não é
> cosmético: duas pessoas (back e front) editam seções diferentes do arquivo,
> e o Git faz merge limpo. Na mesma linha, não.
>
> Formato: `- [ ] <ID-do-Jira> <descrição> · app: <app-id> · camada: <front|back>`
> O **ID do Jira é obrigatório** — é ele que faz `start-story.js <ID>` funcionar
> direto na sub-task. Regras completas no [`AGENTS.md`](../../../../AGENTS.md).

## Backend — `<example-app>`

- [ ] `<PROJ-105>` `<descrição da sub-task>` · app: `<example-app>` · camada: back

## Frontend — `<outro-app>`

- [ ] `<PROJ-106>` `<descrição da sub-task>` · app: `<outro-app>` · camada: front

## Fechamento

- [ ] `<verificação final do item>`
- [ ] Atualizar o [`handoff.md`](handoff.md).
