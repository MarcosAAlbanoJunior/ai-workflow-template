# Design — `<PROJ-XX · nome do épico>`

> **COMO.** Solução técnica do **ÉPICO inteiro** — o contexto técnico
> compartilhado por todas as histórias do [requirements.md](requirements.md).
> Enquanto o `requirements.md` fala de negócio, aqui você fala de estrutura,
> componentes e decisões.
>
> Nível de demanda: este arquivo = **Épico**. O desenho aqui vale para todas as
> histórias; detalhes só de uma história vão em "Notas por história", no fim.
>
> Molde: preencha conforme o seu projeto e apague as instruções em citação.

## Visão geral

> A ideia central da solução do épico e como ela se encaixa na arquitetura do
> `AGENTS.md`. Um diagrama simples (fluxo ou componentes) costuma valer mais que
> vários parágrafos.

## Componentes

> As peças que o épico cria ou altera e a responsabilidade de cada uma. Descreva
> o papel, não cole código.

| Componente     | Responsabilidade            |
| -------------- | --------------------------- |
| `<componente>` | `<o que faz, em uma frase>` |

## Fluxo

> O caminho principal (e os alternativos relevantes) do começo ao fim.

1. `<passo>`
2. `<passo>`

## Dados

> Se o épico cria ou altera dados, descreva o modelo: entidades, campos, relações
> e persistência. Remova se não se aplica.

## Decisões

> Escolhas técnicas do épico e **o porquê** de cada uma, com alternativas
> descartadas. É o que evita rediscutir depois.

- **Decisão:** `<o que foi decidido>` — **Por quê:** `<razão / alternativa descartada>`

## Impacto e riscos

> O que a mudança pode afetar (compatibilidade, performance, migração) e como
> mitigar. Remova se não houver.

- `<risco e mitigação>`

## Notas por história

> A maior parte do design é do épico. Se uma história específica exigir uma
> decisão ou detalhe só dela, registre aqui, referenciando o ID — assim o desenho
> comum não fica poluído.

- **`<PROJ-101>`:** `<detalhe de design específico desta história>`

## Como cada história é atendida

> O mapa entre histórias e solução, para não sobrar critério de aceite sem
> resposta técnica.

- **`<PROJ-101>`:** atendida por `<componente(s) / passo(s)>`.
- **`<PROJ-102>`:** atendida por `<componente(s) / passo(s)>`.
