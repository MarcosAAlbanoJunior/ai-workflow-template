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

## Modo workspace — dois repositórios

Este repositório é um **workspace de IA**: contém **apenas specs**, não o código
das aplicações. O código vive em **repositórios separados** (um por app),
listados em [`apps.yml`](apps.yml).

O trabalho envolve **dois repositórios ao mesmo tempo**:

1. **Este repo (specs)** — a IA **lê** as specs, **atualiza** o progresso e
   **commita/pusha aqui**.
2. **O repo do app (código)** — a IA **escreve o código**, mas **NUNCA** commita
   nem faz push; as mudanças ficam no working tree para o dev humano revisar e
   commitar.

**Regras invioláveis para todo agente:**

1. **Um item por vez.** Atue em **uma** história **ou** **uma** task **ou**
   **uma** sub-task por sessão. Nunca mais de um.
2. **`pull` antes, `push` depois — só aqui.** Faça `git pull` ao começar e antes
   de gravar. Ao concluir uma atualização de spec (ex.: sub-task marcada como
   feita), faça `git commit` + `git push` **neste** repo.
3. **No repo de código: nada de `commit`/`push`.** Deixe as alterações sem
   commitar para o humano.
4. **Jira é a verdade do fluxo.** Leia o Jira (via MCP) para saber atribuição e
   status; **não atue em item atribuído a outra pessoa**. Nunca copie
   status/responsável para os `.md`.
5. **Onde codar.** Descubra o repo/caminho de cada app em [`apps.yml`](apps.yml).

> **Setup sugerido:** abra um **workspace multi-root** com este repo de specs + o
> repo do app lado a lado (o Kiro suporta), para a IA ler as specs aqui e editar
> o código lá na mesma sessão.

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

A demanda chega como **épico → histórias/tasks → sub-tasks**. Cada **épico** e
cada **história** é uma **spec própria e flat** em `.kiro/specs/` (o Kiro só
reconhece pastas diretas), agrupadas pelo nome:

- **Épico:** `.kiro/specs/PROJ-XX-<epico>/` — `requirements.md` (contexto +
  índice das histórias) e `design.md` (design **compartilhado**). **Não tem tasks.**
- **História:** `.kiro/specs/PROJ-XX.PROJ-YY-<historia>/` (prefixo do épico, para
  agrupar) — `requirements.md` (história + critérios EARS), `design.md`
  (opcional, só desta história) e `tasks.md` (as sub-tasks).

**Regras para todo agente, em qualquer ferramenta:**

1. **Leia a spec antes de escrever código.** Comece pelo `design.md` do épico
   (contexto compartilhado), depois o `requirements.md` e o `tasks.md` da
   história em questão.
2. **Implemente contra as sub-tasks**, uma por vez, na ordem do `tasks.md`.
3. **Mantenha o `tasks.md` atualizado.** Ao concluir uma sub-task, marque-a
   (`- [x]`) e faça `pull`/`push` (veja "Modo workspace"). Trabalho novo vira
   sub-task nova.
4. **A spec é o contrato.** Se a realidade divergir, atualize a spec na mesma
   mudança — não deixe código e spec se distanciarem.

### Níveis de demanda — do épico à sub-task

A estrutura acompanha a hierarquia de um rastreador de issues (ex.: Jira:
**Épico → História / Task → Sub-task**). Cada nível é "configurado" em um lugar,
para que nada se duplique:

| Nível              | Escopo                              | Onde vive | O que definir aqui |
| ------------------ | ----------------------------------- | --------- | ------------------ |
| **Repositório**    | Global — vale para **todos** os épicos | `AGENTS.md`, `.ai/skills/`, `.ai/prompts/`, `.kiro/steering/`, `.github/instructions/` | Arquitetura, convenções e skills que valem para o projeto inteiro |
| **Épico**          | Contexto geral da demanda           | spec própria: `.kiro/specs/PROJ-XX-<epico>/` | Contexto + índice das histórias (`requirements.md`) e design compartilhado (`design.md`) |
| **História**       | O que você vai implementar          | spec própria: `.kiro/specs/PROJ-XX.PROJ-YY-<historia>/` | Critérios de aceite (EARS) + as sub-tasks (`tasks.md`) |
| **Task / Sub-task**| Passos concretos, com onde atuar    | itens no `tasks.md` da história | Passo técnico + etiqueta `app · camada · repo-alvo` |

**Por tipo de demanda:**

- **História** (voltada ao usuário) → sua própria spec, prefixada com o id do
  épico, com critérios EARS + sub-tasks.
- **Task técnica direta do épico** (sem história) → também vira uma spec irmã
  prefixada (ex.: `PROJ-XX.PROJ-ZZ-<task>/`), com `tasks.md` e sem história de
  usuário.
- **Sub-task** → item no `tasks.md`, etiquetado com `app · camada (front/back) ·
  repo-alvo`. Front e back podem coexistir na mesma história, cada sub-task no
  seu repo.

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

> Os specs de exemplo mostram o padrão: o épico em
> [.kiro/specs/PROJ-100-exemplo-epico/](.kiro/specs/PROJ-100-exemplo-epico/) e uma
> história em
> [.kiro/specs/PROJ-100.PROJ-101-exemplo-historia/](.kiro/specs/PROJ-100.PROJ-101-exemplo-historia/).
> Cada arquivo descreve o que deve conter. Use-os como molde.

---

## Handoff de sessão — continuidade entre ferramentas e sessões

O trabalho pode passar entre ferramentas (ou sessões) sem perder contexto — por
exemplo quando o limite de uso de uma acaba no meio da história.

Como o workspace é **compartilhado por vários devs em paralelo**, o handoff é
**por história**: cada spec de história tem seu próprio `HANDOFF.md`, dentro da
pasta dela. Assim o bastão viaja junto com o trabalho e não conflita com o de
outras histórias que outras pessoas estejam tocando.

**Regras para todo agente:**

1. **No início da sessão,** leia o `HANDOFF.md` da história em que vai atuar.
2. **Ao encerrar um bloco relevante** (ou antes de um limite), atualize esse
   `HANDOFF.md` com três seções: **Feito**, **Decisões** (com o porquê) e
   **Próximos passos**. Faça `pull` antes e `push` depois.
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
