# Épico — `<PROJ-XX · nome do épico>`

> Este é o spec do **ÉPICO**. Ele guarda o **contexto e a visão compartilhados**
> por todas as histórias; **não tem tasks implementáveis** (quem tem tasks é cada
> história, no spec dela).
>
> No Kiro, este é um spec **flat** em `.kiro/specs/`. As histórias deste épico
> ficam em specs **irmãos**, com o prefixo do épico no nome, para agruparem no
> painel: `PROJ-XX.PROJ-YY-<slug-da-historia>/`.
>
> Molde: substitua os `<...>` e apague as instruções em citação.

## Contexto

> O problema que o épico resolve, para quem, e o valor que entrega. É o pano de
> fundo comum a todas as histórias. Sem detalhe de implementação — isso é o
> [`design.md`](design.md).

**Épico (Jira):** `<PROJ-XX>` — `<título do épico>`

`<contexto do épico>`

## Apps envolvidos

> Quais aplicações este épico toca e em que camada. Os `id` batem com o
> [`apps.yml`](../../../apps.yml) na raiz.

- `<app-api>` (back) — `<papel do app neste épico>`
- `<app-web>` (front) — `<papel do app neste épico>`

## Histórias

> Índice das histórias do épico. Cada uma vive no próprio spec (pasta irmã com
> o prefixo do épico). O **status** de cada uma fica no Jira, não aqui.

- `<PROJ-101>` — `<título>` → `.kiro/specs/PROJ-XX.PROJ-101-<slug>/`
- `<PROJ-102>` — `<título>` → `.kiro/specs/PROJ-XX.PROJ-102-<slug>/`

## Fora de escopo

> O que este épico **não** vai fazer, para evitar escopo inflado.

- `<o que fica de fora>`
