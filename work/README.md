# Work

> O trabalho **temporário**: os work items em andamento. Ao contrário de
> `applications/`, `knowledge/` e `playbooks/` (que mudam devagar e servem de
> referência), o que está aqui tem prazo de validade — nasce, é implementado,
> e vai para o arquivo.
>
> **Este README é o manual da Etapa 1** (criar specs). Quem só vai
> *implementar* não precisa dele: o [`AGENTS.md`](../AGENTS.md) basta.

## Ciclo de vida

```
work/
├── active/
│   ├── <EPIC>-<slug>/                  ← épico
│   │   ├── epic.yaml · requirements.md · design.md
│   │   └── <ITEM>-<slug>/              ← work item filho do épico
│   │       └── story.yaml · requirements.md · design.md · tasks.md · handoff.md
│   └── <ITEM>-<slug>/                  ← work item AVULSO (bug/spike/dívida sem épico)
│       └── story.yaml · requirements.md · tasks.md · handoff.md
└── archive/                            ← épicos concluídos, mesma estrutura
```

Um work item é **qualquer pasta com `story.yaml`**. Ter ou não um épico pai é
uma característica do item, não uma pasta diferente — bugs, spikes e dívida
técnica frequentemente não pertencem a épico nenhum.

- **`active/`** é o hot path: mantenha só o que está de fato em andamento.
- **`archive/`** recebe um épico quando **todas** as suas histórias estão
  concluídas no Jira. Mover é operação de arquivo, não de reescrita.

## Regras

- **Um agente atua em um work item ou uma sub-task por vez.**
- **Status e atribuição vêm do Jira** — nunca escreva isso aqui.
- No repositório de **código**: edite, mas **nunca** commite ou dê push.
- Detalhes em [`AGENTS.md`](../AGENTS.md).

---

## Tipos de work item

O tipo é um **atributo** (`type:` no `story.yaml`), nunca uma pasta separada.
Ele determina o playbook padrão e o formato esperado do `requirements.md`.

| `type:` | Vira pasta? | Playbook padrão | `requirements.md` contém |
| ------- | ----------- | --------------- | ------------------------ |
| `epic` | Sim — a pasta do épico | — (é contêiner) | Contexto + índice dos itens |
| `story` | Sim | `implement-feature` | Critérios de aceite em **EARS** (obrigatório) |
| `task` | Sim, irmã das histórias | `implement-feature` ou `refactor` | Objetivo + como verificar |
| `subtask` | **Nunca** | herda do item pai | — (é linha no `tasks.md`) |
| `bug` | Só se passar do limiar | `bug-fix` | Reprodução + comportamento esperado (`SE... ENTÃO...`) |
| `spike` | Sim — **o documento é a entrega** | — | A pergunta + o timebox + o critério de encerramento |
| `improvement` | Como `story` ou `bug`, conforme o tamanho | `implement-feature` | EARS do novo comportamento |
| `technical-debt` | Como `task` | `refactor` | O comportamento que **deve permanecer idêntico** |

Notas:

- **`spike`** entrega documento, não código: o resultado vai no `design.md` e,
  se for durável, é promovido para `knowledge/` ou vira um ADR ao fechar.
- **`technical-debt`** e refatoração compartilham playbook: a diferença é de
  origem, não de execução.

### Quando um item merece uma pasta

Este filtro é o que mantém `work/active/` pequeno. **Crie a pasta se pelo
menos uma for verdadeira:**

- leva mais de uma sessão de trabalho;
- toca mais de uma aplicação;
- precisa de critérios de aceite que não cabem na descrição do Jira;
- envolve uma decisão de design que alguém vai querer entender depois;
- vai passar por mais de uma pessoa ou ferramenta.

**Senão, não crie.** Trabalhe direto do ticket do Jira com o playbook do tipo.
Um bug de uma linha não precisa de cinco arquivos de spec.

**Sub-task nunca vira pasta** — é uma linha no `tasks.md` do item pai,
etiquetada com `app · camada` e carregando o ID do Jira (é isso que permite
`start-story.js <ID-da-sub-task>`).

---

## Níveis — onde cada coisa é definida

| Nível | Onde vive | O que definir ali |
| ----- | --------- | ----------------- |
| **Workspace** | `AGENTS.md`, `workspace.yaml`, `applications/`, `knowledge/`, `playbooks/`, `governance/` | Arquitetura, convenções, conhecimento e fluxos reutilizáveis |
| **Épico** | `work/active/<EPIC>-<slug>/` | Contexto + índice dos itens (`requirements.md`), design compartilhado e **acordos de contrato** entre apps (`design.md`) |
| **Work item** | `.../<ITEM>-<slug>/` | Critérios de aceite + as sub-tasks (`tasks.md`) |
| **Sub-task** | linha no `tasks.md` | Passo técnico + etiqueta `app · camada` + ID do Jira |

---

## Notação EARS — critérios de aceite

Os critérios de aceite usam **EARS** (Easy Approach to Requirements Syntax),
que os torna testáveis e sem ambiguidade:

| Padrão | Forma |
| ------ | ----- |
| Ubíquo | `O sistema DEVE <resposta>.` |
| Dirigido a evento | `QUANDO <gatilho>, o sistema DEVE <resposta>.` |
| Dirigido a estado | `ENQUANTO <estado>, o sistema DEVE <resposta>.` |
| Indesejado | `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.` |
| Opcional | `ONDE <feature presente>, o sistema DEVE <resposta>.` |

---

## Da documentação e do Jira até a spec aqui

O caminho comum: alguém (tipicamente o Tech Lead) escreve a documentação no
Confluence e cria o Épico com seus itens no Jira. Isso **não substitui** a spec
aqui: o Confluence guarda a documentação completa, o Jira o fluxo/status, e
**esta pasta guarda o contrato que a IA implementa**, destilado do resto.

**Com MCP do Atlassian configurado**, o pedido é simples: **"cria a spec do
épico `<ID-do-Jira>`"**. A IA busca o épico, os itens filhos e os documentos
linkados do Confluence, e segue os passos abaixo — lendo o documento inteiro,
mas escrevendo só o essencial e mantendo o link em `references:`.

O ponto que costuma precisar de confirmação humana é **qual sub-task vai para
qual `app`/`camada`**. Ele desaparece se o time padronizar no Jira um
**Components** ou label `app:<id>` com os mesmos ids de
[`applications/`](../applications/) — vale a conversa no refinamento.

**Passo a passo** (a IA faz sozinha com MCP; sem MCP, você fornece o conteúdo):

1. **Crie a pasta do épico:**
   `node automation/new-epic.js <ID-do-Jira> <slug> "<título>"`.
2. **Preencha `epic.yaml: references:`** com os links do PRD/ERD/EDD — é o
   rastro de volta à documentação completa.
3. **Preencha `requirements.md` e `design.md` do épico** com o essencial
   *destilado*. **Não copie os documentos inteiros:** se a fonte mudar, duas
   cópias divergem; uma referência não. Se o épico atravessa backend e
   frontend, registre no `design.md` o **acordo de contrato** (shape do
   payload combinado no refinamento) e a ordem de implantação.
4. **Para cada item do Jira que passe do limiar**, rode
   `node automation/new-story.js <epic-dir> <ID> <slug> "<título>"` e traduza
   os critérios de aceite para **EARS** no `requirements.md`.
5. **Preencha `tasks.md`** com as sub-tasks, cada linha com o **ID do Jira** e
   a etiqueta `app · camada`, agrupadas por aplicação.
6. **Preencha `story.yaml`**: `type`, `applications`, `knowledge`, `playbook`.

Quem faz isso não é fixo — o Tech Lead ou o primeiro dev que pegar o épico. O
que importa é que a spec exista **antes** de alguém rodar `start-story.js`.

**Importante:** Jira e Confluence são alcançados remotamente pela IA, mas
**repositórios de código não**. Criar a spec não precisa do repo do app
aberto; **implementar**, sim.
