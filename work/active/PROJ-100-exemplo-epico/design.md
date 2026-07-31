# Design do épico — `<PROJ-XX · nome do épico>`

> Design técnico **compartilhado** por todas as histórias do épico — as
> decisões que valem para o conjunto. Detalhe específico de uma história vai
> no `design.md` **dela** (na subpasta), não aqui.
>
> Molde: preencha conforme o projeto e apague as instruções em citação.

## Visão geral

> A abordagem técnica do épico e como ela se encaixa na arquitetura descrita em
> [`AGENTS.md`](../../../AGENTS.md) e nos docs relevantes de
> [`applications/`](../../../applications/) e [`knowledge/`](../../../knowledge/).
> Um diagrama simples costuma bastar. Se vier de um ERD/EDD no Confluence
> (linkado em [`epic.yaml: references:`](epic.yaml)), destile aqui só as
> decisões que este workspace precisa — o documento completo continua lá.

## Decisões compartilhadas

> Escolhas técnicas do épico e **o porquê** de cada uma, com alternativas
> descartadas. É o que evita rediscussão história a história. Uma decisão que
> merece registro formal e duradouro vira um ADR em
> [`governance/decisions/`](../../../governance/decisions/) — aqui fica o
> resumo e o link.

- **Decisão:** `<o que foi decidido>` — **Por quê:** `<razão / alternativa descartada>`

## Contratos entre camadas

> Se o épico cruza front e back (apps diferentes), descreva o **contrato** que
> as histórias vão respeitar. Prefira referenciar o contrato vivo em
> `applications/<app>/integrations.md` a colar uma cópia que envelhece.

- `<contrato / referência>`

## Impacto e riscos

> O que a mudança pode afetar (compatibilidade, performance, migração) e como
> mitigar. Remova se não houver.

- `<risco e mitigação>`
