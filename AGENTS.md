# AGENTS.md

> **Fonte única de verdade para agentes de IA que trabalham neste repositório.**
> Este arquivo é lido nativamente pela maioria das ferramentas de código
> orientadas a specs/agentes. Tudo que é específico de uma ferramenta vive em
> outro lugar e **referencia** este arquivo — nunca duplique regras.
>
> Este é um **template**. Cada seção abaixo descreve *o que* você deve preencher.
> Substitua os blocos `> Descreva aqui...` e os placeholders `<...>` pela
> realidade do seu projeto e apague as instruções que não precisar.

---

## Projeto

> Descreva aqui o essencial para alguém (humano ou agente) entender o projeto em
> um minuto: o que o produto faz, qual a linguagem/stack, como se builda e roda.
> Seja concreto — este é o contexto que todo agente lê primeiro.

- **Nome:** `<nome-do-projeto>`
- **O que faz:** `<uma ou duas frases>`
- **Stack:** `<linguagem, framework, banco, etc.>`
- **Como rodar:** `<comandos principais>`

---

## Arquitetura

> Descreva aqui como o código é organizado e por quê: as camadas ou módulos, a
> regra de dependência entre eles, e onde cada tipo de coisa mora. O objetivo é
> que um agente saiba onde criar um arquivo novo sem adivinhar. Um diagrama
> simples de pastas costuma bastar.

```
<esboço da estrutura de pastas/módulos do projeto>
```

---

## Specs — como demandas são definidas e construídas

Toda demanda chega como um **épico**, e todo épico tem uma **spec** em
`.kiro/specs/<PROJ-XX-epico>/`, com três arquivos:

- `requirements.md` — **o quê e por quê** (histórias de usuário + critérios de
  aceite testáveis).
- `design.md` — **como** (decisões técnicas, estrutura, trade-offs).
- `tasks.md` — **passos** (plano ordenado e verificável).

**Regras para todo agente, em qualquer ferramenta:**

1. **Leia a spec antes de escrever código.** Comece por `requirements.md`,
   depois `design.md`, depois `tasks.md` do épico em questão.
2. **Implemente contra as tasks.** Siga `tasks.md` na ordem, salvo dependência.
3. **Mantenha `tasks.md` atualizado.** Ao concluir uma tarefa, marque-a
   (`- [x]`). Ao descobrir trabalho novo, adicione como tarefa.
4. **A spec é o contrato.** Se a realidade divergir da spec, atualize a spec na
   mesma mudança — não deixe código e spec se distanciarem.

### Níveis de demanda — do épico à sub-task

A estrutura acompanha a hierarquia de um rastreador de issues (ex.: Jira:
**Épico → História / Task → Sub-task**). Cada nível é "configurado" em um lugar,
para que nada se duplique:

| Nível              | Escopo                              | Onde vive | O que definir aqui |
| ------------------ | ----------------------------------- | --------- | ------------------ |
| **Repositório**    | Global — vale para **todos** os épicos | `AGENTS.md`, `.ai/skills/`, `.ai/prompts/`, `.kiro/steering/`, `.kiro/hooks/`, `.kiro/powers/`, `.github/instructions/` | Arquitetura, convenções e skills que valem para o projeto inteiro |
| **Épico**          | Contexto geral da demanda           | uma spec: `.kiro/specs/<PROJ-XX-epico>/` | Objetivo do épico + desenho técnico compartilhado (`design.md`) e visão geral (`requirements.md`) |
| **História**       | O que você vai implementar          | uma seção em `requirements.md` + o grupo de mesmo ID em `tasks.md` | Critérios de aceite (EARS) do comportamento esperado |
| **Task / Sub-task**| Passos concretos                    | itens (e itens aninhados) em `tasks.md` | Passos técnicos verificáveis |

**Por tipo de demanda:**

- **História** (voltada ao usuário) → seção de requisito em `requirements.md`
  (critérios em EARS) + grupo de tarefas em `tasks.md`, com o mesmo ID.
- **Task técnica direta do épico** (sem história) → **não** entra em
  `requirements.md`; vai direto como tarefa em `tasks.md`.
- **Sub-task** → checklist aninhado sob a task correspondente em `tasks.md`.

### Notação EARS — critérios de aceite

Os critérios de aceite das histórias usam **EARS** (Easy Approach to
Requirements Syntax), que os torna testáveis e sem ambiguidade:

| Padrão            | Forma                                                        |
| ----------------- | ------------------------------------------------------------ |
| Ubíquo            | `O sistema DEVE <resposta>.`                                 |
| Dirigido a evento | `QUANDO <gatilho>, o sistema DEVE <resposta>.`               |
| Dirigido a estado | `ENQUANTO <estado>, o sistema DEVE <resposta>.`              |
| Indesejado        | `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.` |
| Opcional          | `ONDE <feature presente>, o sistema DEVE <resposta>.`        |

**Rastreador × spec (uma fonte de verdade cada):** o rastreador guarda o
**fluxo** (status, responsável, sprint); a spec guarda o **conteúdo**
(requisitos, design, passos). Cite o ID (ex.: `PROJ-101`) na spec para
rastreabilidade e **nunca copie status/responsável para dentro dos `.md`**.

> Cada arquivo da spec de exemplo em [.kiro/specs/exemplo-epico/](.kiro/specs/exemplo-epico/)
> descreve o que deve conter e já mostra essa hierarquia. Use-os como molde.

---

## Handoff de sessão — continuidade entre ferramentas e sessões

Este projeto foi desenhado para que o trabalho possa passar entre diferentes
ferramentas de IA (ou entre sessões da mesma ferramenta) sem perder contexto —
por exemplo quando o orçamento de tokens/uso de uma acaba no meio da tarefa.

O estado compartilhado da sessão vive em **[.ai/HANDOFF.md](.ai/HANDOFF.md)**.

**Regras para todo agente:**

1. **No início da sessão,** leia `.ai/HANDOFF.md` para saber o estado atual: o
   que acabou de ser feito, quais decisões foram tomadas e o que vem a seguir.
2. **Ao concluir um bloco de trabalho relevante** (ou antes de atingir um
   limite), atualize `.ai/HANDOFF.md` com três coisas:
   - **Feito** — o que você concluiu nesta sessão.
   - **Decisões** — escolhas feitas e *por quê* (para o próximo agente não
     rediscutir).
   - **Próximos passos** — as próximas ações concretas, prontas para retomar.
3. Curto e atual. É um bastão de revezamento, não um changelog.

---

## Skills — capacidades reutilizáveis e portáveis

Procedimentos repetíveis do projeto (um passo a passo que se repete) vivem como
**skills** em `.ai/skills/<nome-da-skill>/SKILL.md`.

Segue a convenção aberta Agent Skills: uma pasta por skill, cada uma com um
`SKILL.md`. **Antes de executar uma tarefa repetível, verifique se existe uma
skill em `.ai/skills/` que a cubra e siga o passo a passo dela** — é este
arquivo que torna as skills descobríveis para ferramentas que não implementam
a convenção (ex.: Copilot e Kiro). Veja o molde em
[.ai/skills/exemplo-skill/SKILL.md](.ai/skills/exemplo-skill/SKILL.md).

---

## Prompts reutilizáveis

Prompts recorrentes e específicos do projeto (checklists, receitas) vivem em
[.ai/prompts/](.ai/prompts/) para reúso literal entre ferramentas.

---

## Convenções de código

> Descreva aqui as regras que valem para o código deste projeto: estilo,
> nomenclatura, política de testes, limites (tamanho de arquivo, complexidade),
> tratamento de erros e o que **nunca** deve ser feito. Quanto mais objetivo,
> mais fácil para um agente seguir e para uma revisão cobrar.

- **Estilo/formatação:** `<linter, formatter>`
- **Nomenclatura:** `<convenções de nomes>`
- **Testes:** `<o que precisa de teste e em que nível>`
- **Limites:** `<ex.: tamanho máximo de arquivo, uma responsabilidade por unidade>`
- **Commits:** `<ex.: Conventional Commits>`
- **Nunca:** `<coisas proibidas neste repositório>`

### Comandos

> Liste os comandos que um agente vai usar com frequência.

| Tarefa   | Comando          |
| -------- | ---------------- |
| Instalar | `<comando>`      |
| Rodar    | `<comando>`      |
| Testar   | `<comando>`      |
| Lint     | `<comando>`      |
| Build    | `<comando>`      |

---

## Precedência

Se instruções conflitarem, resolva nesta ordem:

1. Instrução explícita do usuário na sessão atual.
2. Regra com glob em `.github/instructions/*.instructions.md` (para os arquivos
   que ela casa) — vence por ser **mais restrita**, não por poder contradizer.
3. Este `AGENTS.md`.
4. Ponteiros e steering de ferramenta: `.kiro/steering/` e
   `.github/copilot-instructions.md`.

Arquivos específicos de ferramenta devem **restringir ou referenciar** este
arquivo, nunca contradizê-lo.
