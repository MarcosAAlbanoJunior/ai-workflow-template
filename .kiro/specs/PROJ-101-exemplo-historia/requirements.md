# Requisitos — `<PROJ-101 · título da história>`

> **O QUÊ e POR QUÊ** deste work item — a fatia que será implementada **neste
> repositório**. Se o épico também toca outra aplicação, aquela fatia tem a
> própria spec no repositório dela.
>
> Molde: substitua os `<...>` e apague as instruções em citação.

**Rastreador:** `<PROJ-101>` · **Épico:** `<PROJ-100 — título>`
**Documentação de origem:** `<link do PRD/EDD/ERD>`

> Linke, não copie. A íntegra fica na documentação; aqui vai o destilado.

## Contexto

> O problema que este item resolve, para quem, e o valor que entrega. Sem
> detalhe de implementação — isso é o [design.md](design.md).

`<contexto>`

## História

**Como** `<papel>`, **quero** `<objetivo>`, **para** `<benefício>`.

## Critérios de aceite

> Em notação **EARS** (tabela no [`AGENTS.md`](../../../AGENTS.md)), para que
> cada critério vire teste sem ambiguidade. São eles que vão para a descrição
> do PR.

1. `<QUANDO <gatilho>, o sistema DEVE <resposta>.>`
2. `<O sistema DEVE <resposta>.>`
3. `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.`

## Contrato com outras aplicações

> Preencha **só** se este item consome ou produz um contrato (endpoint, evento,
> payload). Remova a seção se não houver.

- **Produtor:** `<qual aplicação define o contrato>`
- **Onde vive:** `<caminho do OpenAPI/schema no repo do produtor>`
- **Status:** `<já existe | será criado em <ID> — este item depende dele>`

## Requisitos não-funcionais

> Performance, segurança, escala, acessibilidade, observabilidade. Remova se
> não houver.

- `<ex.: tempo de resposta, limites, privacidade>`

## Fora de escopo

- `<o que este item não vai fazer>`
