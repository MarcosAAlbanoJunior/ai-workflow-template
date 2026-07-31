# Épico — `<PROJ-XX · nome do épico>`

> Este é o spec do **ÉPICO**. Guarda o **contexto e a visão compartilhados**
> por todas as histórias; **não tem tasks implementáveis** (quem tem tasks é
> cada história, na subpasta dela).
>
> Metadados estruturados vivem em [`epic.yaml`](epic.yaml) — este arquivo é
> para contexto de negócio em prosa.
>
> Molde: substitua os `<...>` e apague as instruções em citação.

## Contexto

> O problema que o épico resolve, para quem, e o valor que entrega. É o pano de
> fundo comum a todas as histórias. Sem detalhe de implementação — isso é o
> [`design.md`](design.md).
>
> Se este épico nasceu de um PRD/ERD/EDD no Confluence (ou equivalente), linke
> os documentos em [`epic.yaml: references:`](epic.yaml) e **traga aqui só o
> essencial destilado** — não copie o documento inteiro. Se o PRD mudar
> depois, você não quer duas fontes divergindo.

**Épico (Jira):** `<PROJ-XX>` — `<título do épico>`

`<contexto do épico>`

## Aplicações envolvidas

> Quais aplicações este épico toca e em que papel. Os `id` batem com
> [`applications/<id>/`](../../../applications/) e devem estar listados em
> [`epic.yaml`](epic.yaml).

- `<example-app>` — `<papel do app neste épico>`

## Histórias

> Índice das histórias do épico — cada uma é uma **subpasta** deste épico. O
> **status** de cada uma fica no Jira, não aqui; a lista estruturada vive em
> [`epic.yaml`](epic.yaml).

- `<PROJ-101>` — `<título>` → [`PROJ-101-exemplo-historia/`](PROJ-101-exemplo-historia/)

## Fora de escopo

> O que este épico **não** vai fazer, para evitar escopo inflado.

- `<o que fica de fora>`
