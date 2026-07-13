# Requisitos — `<PROJ-XX · nome do épico>`

> **O QUÊ e POR QUÊ.** Este arquivo cobre um **ÉPICO** inteiro. No topo, o
> contexto geral do épico; abaixo, uma seção por **HISTÓRIA** (cada história é um
> requisito com critérios de aceite testáveis em EARS).
>
> Nível de demanda: este arquivo = **Épico** · cada `## História` = uma
> **História** do rastreador (Jira).
>
> Molde: substitua os `<...>`, use o mesmo ID do rastreador em cada história e
> apague as instruções em citação.

## Contexto do épico

> [nível: ÉPICO] Pano de fundo **compartilhado por todas as histórias** abaixo.
> Explique o problema que o épico resolve, para quem, e o valor que entrega.
> Defina os termos do domínio se ajudar. Nada de detalhe de implementação aqui —
> isso é o `design.md`.

**Épico (rastreador):** `<PROJ-XX>` — `<título do épico>`

`<contexto do épico>`

---

## História 1 — `<PROJ-101 · título curto>`

> [nível: HISTÓRIA] É isto que um agente pega para implementar: uma história +
> seus critérios de aceite. Escreva os critérios em notação **EARS** (tabela de
> padrões no [`AGENTS.md`](../../../AGENTS.md)) para que virem teste sem
> ambiguidade.

**História:** Como `<papel>`, quero `<objetivo>`, para `<benefício>`.

**Critérios de aceite:**

1. `<critério em EARS — ex.: QUANDO <gatilho>, o sistema DEVE <resposta>.>`
2. `<critério em EARS>`
3. `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.`

## História 2 — `<PROJ-102 · título curto>`

**História:** Como `<papel>`, quero `<objetivo>`, para `<benefício>`.

**Critérios de aceite:**

1. `<critério em EARS>`

> Repita quantas histórias o épico tiver. Cada história aqui tem um grupo de
> tarefas de mesmo ID em [tasks.md](tasks.md).
>
> **Demanda técnica direta do épico** (uma Task sem história, ex.: "migrar
> biblioteca") **não** ganha seção aqui — ela vai direto para `tasks.md`.

## Requisitos não-funcionais

> [nível: ÉPICO] Exigências que não são de comportamento mas importam para o
> épico: performance, segurança, escala, acessibilidade, observabilidade. Remova
> se não houver.

- `<ex.: tempo de resposta, limites, privacidade...>`

## Fora de escopo

> O que este épico **não** vai fazer, para evitar escopo inflado.

- `<o que fica de fora>`
