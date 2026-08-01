# AGENTS.md

> **Fonte única de verdade para agentes de IA que trabalham neste workspace.**
> Lido nativamente por Kiro e GitHub Copilot. O que é específico de uma
> ferramenta vive em um **adapter fino** que só **referencia** este arquivo.
>
> Este arquivo é carregado em **toda** sessão — por isso ele contém apenas o
> que vale para toda sessão. O que só é usado ao **criar specs** (destilar
> Confluence/Jira, notação EARS, níveis de demanda) vive em
> [`work/README.md`](work/README.md); o **porquê** do modelo vive em
> [`governance/standards/modelo-operacional.md`](governance/standards/modelo-operacional.md).
>
> Este é um **template**: substitua os blocos `> Descreva aqui...` e os
> placeholders `<...>` pela realidade do seu workspace.

---

## Modo workspace — dois repositórios

Este repositório é um **workspace de IA**: contém **apenas specs e
conhecimento**, não o código das aplicações. O código vive em **repositórios
separados** (um por app), registrados em [`applications/`](applications/).

O trabalho envolve **dois repositórios ao mesmo tempo**:

1. **Este repo (workspace)** — a IA **lê** specs e conhecimento, **atualiza**
   o progresso e **commita/pusha aqui**.
2. **O repo do app (código)** — a IA **escreve o código**, mas **NUNCA**
   commita nem faz push; as mudanças ficam no working tree para o dev humano
   revisar e commitar.

**Regras invioláveis para todo agente:**

1. **Um item por vez.** Atue em **um** work item **ou** **uma** sub-task por
   sessão. Nunca mais de um.
2. **Comece com `node automation/start-story.js <ID>` e termine com
   `node automation/finish-story.js <ID>`.** Eles cuidam de `pull`/`push`,
   resolvem o contexto e validam o fechamento — use-os em vez de rodar `git`
   manualmente aqui.
3. **No repo de código: nada de `commit`/`push`.** Deixe as alterações sem
   commitar para o humano.
4. **Jira e Confluence são acessados via MCP** (ver
   [`workspace.yaml: integrations:`](workspace.yaml)). Jira é a verdade do
   fluxo — **não atue em item atribuído a outra pessoa** e nunca copie
   status/responsável para os `.md`.
5. **Repositório de código não tem esse tipo de acesso.** Não há MCP nem
   acesso remoto a Git — cada repo precisa estar **clonado e aberto
   localmente**. O caminho está em
   [`applications/<id>/application.yaml: repository.local_path`](applications/).

> **Setup obrigatório para tocar em código:** abra um **workspace multi-root**
> com este repo + o repo do app lado a lado — sem isso a IA não tem como
> acessar o código, mesmo sabendo o `repository.url`.

---

## Permissões da IA

Três limites resumem tudo:

1. **A IA nunca publica.** Sem `push` no repo de código, sem transição de
   status no Jira, sem escrita no Confluence. Publicar é ato humano.
2. **Escrita autônoma só no work item ativo** e no código das aplicações que
   esse item declara. Qualquer outra escrita exige **pedido explícito do dev
   na sessão atual**.
3. **Confluence é somente leitura. Sempre.**

| Recurso | Ler | Escrever | Restrições |
| ------- | --- | -------- | ---------- |
| **Confluence** (MCP) | ✅ sob demanda | ❌ **nunca** | Só páginas alcançadas por link em `references:` ou por ID informado. |
| **Jira** (MCP) | ✅ | ⚠️ só comentário, sob pedido | ❌ nunca transicione status, reatribua ou crie itens. ❌ nunca atue em item de outra pessoa. |
| **`work/active/<item ativo>/`** | ✅ | ✅ | Um item por sessão. Nunca edite a pasta de outro item. |
| **`work/` (resto), `work/archive/`** | ⚠️ só se referenciado | ❌ | Não escaneie em busca de contexto extra. |
| **`applications/`, `knowledge/`, `playbooks/`, `templates/`** | ✅ (só o declarado) | ⚠️ sob pedido explícito | Conhecimento durável: nada específico de uma história. ❌ nunca carregue `knowledge/` inteira. |
| **`governance/`** | ✅ | ⚠️ só **propor** ADR novo | ❌ **nunca** edite um ADR aceito — supersede com outro. |
| **`AGENTS.md`, `workspace.yaml`** | ✅ **sempre** | ⚠️ só sob pedido explícito | É a constituição: mudar é decisão do time, nunca efeito colateral de uma história. |
| **`.kiro/specs/`, `.context/`** | ✅ | ❌ **nunca à mão** | Views geradas e descartáveis. Edite a fonte e rode o script. |
| **Código do app** | ✅ | ✅ | Só dentro do `local_path` das apps declaradas no item ativo. |
| **Git — workspace** | ✅ | ✅ via `start-story`/`finish-story` | ❌ nunca `force-push`, `rebase`, `reset --hard`. |
| **Git — repo do app** | ✅ `status`/`diff`/`log` | ❌ **nunca** | ❌ sem `commit`, `push`, `branch`, `checkout`, `stash`, `merge`. |
| **Fora dos dois repos · segredos** | ❌ | ❌ | Nunca vasculhe o disco. Nunca leia `.env`/credenciais nem copie valores para lugar nenhum. |

---

## Camadas do workspace

| Camada | Pasta | Conteúdo |
| ------ | ----- | -------- |
| Permanente | [`applications/`](applications/) | Metadados e docs por aplicação — inclui o **mapa físico do código** (`code_map`, `commands`). |
| Permanente | [`knowledge/`](knowledge/) | Conhecimento reutilizável (linguagens, frameworks, plataformas, práticas, arquitetura). |
| Permanente | [`playbooks/`](playbooks/) | Fluxos de execução por tipo de trabalho. |
| Permanente | [`templates/`](templates/) | Moldes de documentos avulsos (ADR, contrato de API). |
| Permanente | [`governance/`](governance/) | ADRs e padrões que cruzam aplicações. |
| Temporário | [`work/active/`](work/active/) | Work items **em andamento** — o canônico das specs. |
| Temporário | [`work/archive/`](work/archive/) | Épicos concluídos, fora do caminho quente. |
| Adapter | `.kiro/`, `.github/` | Pastas finas por ferramenta — apontam para o conteúdo acima, nunca o hospedam. |

**Regra de ouro:** conteúdo canônico e agnóstico de ferramenta nunca vive
dentro de uma pasta de ferramenta. Veja o porquê em
[`ADR-0001`](governance/decisions/ADR-0001-arquitetura-do-workspace.md).

---

## Projeto

> Descreva aqui o essencial para alguém (humano ou agente) entender o
> workspace em um minuto: que time ele serve, quantas aplicações cobre, onde
> está o rastreador. Seja concreto.

- **Nome:** `<nome-do-workspace>`
- **O que organiza:** `<uma ou duas frases>`
- **Rastreador de trabalho:** `<ex.: Jira, projeto XPTO>`
- **Aplicações cobertas:** ver [`applications/`](applications/)

---

## Specs — o contrato que a IA implementa

Um **work item** é uma pasta com `story.yaml`. Ele pode ser filho de um épico
ou avulso (bug, spike, dívida técnica sem épico):

```
work/active/<EPIC>-<slug>/                        ← épico (contexto compartilhado)
├── epic.yaml · requirements.md · design.md
└── <ITEM>-<slug>/
    ├── story.yaml · requirements.md · design.md  ← o item + critérios EARS
    ├── tasks.md                                  ← as sub-tasks
    └── handoff.md                                ← bastão de revezamento

work/active/<ITEM>-<slug>/                        ← item avulso (sem épico)
└── story.yaml · requirements.md · tasks.md · handoff.md
```

**Regras para todo agente:**

1. **Leia a spec antes de escrever código** — na ordem que o
   `resolved-context.yaml` indica em `read_first:`.
2. **Implemente contra as sub-tasks**, uma por vez, na ordem do `tasks.md`.
   Cada linha carrega o ID do Jira e a etiqueta `app · camada` — atue só na
   app indicada. **Sem etiqueta, PARE e pergunte:** nunca infira a aplicação.
3. **Mantenha o `tasks.md` atualizado.** Ao concluir uma sub-task, marque
   (`- [x]`) e atualize o `handoff.md`. Trabalho novo vira sub-task nova.
4. **A spec é o contrato.** Se a realidade divergir, atualize a spec **na
   mesma sessão** — não deixe código e spec se distanciarem.
5. **`.kiro/specs/` é uma view gerada, não a fonte.** Edite em `work/active/`;
   a view se regenera sozinha (git hook + scripts).

**Tipos de work item** (`type:` no `story.yaml`), quando um item merece pasta,
e como criar uma spec a partir de Jira/Confluence: tudo em
[`work/README.md`](work/README.md). Você só precisa disso ao **criar** specs.

---

## Estratégia de carregamento de contexto

O contexto é resolvido **por grafo, a partir do ID — nunca por varredura**.

### Caminho rápido (o normal)

`node automation/start-story.js <ID>` resolve tudo e grava
**`.context/resolved-context.yaml`**: pasta do item, sub-task em foco, playbook,
`read_first`, aplicações com `local_path`/`code_map`/`commands`, tópicos de
conhecimento e os próximos passos do handoff.

**Leia esse arquivo primeiro.** Ele substitui 6 leituras por 1.

> ⚠️ Ele é um **cache descartável**, não uma fonte. Regra: **nunca leia um
> `resolved-context.yaml` que você não acabou de gerar.** Se ele não existe ou
> você não rodou `start-story` nesta sessão, rode.

### Caminho manual (se o script não estiver disponível)

```
1. SEMPRE       AGENTS.md + workspace.yaml
2. LOCALIZAR    a pasta do item em work/active/ (filha de épico ou avulsa)
                ⛔ não achou → PARE. Não adivinhe; peça ou crie a spec.
3. METADADOS    story.yaml + epic.yaml do pai (se houver)
4. APLICAÇÕES   para cada app em `applications:` →
                  application.yaml (code_map, commands, local_path)
                  + conventions.md, architecture.md
                  + integrations.md → só se a sub-task tocar contrato
5. CONHECIMENTO união de story.yaml + epic.yaml + application.relevant_knowledge
                precedência: item > épico > aplicação
6. PLAYBOOK     playbooks/<playbook>/PLAYBOOK.md
7. SPEC         design.md do épico → requirements.md → design.md → tasks.md
                → handoff.md do item
8. SUB-TASK     só a sub-task em foco + os arquivos que o `code_map` da app
                indica para ela
9. CONFLUENCE   só se houver link em `references:` E a spec for insuficiente
```

### O que **não** carregar

- `knowledge/` inteira — apenas os tópicos declarados.
- Outros work items de `work/active/`, e qualquer coisa de `work/archive/`.
- `applications/` de apps que o item não declara.
- Confluence sem link explícito; Jira além do item ativo e do épico pai.
- Estrutura do repositório de código por `ls`/`find`/`grep` quando o
  **`code_map`** da aplicação já responde onde as coisas estão.

---

## Handoff de sessão

Cada work item tem seu próprio `handoff.md`, dentro da própria pasta — assim o
bastão viaja com o trabalho e não conflita com o de outros itens.

1. **No início da sessão,** leia o `handoff.md` (o `resolved-context.yaml` já
   traz os próximos passos).
2. **Ao encerrar um bloco** (ou antes de estourar o contexto), atualize-o com
   **Feito**, **Decisões** (com o porquê), **Próximos passos** e **Arquivos
   tocados** — esta última economiza a redescoberta na próxima sessão.
3. Curto e atual. É um bastão de revezamento, não um changelog.

**Quando duas pessoas trabalham no mesmo item** (ex.: uma sub-task de back e
outra de front), mantenha `tasks.md` e `handoff.md` **agrupados por
aplicação**, uma seção cada. Edições em seções diferentes fazem merge limpo;
edições na mesma linha, não.

---

## Playbooks, Knowledge, Applications, Governance

- **[`playbooks/<nome>/PLAYBOOK.md`](playbooks/)** — o fluxo de execução do
  tipo de trabalho. O item aponta o seu em `story.yaml: playbook:`. **Siga-o.**
- **[`knowledge/`](knowledge/)** — conhecimento reutilizável entre apps.
  Carregue **só** os tópicos referenciados. Nunca a pasta inteira.
- **[`applications/<id>/`](applications/)** — metadados e docs de uma
  aplicação. Antes de codar, carregue a pasta dela.
- **[`governance/`](governance/)** — ADRs e padrões que cruzam aplicações. Uma
  decisão que muda um padrão do workspace vira um ADR, nunca um comentário
  perdido numa história.

---

## Convenções de código

> Descreva aqui as regras que valem para o código das aplicações: estilo,
> nomenclatura, política de testes, limites, tratamento de erros e o que
> **nunca** deve ser feito. Convenções específicas de uma aplicação vão em
> `applications/<id>/conventions.md` e apenas referenciam isto, sem repetir.

- **Estilo/formatação:** `<linter, formatter>`
- **Nomenclatura:** `<convenções de nomes>`
- **Testes:** `<o que precisa de teste e em que nível>`
- **Limites:** `<ex.: tamanho máximo de arquivo, uma responsabilidade por unidade>`
- **Commits:** `<ex.: Conventional Commits>`
- **Nunca:** `<coisas proibidas neste workspace>`

### Comandos do workspace

> **Setup (uma vez por clone):** `git config core.hooksPath hooks` — ativa a
> sincronização automática de `.kiro/specs/` após `pull`/`checkout`.

| Tarefa | Comando |
| ------ | ------- |
| **Iniciar (item ou sub-task)** | `node automation/start-story.js <ID>` |
| **Encerrar a sessão** | `node automation/finish-story.js <ID> [--app <app-id>]` |
| Criar épico | `node automation/new-epic.js <ID> <slug> "<título>"` |
| Criar work item | `node automation/new-story.js <epic-dir> <ID> <slug> "<título>"` |
| Arquivar épico concluído | `node automation/archive-epic.js <epic-dir>` |
| Gerar view do Kiro manualmente | `node automation/sync-kiro.js` (normalmente automático) |
| Validar links dos docs | `node automation/validate-docs.js` |

Os comandos de **build/teste/lint de cada aplicação** não ficam aqui — vivem
em `applications/<id>/application.yaml: commands:`, e o
`resolved-context.yaml` já os entrega resolvidos.

---

## Precedência

Se instruções conflitarem, resolva nesta ordem:

1. Instrução explícita do usuário na sessão atual.
2. Regra com glob em `.github/instructions/*.instructions.md` (para os
   arquivos que ela casa) — vence por ser **mais restrita**, não por poder
   contradizer.
3. Este `AGENTS.md`.
4. Ponteiros e steering de ferramenta: `.kiro/steering/`,
   `.github/copilot-instructions.md`.

Arquivos específicos de ferramenta devem **restringir ou referenciar** este
arquivo, nunca contradizê-lo.
