# Modelo operacional do workspace

> **Como este workspace é usado no dia a dia** — por pessoas e por agentes de
> IA. A [arquitetura](../decisions/ADR-0001-arquitetura-do-workspace.md) diz
> *onde* cada coisa mora; este documento diz *quem escreve o quê, em que
> ordem, e com qual autoridade*.
>
> Divisão de responsabilidade entre os dois documentos normativos:
>
> | Documento | Contém |
> | --------- | ------ |
> | [`AGENTS.md`](../../AGENTS.md) | O que o **agente** precisa carregar sempre: matriz de permissões e algoritmo de carregamento de contexto. |
> | **Este arquivo** | Doutrina do time: fontes de verdade, fluxo da informação, fluxo do dev, fluxo externo da IA, tipos de work item. |
>
> Nenhuma regra aparece nos dois. Quando um precisa da outra, ele **linka**.

## Contexto de dimensionamento

Este modelo foi desenhado para **um time, ~5 desenvolvedores, ~5 aplicações**,
com crescimento esperado para algumas unidades — não dezenas. Toda decisão
aqui escolhe a alternativa mais simples que atende esse tamanho. Onde uma
solução mais elaborada foi descartada, o motivo está registrado.

---

## 1. Princípios operacionais

1. **Um dono por informação.** Cada tipo de informação tem exatamente um
   sistema responsável. Os demais **referenciam**, nunca copiam.
2. **Destile, não copie.** Ao trazer conteúdo de um sistema para outro,
   escreva o essencial e mantenha o link para a íntegra. Duas cópias divergem;
   uma referência não.
3. **O work item é a unidade de tudo.** Sessão de trabalho, contexto
   carregado, handoff, commit no workspace e PR — todos têm o mesmo escopo: um
   item de trabalho.
4. **A IA escreve o contrato e o código; o humano publica.** A IA produz spec e
   implementação. Publicar no repositório de código (branch, commit, push, PR)
   e mover o fluxo no Jira são atos humanos.
5. **YAGNI.** Não existe mecanismo neste workspace para um problema que este
   time provavelmente não terá. Quando ele surgir, cria-se então.

---

## 2. Fontes de verdade

### 2.1 Quem é dono de quê

| Informação | Fonte de verdade | Quem escreve | Como os outros a usam |
| ---------- | ---------------- | ------------ | --------------------- |
| **Intenção de negócio, regras funcionais completas, contexto técnico amplo** (PRD/ERD/EDD) | **Confluence** | Product / Tech Lead | Linkada em `epic.yaml: references:`; destilada nas specs |
| **Fluxo do trabalho**: status, responsável, sprint, prioridade, estimativa, hierarquia de itens | **Jira** | Time (humanos) | Consultado via MCP a cada sessão; **nunca** replicado em `.md` |
| **Contrato de execução**: o que será construído, critérios de aceite (EARS), design do item, quebra em sub-tasks | **Workspace — `work/active/`** | Dev + IA | É contra isto que a IA implementa |
| **Conhecimento durável**: arquitetura e convenções de cada app, práticas, padrões entre apps, ADRs | **Workspace — `applications/`, `knowledge/`, `governance/`** | Time | Carregado seletivamente por item |
| **Como se executa cada tipo de trabalho** | **Workspace — `playbooks/`** | Time | Referenciado em `story.yaml: playbook:` |
| **Regras para agentes de IA** | **Workspace — [`AGENTS.md`](../../AGENTS.md) + [`workspace.yaml`](../../workspace.yaml)** | Time | Carregado em toda sessão, por toda ferramenta |
| **Comportamento real do sistema** | **Repositório de código** (código + testes) | Dev (com a IA) | A verdade final: se spec e código divergem, um dos dois está errado — e isso precisa ser resolvido, não ignorado |
| **Estado da sessão em andamento** | **Workspace — `handoff.md` do item** | IA | Lido no início de toda sessão |
| **Histórico da mudança** | **Git** (dos dois repositórios) | Ambos | Não se reescreve narrativa de mudança em `.md` |

### 2.2 A regra anti-duplicação

Para cada fonte, existe uma coisa que ela **nunca** deve conter:

| Lugar | Nunca coloque aqui |
| ----- | ------------------ |
| `work/**/*.md` e `*.yaml` | Status, responsável, sprint, data de entrega — isso é do Jira |
| `work/**/requirements.md` | O PRD/ERD/EDD copiado — destile e linke em `references:` |
| `applications/<id>/` | Conteúdo específico de uma história — isso é temporário, mora em `work/` |
| `knowledge/` | Qualquer coisa específica de uma aplicação — isso é `applications/<id>/` |
| `.kiro/`, `.github/`, `.cursor/`, `.context/` | Conteúdo canônico — são views/adapters, todos regeneráveis |
| Confluence | Detalhe de implementação que só faz sentido no código |
| Jira | Especificação longa — a descrição do ticket aponta para a spec, não a substitui |

### 2.3 Por que a spec no workspace existe, se já há Confluence e Jira

É a pergunta certa a fazer, e a resposta define o modelo inteiro:

- O **Confluence** descreve a intenção em prosa: amplo demais, não testável, e
  escrito antes de decisões técnicas existirem.
- O **Jira** descreve o fluxo: a descrição do ticket é curta, muda ao longo da
  sprint e não é versionada junto do código.
- A **spec** é o único artefato **versionado, testável e estável** contra o
  qual uma IA consegue implementar de forma determinística — e é o único que
  atravessa ferramentas (Kiro hoje, Copilot amanhã) sem perda.

Resumo: **Confluence = intenção · Jira = fluxo · Workspace = contrato ·
Código = comportamento.**

---

## 3. Fluxo oficial da informação

O fluxo tem ida **e volta**. A volta é o que impede o workspace de virar um
cemitério de specs.

```
   ┌──────────────┐   intenção     ┌───────┐    fluxo    ┌─────────────────┐
   │  CONFLUENCE  │ ─────────────► │ JIRA  │ ──────────► │   WORKSPACE     │
   │  PRD/ERD/EDD │   (destilada)  │ épico │  (ID + hier)│  work/active/   │
   └──────────────┘                │ items │             │   (contrato)    │
          ▲                        └───────┘             └────────┬────────┘
          │                            ▲                          │ implementa
          │ (raro: correção            │ status/PR                │ contra
          │  de regra de negócio,      │ (humano)                 ▼
          │  feita por humano)         │                 ┌─────────────────┐
          │                            └──────────────── │  REPO DE CÓDIGO │
          │                                              │  branch → PR    │
          │                                              └────────┬────────┘
          │                                                       │
          │              ┌─────────────────────────┐              │ aprendizado
          └───────────── │  knowledge/ governance/ │ ◄────────────┘  durável
                         │  applications/          │  (promovido no archive)
                         └─────────────────────────┘
```

Cada transição, com seu portão de qualidade:

| # | Transição | Quem faz | Portão — só passa se... | Produz |
| - | --------- | -------- | ----------------------- | ------ |
| 1 | Confluence → Jira | Tech Lead / Product | A documentação está estável o bastante para virar escopo | Épico + itens filhos no Jira |
| 2 | Jira → Workspace | Dev (com IA, via MCP) | O épico tem itens e link para a doc de origem | `work/active/<EPIC>/` com specs destiladas |
| 3 | Workspace → Código | IA, sob condução do dev | O item tem critérios de aceite e sub-tasks etiquetadas com app | Alterações no working tree do repo do app |
| 4 | Código → Jira | **Dev (humano)** | Testes passam e o dev revisou o diff | Branch, commit, PR, transição do ticket |
| 5 | Código/Item → Conhecimento | Dev (com IA), no fechamento do épico | O aprendizado se repete em outros itens | Novo tópico em `knowledge/`, doc de app atualizado, ou ADR |
| 6 | Workspace → Confluence | **Humano, e raramente** | A implementação revelou que a regra de negócio documentada está errada | Correção na página de origem |

A transição **6 é deliberadamente rara e nunca automática**: o Confluence é
território de Product, e a IA não escreve lá (ver matriz de permissões).

A transição **5 tem um gatilho concreto**:
[`automation/archive-epic.js`](../../automation/archive-epic.js) pergunta, antes
de arquivar, o que deveria ser promovido para `knowledge/` ou `governance/`.
É o único ponto do ciclo onde o time olha para trás — use-o de verdade.

---

## 4. Fluxo operacional da IA

A IA opera em **dois laços**:

- **Laço externo (este)** — receber a demanda, autorizar, carregar contexto,
  abrir e fechar a sessão. Igual para todo tipo de trabalho.
- **Laço interno** — o [playbook](../../playbooks/) do tipo de trabalho:
  *como* implementar uma feature, corrigir um bug, refatorar. Varia por tipo.

O laço externo, com as condições de parada:

```
0. ENTRADA          Dev informa um ID do Jira (ou descreve a demanda)
                    ⛔ Sem ID → PARE e peça. Não invente escopo.
        ▼
1. AUTORIZAR        Consulte o item no Jira via MCP: tipo, status, responsável,
                    épico pai, links de Confluence.
                    ⛔ Atribuído a outra pessoa → PARE. (regra `one_item_at_a_time`)
                    ⛔ Já concluído → PARE e pergunte.
        ▼
2. LOCALIZAR        Procure a spec em work/active/ pelo ID.
   A SPEC           ├─ existe            → vá para 3
                    ├─ não existe e o item passa do limiar (§5.2)
                    │                    → crie a spec (§5.3) e volte para 2
                    └─ não existe e é item pequeno
                                         → trabalhe direto do ticket + playbook, vá para 4
        ▼
3. ABRIR SESSÃO     node automation/start-story.js <ID>
                    (pull do workspace + do app, briefing, handoff anterior)
                    ⛔ App sem `local_path` acessível → PARE e peça o
                       workspace multi-root. Sem o repo local não há código.
        ▼
4. CARREGAR         Algoritmo determinístico — ver "Estratégia de carregamento
   CONTEXTO         de contexto" no AGENTS.md. Nada além dele.
        ▼
5. ESCOLHER         UMA sub-task não concluída do tasks.md, na ordem.
   UMA SUB-TASK     ⛔ Sub-task sem etiqueta `app · camada` → PARE e pergunte.
                       Nunca infira a aplicação pelo texto.
        ▼
6. EXECUTAR         Siga o playbook indicado em story.yaml: playbook:.
   (laço interno)   Escreva código apenas dentro do `local_path` das apps
                    declaradas. Nenhum commit/push no repo de código.
        ▼
7. REGISTRAR        Marque a sub-task (- [x]) no tasks.md.
                    Atualize handoff.md: Feito · Decisões · Próximos passos.
                    Divergiu da spec? Atualize a spec na mesma mudança.
        ▼
8. FECHAR           Restam sub-tasks e há tempo/contexto? → volte para 5.
                    Senão: node automation/finish-story.js <ID>
                    Apresente ao dev o diff do repo de código para revisão.
                    ⛔ Nunca commite no repo de código. Nunca transicione o Jira.
```

**Regra de ouro do laço:** entre o passo 3 e o passo 8, a IA atua em **um**
item. Uma demanda nova no meio da sessão fecha a atual antes de começar a
próxima.

---

## 5. Tipos de work item

### 5.1 A decisão: adotar o conceito, não uma nova estrutura

O workspace **já** trata itens de forma genérica sem ter percebido: uma pasta
dentro do épico, com `requirements.md` + `tasks.md` + `handoff.md`, serve
igualmente bem a uma história, uma task técnica, um bug grande ou um spike. O
que era específico de história era o **vocabulário**, não a estrutura.

Portanto, a decisão é a versão mínima do conceito de Work Item:

- ✅ **Adotar o termo "work item"** como guarda-chuva na documentação, e
  **um campo `type:` no `story.yaml`** declarando o tipo.
- ❌ **Não** renomear `story.yaml` → `item.yaml`, nem `new-story.js` →
  `new-item.js`. O ganho seria puramente cosmético e o custo seria real:
  quebraria `automation/lib/workspace.js`, `sync-kiro.js`, a view do Kiro, os
  moldes e todos os links da documentação.
- ❌ **Não** criar pastas, hierarquias ou `work/bugs/`, `work/spikes/` por
  tipo. Tipo é um **atributo** do item, não um lugar.

Registrado em [ADR-0002](../decisions/ADR-0002-modelo-operacional.md).

### 5.2 Quando um item merece uma pasta em `work/active/`

Este é o filtro que mantém `work/active/` pequeno e o fluxo leve. **Crie a
pasta se pelo menos uma for verdadeira:**

- leva mais de uma sessão de trabalho;
- toca mais de uma aplicação;
- precisa de critérios de aceite testáveis que não cabem na descrição do Jira;
- envolve uma decisão de design que alguém vai querer entender depois;
- vai passar por mais de uma pessoa ou ferramenta (precisa de `handoff.md`).

**Senão, não crie.** Trabalhe direto do ticket do Jira, seguindo o playbook do
tipo. Um bug de uma linha não precisa de cinco arquivos de spec.

**Sub-task nunca vira pasta** — é uma linha no `tasks.md` do item pai.

### 5.3 Os tipos e o que cada um exige

| `type:` | Vira pasta? | Playbook padrão | `requirements.md` contém | Item no Jira |
| ------- | ----------- | --------------- | ------------------------ | ------------ |
| `epic` | Sim — a pasta do épico | — (é contêiner) | Contexto + índice das histórias | Epic |
| `story` | Sim | `implement-feature` | Critérios de aceite em **EARS** (obrigatório) | Story |
| `task` | Sim, irmã das histórias | `implement-feature` ou `refactor` | Objetivo + como verificar (EARS opcional) | Task |
| `subtask` | **Nunca** | herda do item pai | — (é linha no `tasks.md`) | Sub-task |
| `bug` | Só se passar do limiar (§5.2) | `bug-fix` | Reprodução + comportamento esperado (use o padrão EARS `SE... ENTÃO...`) | Bug |
| `spike` | Sim — **o documento é a entrega** | — (ver nota) | A pergunta + o timebox + o critério de encerramento | Spike / Task |
| `improvement` | Como `story` ou `bug`, conforme o tamanho | `implement-feature` | EARS do novo comportamento | Story / Improvement |
| `technical-debt` | Como `task` | `refactor` | O comportamento que **deve permanecer idêntico** | Task |

Notas:

- **`spike`** é o único tipo cuja entrega não é código: o resultado vai no
  `design.md` do item e, se for durável, é promovido para `knowledge/` ou vira
  um ADR ao fechar. Ele não tem `tasks.md` de implementação — tem um timebox.
  Um `playbooks/investigation/` vale a pena **quando o time fizer o terceiro
  spike**, não antes.
- **`technical-debt` e `refactor`** compartilham playbook porque a diferença é
  de origem (dívida planejada vs. limpeza oportunista), não de execução.
- Se um tipo novo aparecer e couber em um playbook existente, ele é só um novo
  valor de `type:`. Se exigir um fluxo diferente, aí sim nasce um playbook.

---

## 6. Fluxo operacional do desenvolvedor

Da demanda ao Pull Request. A coluna **Quem** é o ponto: o dev decide e
publica; a IA executa e registra.

| # | Passo | Quem | Comando / ação |
| - | ----- | ---- | -------------- |
| 1 | Pega o item no Jira e se atribui | Dev | No Jira. É o que autoriza a IA a agir nele. |
| 2 | Pede a spec, se ainda não existir | Dev → IA | *"Cria a spec do épico PROJ-100"* — a IA busca épico, itens e docs de Confluence via MCP e destila. Ver [`work/README.md`](../../work/README.md). |
| 3 | Confere o mapeamento app/camada das sub-tasks | Dev | Único ponto que a IA não consegue deduzir sozinha: o Jira não conhece `applications/<id>/`. |
| 4 | Abre a sessão | Dev | `node automation/start-story.js <ID>` — pull dos dois repos + briefing + handoff anterior. |
| 5 | Cria a branch no repo do app | **Dev** | `git checkout -b <tipo>/<ID>-<slug>` — a IA não cria branch. |
| 6 | Conduz a implementação, sub-task a sub-task | Dev → IA | A IA segue o playbook; o dev revisa cada sub-task antes da seguinte. |
| 7 | Roda os testes | Dev (ou IA, sob pedido) | No repo do app. |
| 8 | Revisa o diff completo | **Dev** | `git diff` no repo do app. Nada vai para o remoto sem esta leitura. |
| 9 | Fecha a sessão | Dev | `node automation/finish-story.js <ID>` — valida sub-tasks, handoff e links; gera o rascunho de PR; commita e pusha **o workspace**. |
| 10 | Commita e abre o PR | **Dev** | No repo do app, usando o rascunho salvo em `.context/pr-draft-<ID>.md`. |
| 11 | Move o item no Jira e cola o link do PR | **Dev** | O Jira é a verdade do fluxo — e só humanos o movem. |
| 12 | Fechou o épico inteiro? | Dev | `node automation/archive-epic.js <epic-dir>` — e responda de verdade à pergunta sobre o que promover para `knowledge/`. |

**O esforço manual real do dev são 6 pontos:** atribuir no Jira (1), confirmar
o mapeamento de apps (3), criar a branch (5), revisar o diff (8), abrir o PR
(10), mover o ticket (11). Todos são decisões ou atos de publicação —
exatamente o que **não** deve ser automatizado. O resto é comando único ou IA.

**Retomando amanhã, ou em outra ferramenta:** apenas o passo 4. O
`start-story.js` imprime os "Próximos passos" do `handoff.md`, e a sessão
continua de onde parou.

---

## 7. Estratégia de carregamento de contexto

O algoritmo canônico — determinístico, a partir do ID do item — vive na seção
**"Estratégia de carregamento de contexto"** do
[`AGENTS.md`](../../AGENTS.md), porque é o agente que precisa dele carregado em
toda sessão.

O que importa saber aqui: o contexto é resolvido **por grafo, não por varredura**.
O `story.yaml` declara aplicações, conhecimento e playbook; o agente segue
esses ponteiros e para. Ele nunca escaneia `knowledge/` inteira, nunca lê
outros itens de `work/active/`, e nunca abre o Confluence sem um link
explícito em `references:`.

---

## 8. Permissões da IA

A matriz completa — por recurso, com leitura, escrita, condições e restrições
— vive na seção **"Permissões da IA"** do [`AGENTS.md`](../../AGENTS.md), pelo
mesmo motivo: é regra que o agente precisa ter em contexto, não doutrina para
consulta humana.

Os três limites que resumem o resto:

1. **A IA nunca publica.** Nem `push` no repo de código, nem transição no
   Jira, nem página no Confluence. Publicar é ato humano.
2. **A IA só escreve, sem pedir, no item ativo** (`work/active/<item>/`) e no
   código das aplicações declaradas nesse item. Qualquer outra escrita no
   workspace exige pedido explícito do dev.
3. **Confluence é somente leitura. Sempre.**

---

## 9. Recomendações finais

Sete recomendações para o modelo se manter simples e agradável no dia a dia,
em ordem de impacto:

1. **Trate `start-story` / `finish-story` como o contrato de sessão.** Se um
   dev consegue trabalhar sem eles, o modelo se degrada em uma semana: sem
   pull, sem briefing, sem handoff, sem validação. Um comando para abrir, um
   para fechar — e nada de `git` manual no workspace.

2. **Preencha `local_path` em todo `application.yaml`, na primeira semana.**
   É o item de configuração de maior alavancagem do workspace: sem ele não há
   pull automático do app nem — mais importante — acesso da IA ao código.
   Se os devs clonam em caminhos diferentes, padronize a raiz de clones do
   time (ex.: `D:/repos/<app>`) em vez de deixar o campo vazio.

3. **Deixe `work/active/` pequeno de propósito.** Aplique o limiar de §5.2 e
   arquive épicos assim que fecharem. `active/` é o hot path: tudo que está
   ali é escaneado, sincronizado para o Kiro e considerado "em jogo".

4. **Só existe uma tarefa recorrente de curadoria: o fechamento do épico.**
   Não crie ritual de revisão de `knowledge/`, nem auditoria de specs, nem
   relatório. Para 5 devs, o `archive-epic.js` responder honestamente "o que
   aprendemos que se repete?" é curadoria suficiente.

5. **Escreva `knowledge/` sob demanda, na terceira repetição.** Um tópico
   nasce quando a mesma explicação foi dada a uma IA pela terceira vez — não
   por completude. Um `knowledge/` com 8 arquivos usados vale mais que um com
   40 ignorados.

6. **Quando spec e código divergirem, decida na hora qual está errado.**
   É a única forma de o workspace não virar documentação morta. A regra já
   está no `AGENTS.md` ("a spec é o contrato"); o que falta é o hábito de
   aplicá-la na mesma sessão, não "depois".

7. **Resista a três tentações previsíveis**, que parecem melhorias e não são
   para este tamanho de time: (a) espelhar status do Jira nos `.yaml` "para a
   IA não precisar consultar" — vira mentira em um dia; (b) dar permissão de
   escrita da IA no Jira/Confluence "para economizar cliques" — o custo de um
   comentário errado em um ticket compartilhado é alto e o ganho é de
   segundos; (c) criar uma pasta ou script para cada exceção encontrada —
   prefira um campo, um valor de enum, ou nada.

---

## Manutenção deste documento

Este é um **standard**, não um ADR: pode e deve ser editado quando o modelo
evoluir. As **decisões** que o originaram estão congeladas em
[ADR-0002](../decisions/ADR-0002-modelo-operacional.md) — se uma delas for
revertida, o caminho é um novo ADR que a supersede, e então a atualização
daqui.
