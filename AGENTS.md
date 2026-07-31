# AGENTS.md

> **Fonte única de verdade para agentes de IA que trabalham neste workspace.**
> Este arquivo é lido nativamente pela maioria dos agentes de código
> (Kiro, GitHub Copilot, Claude Code, Cursor). Tudo que é específico de uma
> ferramenta vive em um **adapter fino** que só **referencia** este arquivo —
> nunca duplique regras aqui em outro lugar.
>
> Este é um **template**. Cada seção descreve *o que* você deve preencher.
> Substitua os blocos `> Descreva aqui...` e os placeholders `<...>` pela
> realidade do seu workspace e apague as instruções que não precisar.

---

## Modo workspace — dois repositórios

Este repositório é um **workspace de IA**: contém **apenas specs e
conhecimento**, não o código das aplicações. O código vive em
**repositórios separados** (um por app), registrados em
[`applications/`](applications/).

O trabalho envolve **dois repositórios ao mesmo tempo**:

1. **Este repo (workspace)** — a IA **lê** specs e conhecimento, **atualiza**
   o progresso e **commita/pusha aqui**.
2. **O repo do app (código)** — a IA **escreve o código**, mas **NUNCA**
   commita nem faz push; as mudanças ficam no working tree para o dev humano
   revisar e commitar.

**Regras invioláveis para todo agente:**

1. **Um item por vez.** Atue em **uma** história **ou** **uma** task **ou**
   **uma** sub-task por sessão. Nunca mais de um.
2. **`pull` antes, `push` depois — só aqui.** `node automation/start-story.js`
   e `node automation/finish-story.js` já fazem isso — use-os em vez de rodar
   `git pull`/`git commit`/`git push` manualmente.
3. **No repo de código: nada de `commit`/`push`.** Deixe as alterações sem
   commitar para o humano.
4. **Jira e Confluence são acessados via MCP** (ver
   [`workspace.yaml: integrations:`](workspace.yaml)) — use-os para ler
   atribuição/status/sprint (Jira é a verdade do fluxo — **não atue em item
   atribuído a outra pessoa**, nunca copie status/responsável para os `.md`)
   e para buscar o conteúdo de PRD/ERD/EDD ao criar a spec de um épico (ver
   [`work/README.md`](work/README.md)).
5. **Repositório de código não tem esse tipo de acesso.** Não há MCP nem
   acesso remoto a Git para código — cada repo precisa estar **clonado e
   aberto localmente** para a IA ler/escrever nele. Descubra o repositório de
   cada app em [`applications/<id>/application.yaml`](applications/).

> **Setup obrigatório para tocar em código:** abra um **workspace multi-root**
> com este repo + o repo do app lado a lado — sem isso a IA não tem como
> acessar o código, mesmo sabendo o `repository.url`. Specs (aqui) e
> Jira/Confluence são as únicas fontes remotas que ela alcança sozinha.

---

## Camadas do workspace

O workspace separa **conhecimento permanente** (muda devagar, é reutilizado) de
**trabalho temporário** (um épico/história, com prazo de validade). O mapa
completo vive em [`workspace.yaml`](workspace.yaml); aqui, o resumo:

| Camada | Pasta | Conteúdo |
| ------ | ----- | -------- |
| Permanente | [`applications/`](applications/) | Metadados e docs por aplicação (arquitetura, convenções, integrações). |
| Permanente | [`knowledge/`](knowledge/) | Conhecimento reutilizável (linguagens, frameworks, plataformas, práticas, padrões arquiteturais). |
| Permanente | [`playbooks/`](playbooks/) | Fluxos de execução por tipo de trabalho (implementar feature, corrigir bug, refatorar). |
| Permanente | [`agents/`](agents/) | Personas de IA por responsabilidade (architect, backend, frontend, reviewer...). |
| Permanente | [`templates/`](templates/) | Moldes de documentos avulsos (ADR, contrato de API, bug report). |
| Permanente | [`governance/`](governance/) | ADRs e padrões que cruzam aplicações. |
| Temporário | [`work/active/`](work/active/) | Épicos e histórias **em andamento** — o canônico das specs. |
| Temporário | [`work/archive/`](work/archive/) | Épicos concluídos, fora do caminho quente. |
| Compartilhado | [`prompts/`](prompts/) | Prompts reutilizáveis entre ferramentas. |
| Adapter | `.kiro/`, `.github/`, `.cursor/` | Pastas finas por ferramenta — apontam para o conteúdo acima, nunca o hospedam. |

**Regra de ouro:** conteúdo canônico e agnóstico de ferramenta nunca vive
dentro de uma pasta de ferramenta (`.kiro/`, `.github/`, `.cursor/`). Veja o
porquê em [`governance/decisions/ADR-0001-arquitetura-do-workspace.md`](governance/decisions/ADR-0001-arquitetura-do-workspace.md).

---

## Projeto

> Descreva aqui o essencial para alguém (humano ou agente) entender o
> workspace em um minuto: que organização/time ele serve, quantas aplicações
> cobre, onde estão os rastreadores. Seja concreto.

- **Nome:** `<nome-do-workspace>`
- **O que organiza:** `<uma ou duas frases>`
- **Rastreador de trabalho:** `<ex.: Jira, projeto XPTO>`
- **Aplicações cobertas:** ver [`applications/`](applications/)

---

## Specs — como o trabalho é definido e construído

A demanda chega como **épico → histórias → sub-tasks**. O canônico vive em
[`work/active/`](work/active/), **aninhado de verdade** (uma história é uma
subpasta do seu épico):

```
work/active/<EPIC>-<slug>/
├── epic.yaml · requirements.md · design.md      ← contexto/design compartilhado (sem tasks)
└── <STORY>-<slug>/
    ├── story.yaml · requirements.md · design.md  ← a história + critérios EARS
    ├── tasks.md                                  ← as sub-tasks
    └── handoff.md                                ← bastão de revezamento desta história
```

**Regras para todo agente, em qualquer ferramenta:**

0. **Comece com `node automation/start-story.js <ID>` e termine com
   `node automation/finish-story.js <ID>`.** O primeiro localiza a história,
   atualiza o workspace (e o app, se configurado) e resume o que ler; o
   segundo confere pendências, valida a documentação e fecha a sessão. Entre
   os dois, siga as regras abaixo.
1. **Leia a spec antes de escrever código.** Comece pelo `design.md` do épico
   (contexto compartilhado), depois o `requirements.md` e o `tasks.md` da
   história em questão. Siga a estratégia de contexto abaixo para carregar só
   o necessário.
2. **Implemente contra as sub-tasks**, uma por vez, na ordem do `tasks.md`.
3. **Mantenha o `tasks.md` atualizado.** Ao concluir uma sub-task, marque-a
   (`- [x]`) e atualize o `handoff.md` — `finish-story.js` cuida do
   `pull`/`push`. Trabalho novo vira sub-task nova.
4. **A spec é o contrato.** Se a realidade divergir, atualize a spec na mesma
   mudança — não deixe código e spec se distanciarem.
5. **`.kiro/specs/` é uma view gerada, não a fonte.** Nunca a edite
   diretamente — edite em `work/active/`. A view se regenera sozinha (git
   hook + os scripts de criação/arquivamento); só rode
   `node automation/sync-kiro.js` manualmente se precisar forçar antes disso.

### Níveis de demanda — do épico à sub-task

A estrutura acompanha a hierarquia de um rastreador de issues (ex.: Jira:
**Épico → História / Task → Sub-task**). Cada nível é "configurado" em um
lugar, para que nada se duplique:

| Nível | Escopo | Onde vive | O que definir aqui |
| ----- | ------ | --------- | ------------------- |
| **Workspace** | Global — vale para todos os épicos | `AGENTS.md`, `workspace.yaml`, `applications/`, `knowledge/`, `playbooks/`, `agents/`, `governance/` | Arquitetura, convenções, conhecimento e fluxos reutilizáveis |
| **Épico** | Contexto geral da demanda | `work/active/<EPIC>-<slug>/` | Contexto + índice das histórias (`requirements.md`) e design compartilhado (`design.md`) |
| **História** | O que você vai implementar | `work/active/<EPIC>-<slug>/<STORY>-<slug>/` | Critérios de aceite (EARS) + as sub-tasks (`tasks.md`) |
| **Task / Sub-task** | Passos concretos, com onde atuar | itens no `tasks.md` da história | Passo técnico + etiqueta `app · camada` |

**Por tipo de demanda:**

- **História** (voltada ao usuário) → sua própria subpasta no épico, com
  critérios EARS + sub-tasks.
- **Task técnica direta do épico** (sem história) → também vira uma subpasta
  irmã (ex.: `<EPIC>-<slug>/<TASK>-<slug>/`), com `tasks.md` e sem história de
  usuário.
- **Sub-task** → item no `tasks.md`, etiquetado com `app · camada
  (front/back)`. Front e back podem coexistir na mesma história, cada
  sub-task na sua aplicação (ver [`applications/`](applications/)).

### Notação EARS — critérios de aceite

Os critérios de aceite das histórias usam **EARS** (Easy Approach to
Requirements Syntax), que os torna testáveis e sem ambiguidade:

| Padrão | Forma |
| ------ | ----- |
| Ubíquo | `O sistema DEVE <resposta>.` |
| Dirigido a evento | `QUANDO <gatilho>, o sistema DEVE <resposta>.` |
| Dirigido a estado | `ENQUANTO <estado>, o sistema DEVE <resposta>.` |
| Indesejado | `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.` |
| Opcional | `ONDE <feature presente>, o sistema DEVE <resposta>.` |

**Rastreador × spec (uma fonte de verdade cada):** o rastreador guarda o
**fluxo** (status, responsável, sprint); a spec guarda o **conteúdo**
(requisitos, design, passos). Cite o ID (ex.: `PROJ-101`) na spec para
rastreabilidade e **nunca copie status/responsável para dentro dos `.md`**.
Se o épico nasceu de documentação em Confluence (PRD/ERD/EDD), o mesmo
princípio vale: linke em `epic.yaml: references:`, **destile, não copie** —
veja o passo a passo em [`work/README.md`](work/README.md), seção "Da
documentação e do Jira até a spec aqui".

> O molde vivo do padrão épico/história está em
> [`work/active/PROJ-100-exemplo-epico/`](work/active/PROJ-100-exemplo-epico/).
> Cada arquivo descreve o que deve conter. Use `automation/new-epic.js` e
> `automation/new-story.js` para gerar um novo a partir dele.

---

## Estratégia de carregamento de contexto

Para manter o consumo de tokens baixo mesmo com dezenas de aplicações e
centenas de histórias, carregue **em camadas**, de dentro para fora — nunca
o workspace inteiro:

| Camada | Quando carregar | O quê |
| ------ | ---------------- | ----- |
| **Sempre** | toda sessão | `AGENTS.md`, `workspace.yaml` |
| **Por aplicação** | app referenciada na história ativa | `applications/<id>/` (o(s) app(s) do `story.yaml`) |
| **Por conhecimento** | tópicos declarados | só os itens em `knowledge:` do `story.yaml`/`epic.yaml` — **nunca** `knowledge/` inteira |
| **Por playbook** | tipo de trabalho | `playbooks/<playbook>/PLAYBOOK.md` indicado no `story.yaml` |
| **Por épico** | épico ativo | `design.md` e `requirements.md` do épico |
| **Por história** | história ativa | `story.yaml`, `requirements.md`, `design.md` da história |
| **Por task** | sub-task em foco | a sub-task no `tasks.md` + `handoff.md` |

O `story.yaml` é o **elo**: ele declara explicitamente as aplicações e os
tópicos de conhecimento daquela história, para o agente resolver um grafo
pequeno de dependências em vez de escanear o workspace inteiro. Veja o campo
`knowledge:` e `applications:` no molde em
[`work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/story.yaml`](work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/story.yaml).

`automation/build-index.js` gera `.context/index.json` — um manifesto
descartável de tudo que existe (aplicações, tópicos, épicos/histórias), útil
para automação ou para uma IA descobrir o que existe sem varrer o filesystem.

---

## Handoff de sessão — continuidade entre ferramentas e sessões

O trabalho pode passar entre ferramentas (ou sessões) sem perder contexto —
por exemplo quando o limite de uso de uma acaba no meio da história.

Como o workspace é **compartilhado por vários devs em paralelo**, o handoff é
**por história**: cada história tem seu próprio `handoff.md`, dentro da
própria subpasta. Assim o bastão viaja junto com o trabalho e não conflita
com o de outras histórias que outras pessoas estejam tocando.

**Regras para todo agente:**

1. **No início da sessão,** leia o `handoff.md` da história em que vai atuar.
2. **Ao encerrar um bloco relevante** (ou antes de um limite), atualize esse
   `handoff.md` com três seções: **Feito**, **Decisões** (com o porquê) e
   **Próximos passos**. Faça `pull` antes e `push` depois.
3. Curto e atual. É um bastão de revezamento, não um changelog.

---

## Playbooks — fluxos de execução reutilizáveis

Fluxos por **tipo de trabalho** (implementar feature, corrigir bug,
refatorar) vivem em [`playbooks/<nome>/PLAYBOOK.md`](playbooks/). Uma
história aponta para o playbook relevante em `story.yaml: playbook:`.

**Antes de executar uma história, siga o playbook indicado** — é ele que
descreve os passos concretos, incluindo o modelo de dois repositórios e a
regra de uma sub-task por vez. Veja o índice em
[`playbooks/README.md`](playbooks/README.md).

---

## Agents — personas por responsabilidade

Personas reutilizáveis (architect, backend engineer, frontend engineer,
reviewer...) vivem em [`agents/<persona>/AGENT.md`](agents/). Use a persona
adequada ao tipo de passo do playbook em execução — ver
[`agents/README.md`](agents/README.md) para como colaboram entre si.

---

## Knowledge — conhecimento reutilizável

Conhecimento permanente e independente de aplicação (convenções de uma
linguagem, como o time usa um framework, práticas de DDD/segurança/testes)
vive em [`knowledge/`](knowledge/), organizado por
`languages/ frameworks/ platforms/ practices/ architecture/`. Carregue **só**
os tópicos referenciados pela história ou aplicação ativa — nunca a pasta
inteira. Veja [`knowledge/README.md`](knowledge/README.md).

---

## Applications — conhecimento por aplicação

Cada aplicação (um repositório de código) tem sua pasta em
[`applications/<id>/`](applications/) com metadados (`application.yaml`) e
docs (arquitetura, convenções, integrações, deployment). Antes de codar em um
app, carregue a pasta dele — veja [`applications/README.md`](applications/README.md).

---

## Governance — decisões e padrões

Decisões arquiteturais formais (ADRs) e padrões que cruzam aplicações vivem
em [`governance/`](governance/). Uma decisão que muda um padrão do workspace
vira um ADR, nunca só um comentário perdido numa história — veja
[`governance/README.md`](governance/README.md).

---

## Prompts reutilizáveis

Prompts recorrentes e específicos do workspace (checklists, receitas) vivem
em [`prompts/`](prompts/) para reúso literal entre ferramentas.

---

## Convenções de código

> Descreva aqui as regras que valem para o código das aplicações: estilo,
> nomenclatura, política de testes, limites (tamanho de arquivo,
> complexidade), tratamento de erros e o que **nunca** deve ser feito.
> Convenções específicas de uma aplicação vão em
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
| **Iniciar uma história** | `node automation/start-story.js <ID>` |
| **Finalizar uma história** | `node automation/finish-story.js <ID>` |
| Criar épico | `node automation/new-epic.js <ID> <slug> "<título>"` |
| Criar história | `node automation/new-story.js <epic-dir> <ID> <slug> "<título>"` |
| Arquivar épico concluído | `node automation/archive-epic.js <epic-dir>` |
| Gerar view do Kiro manualmente | `node automation/sync-kiro.js` (normalmente automático) |
| Validar links dos docs | `node automation/validate-docs.js` |
| Gerar índice de contexto | `node automation/build-index.js` |

---

## Precedência

Se instruções conflitarem, resolva nesta ordem:

1. Instrução explícita do usuário na sessão atual.
2. Regra com glob em `.github/instructions/*.instructions.md` ou
   `.cursor/rules/*.mdc` (para os arquivos que ela casa) — vence por ser
   **mais restrita**, não por poder contradizer.
3. Este `AGENTS.md`.
4. Ponteiros e steering de ferramenta: `.kiro/steering/`,
   `.github/copilot-instructions.md`, `.cursor/rules/workspace.mdc`.

Arquivos específicos de ferramenta devem **restringir ou referenciar** este
arquivo, nunca contradizê-lo.
