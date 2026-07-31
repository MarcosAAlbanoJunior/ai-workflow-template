# História — `<PROJ-YY · título da história>`

> Spec de uma **HISTÓRIA** — a unidade que um agente pega para implementar (uma
> por vez). Pertence a um épico (veja o cabeçalho). É um spec **flat**, com o
> prefixo do épico no nome da pasta para agrupar no painel do Kiro.
>
> Molde: substitua os `<...>` e apague as instruções em citação.

## Cabeçalho

> Amarra a história ao épico, ao Jira e aos apps/camadas que ela toca. Os `id`
> de app batem com o [`apps.yml`](../../../apps.yml). O **status/atribuição** é
> do Jira — não registre aqui.

- **Épico:** `<PROJ-XX>` — `<título do épico>`
- **História (Jira):** `<PROJ-YY>` — `<título>`
- **Apps / camadas:** `<app-api (back)>`, `<app-web (front)>`

## História

Como `<papel>`, quero `<objetivo>`, para `<benefício>`.

## Critérios de aceite (EARS)

> Testáveis e sem ambiguidade. A tabela de padrões EARS está no
> [`AGENTS.md`](../../../AGENTS.md).

1. `QUANDO <gatilho>, o sistema DEVE <resposta>.`
2. `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.`

## Fora de escopo

- `<o que esta história não faz>`
