# Tasks — `<PROJ-XX · nome do épico>`

> **PASSOS.** Quebra o [design](design.md) em tarefas pequenas e verificáveis,
> organizadas pela hierarquia do rastreador: **História → Task → Sub-task**.
>
> Nível de demanda: cada `##` = uma **História** (mesmo ID do
> [requirements.md](requirements.md)) · cada `- [ ]` com ID = uma **Task** · os
> itens aninhados = **Sub-tasks**.
>
> Molde: as tarefas abaixo são exemplos de *forma*, não de conteúdo.

## Como usar

- Marque `- [x]` ao concluir; deixe `- [ ]` no que falta.
- Uma Task = uma unidade pequena com resultado observável; Sub-tasks a detalham.
- Use o ID do rastreador (`PROJ-105`) na Task para rastreabilidade.
- Descobriu trabalho novo? Adicione como Task/Sub-task aqui.
- Ordene por dependência: o que precisa vir antes fica em cima.

## PROJ-101 — `<história 1>`

- [ ] PROJ-105 `<task>`
  - [ ] `<sub-task>`
  - [ ] `<sub-task>`
- [ ] PROJ-106 `<task>`
  - [ ] `<sub-task — inclua a de testes desta história>`

## PROJ-102 — `<história 2>`

- [ ] PROJ-110 `<task>`
  - [ ] `<sub-task>`

## Tasks técnicas do épico (sem história)

> Demandas técnicas ligadas direto ao épico (não a uma história): migração,
> refatoração, infra. Não aparecem em `requirements.md`.

- [ ] PROJ-120 `<task técnica>`
  - [ ] `<sub-task>`

## Fechamento

- [ ] `<rodar a suíte de testes / verificação final do épico>`
- [ ] Atualizar [.ai/HANDOFF.md](../../../.ai/HANDOFF.md) com o estado da sessão.
