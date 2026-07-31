# História — `<PROJ-YY · título da história>`

> Spec de uma **HISTÓRIA** — a unidade que um agente pega para implementar (uma
> por vez). É uma subpasta do épico [`../`](../). Metadados estruturados vivem
> em [`story.yaml`](story.yaml); este arquivo é para os critérios de negócio.
>
> Molde: substitua os `<...>` e apague as instruções em citação.

## Cabeçalho

> Amarra a história ao épico, ao Jira e às aplicações que ela toca — mas os
> dados estruturados (para automação) vivem em [`story.yaml`](story.yaml); não
> duplique aqui, só resuma para leitura humana.

- **Épico:** `<PROJ-XX>` — `<título do épico>`
- **História (Jira):** `<PROJ-YY>` — `<título>`

## História

Como `<papel>`, quero `<objetivo>`, para `<benefício>`.

## Critérios de aceite (EARS)

> Testáveis e sem ambiguidade. A tabela de padrões EARS está no
> [`AGENTS.md`](../../../../AGENTS.md).

1. `QUANDO <gatilho>, o sistema DEVE <resposta>.`
2. `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.`

## Fora de escopo

- `<o que esta história não faz>`
