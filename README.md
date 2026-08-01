# enterprise-ai-workspace

> Template de **Enterprise AI Engineering Workspace**: uma fonte única de
> verdade (`AGENTS.md`), conhecimento reutilizável, specs independentes de
> ferramenta, e um modelo de dois repositórios para trabalhar com IA em
> dezenas de aplicações ao mesmo tempo.

Este repositório é um **workspace de IA**: contém **specs e conhecimento**,
**não código de aplicação**. O código de cada app vive em um repositório
próprio, registrado em [`applications/`](applications/). A IA lê este
workspace e implementa nos repositórios de código, sem nunca commitar lá.

> Esta é a variante **enterprise** (multi-app, com camada de conhecimento
> permanente). Para o modelo simples de um projeto só, veja a branch `main`.

---

## Filosofia

Trabalhar com IA em código quebra por quatro motivos recorrentes: regras
duplicadas que se contradizem; contexto que se perde ao trocar de ferramenta;
conhecimento reexplicado a cada história; e um workspace que, sem querer,
fica centrado em uma única ferramenta. Este template ataca os quatro:

1. **Uma fonte de verdade por artefato.** Regras vivem em um lugar só
   (`AGENTS.md`); o específico *referencia* o comum, nunca o copia.
2. **Permanente separado de temporário.** Conhecimento e metadados de
   aplicação (`applications/`, `knowledge/`) mudam devagar e são reutilizados;
   o trabalho em andamento (`work/`) tem ciclo de vida próprio.
3. **Ferramentas são consumidoras, não donas.** Nenhum conteúdo canônico mora
   dentro de uma pasta de ferramenta — cada uma (`​.kiro/`, `.github/`) é um
   **adapter fino** que aponta para o conteúdo.
4. **Handoff explícito.** Quando o trabalho passa de uma ferramenta (ou
   sessão) para outra, o estado é entregue por escrito — nada se perde.

---

## Modo workspace — dois repositórios

| Repositório | O que contém | A IA pode... |
| ------------ | -------------- | -------------- |
| **Este (workspace)** | specs, conhecimento, playbooks | `pull` → editar → `commit`/`push` |
| **O do app (código)** | o código real | editar arquivos, mas **NUNCA** `commit`/`push` |

> **Como isso funciona no dia a dia** — fontes de verdade, fluxo da informação,
> fluxo do dev e da IA, tipos de work item: veja o
> [modelo operacional](governance/standards/modelo-operacional.md).

Regras que todo agente segue (a íntegra está no [`AGENTS.md`](AGENTS.md)):

- **Um item por vez** — uma história, ou uma task, ou uma sub-task.
- **`pull` antes, `push` depois** — só neste workspace.
- **No repo de código, nada de commit/push** — o dev humano revisa e commita.
- **Jira é a verdade do status/atribuição** — a IA não toca em item de outro.
- **[`applications/<id>/application.yaml`](applications/)** diz onde está o
  código de cada app.

> Dica: abra um workspace multi-root (este + o repo do app lado a lado) para
> a IA ler as specs aqui e editar o código lá na mesma sessão.

---

## Estrutura

```
.
├── README.md · AGENTS.md · workspace.yaml     # entrypoint + manifesto
│
├── applications/<id>/          # PERMANENTE — docs + MAPA FÍSICO do código
│                               #   (application.yaml: code_map, commands)
├── knowledge/                  # PERMANENTE — conhecimento reutilizável
│   ├── languages/ frameworks/ platforms/ practices/ architecture/
├── playbooks/<nome>/PLAYBOOK.md  # PERMANENTE — fluxos por tipo de trabalho
├── templates/                  # PERMANENTE — moldes avulsos (ADR, contrato de API)
├── governance/                 # PERMANENTE — decisions/ (ADRs) + standards/
│
├── work/                       # TEMPORÁRIO — o trabalho em andamento
│   ├── active/<EPIC>-<slug>/           # épico
│   │   ├── epic.yaml · requirements.md · design.md
│   │   └── <ITEM>-<slug>/              # work item filho
│   │       ├── story.yaml · requirements.md · design.md
│   │       ├── tasks.md · handoff.md
│   ├── active/<ITEM>-<slug>/           # work item AVULSO (bug/spike sem épico)
│   └── archive/                        # épicos concluídos
│
├── automation/                 # scripts Node.js (start/finish-story, sync-kiro...)
│
└── (adapters finos por ferramenta — geram/consomem, nunca hospedam)
    ├── .kiro/{steering/, specs/}     # specs/ é uma VIEW GERADA de work/active
    └── .github/{copilot-instructions.md, instructions/}
```

> **Os arquivos de exemplo são moldes auto-documentados.** Em vez de um caso
> real preenchido, cada `.md`/`.yaml` de exemplo descreve *o que deve conter
> aquele arquivo*. Abra, leia, substitua os placeholders `<...>` e apague as
> instruções em citação — ou gere um novo com `automation/new-epic.js` /
> `new-story.js`.

### Papel de cada peça

| Pasta | Papel |
| ----- | ----- |
| `AGENTS.md` | **A fonte de verdade.** Regras do modo workspace, camadas, specs, contexto e convenções. Comece por aqui. |
| `workspace.yaml` | Manifesto: mapa das camadas e regras globais, lido por automação e agentes. |
| `applications/<id>/` | Metadados (`application.yaml` — incluindo `code_map` e `commands`) e docs de uma aplicação. |
| `knowledge/` | Conhecimento reutilizável entre aplicações — carregado sob demanda pelos work items. |
| `work/active/` | O canônico das specs: épicos com itens aninhados, e itens avulsos sem épico. |
| `playbooks/` | Fluxo de execução por tipo de trabalho (feature, bug, refactor...). |
| `templates/` | Moldes de ADR e contrato de API. |
| `governance/` | ADRs e padrões que cruzam aplicações — incluindo o [modelo operacional](governance/standards/modelo-operacional.md), que define como o workspace é usado no dia a dia. |
| `automation/` | `start-story.js`/`finish-story.js` (uso diário) + scripts que criam épicos/itens, arquivam, sincronizam e validam. |
| `.context/resolved-context.yaml` | **Cache gerado** por `start-story.js` — o contexto já resolvido, para a IA ler 1 arquivo em vez de 6. Nunca versionado. |
| `.kiro/specs/` | **View gerada** — nunca edite diretamente; edite em `work/active/`. Sincroniza sozinha via git hook. |
| `.github/copilot-instructions.md` | Adapter fino — aponta para o `AGENTS.md`. |

---

## Por que `.kiro/specs/` virou uma view gerada

O Kiro só reconhece specs em pastas **diretas** de `.kiro/specs/` — não
aninhadas. Manter o canônico lá obrigaria todo o workspace a ser flat, e
tornaria o Kiro, na prática, o dono do conteúdo (as demais ferramentas
"chegariam via ponteiro" a uma pasta de ferramenta).

A solução: o canônico vive em `work/active/`, **aninhado** (história dentro
do épico) — isso escala para centenas de histórias. `automation/sync-kiro.js`
projeta esse conteúdo para `.kiro/specs/` (flat, com o prefixo do épico no
nome, como o Kiro espera), inteiramente descartável e regenerável.

```
work/active/PROJ-100-epico/PROJ-101-historia/   ← fonte (aninhado)
                    │
                    │  node automation/sync-kiro.js
                    ▼
.kiro/specs/PROJ-100.PROJ-101-historia/          ← view gerada (flat, para o Kiro)
```

Depois de clonar, rode `git config core.hooksPath hooks` uma vez — a partir
daí, `.kiro/specs/` se mantém sincronizada sozinha após `pull`/`checkout`
(sem precisar lembrar de rodar nada). O detalhamento e as alternativas
descartadas estão em
[`governance/decisions/ADR-0001-arquitetura-do-workspace.md`](governance/decisions/ADR-0001-arquitetura-do-workspace.md).

---

## Como usar este template

1. **Crie um repositório a partir do template** (botão *Use this template* no
   GitHub) ou clone e reinicie o histórico.
2. **Preencha o `AGENTS.md`** e o [`workspace.yaml`](workspace.yaml).
3. **Registre suas aplicações** em `applications/<id>/` (copie
   `applications/example-app/`). Preencha `local_path`, `code_map` e
   `commands` — é a configuração de maior impacto do workspace.
4. **Escreva o conhecimento reutilizável** do time em `knowledge/` conforme
   for surgindo — não tente preencher tudo de uma vez. Um tópico nasce na
   terceira vez que você explica a mesma coisa para uma IA.
5. **Rode `git config core.hooksPath hooks`** — mantém `.kiro/specs/`
   sincronizada automaticamente se você usar Kiro.
6. **Crie seu primeiro épico/história** com `automation/new-epic.js` /
   `new-story.js`, ou copiando o molde vivo em
   [`work/active/PROJ-100-exemplo-epico/`](work/active/PROJ-100-exemplo-epico/).
7. **No dia a dia**, use `automation/start-story.js <ID>` para começar e
   `automation/finish-story.js <ID>` para fechar uma história.
8. **Aponte seu agente para o repositório** (workspace) e para o repo do app.
   A maioria lê o `AGENTS.md` automaticamente.

---

## O fluxo de handoff entre ferramentas

Times raramente usam uma única ferramenta o tempo todo, e o limite de uso de
uma pode acabar no meio de uma história. Como o workspace é **compartilhado
por vários devs em paralelo**, o handoff é **por história**: cada uma tem seu
próprio `handoff.md`, dentro da própria subpasta — viaja junto com o trabalho
e não conflita com o de outras histórias.

### O ciclo

```
Sessão A (ex.: Kiro)                             Sessão B (Copilot, ou amanhã)
1. start-story.js <ID>  (pull + briefing)        1. start-story.js <ID>
2. lê o handoff.md no briefing              →    2. vê os "Próximos passos" de A
3. trabalha, marca o tasks.md                    3. continua de onde A parou
4. finish-story.js <ID>  (valida + commit + push) ┘
```

Como tudo — spec, tasks e handoff — está versionado no Git, o próximo agente
retoma com o mesmo entendimento, seja qual for a ferramenta.

---

## Notação EARS (nas specs de requisitos)

Os requisitos usam **EARS** (Easy Approach to Requirements Syntax), que torna
critérios de aceite testáveis e sem ambiguidade. A tabela de padrões vive em
[`work/README.md`](work/README.md), junto com o resto do manual de criação de
specs. Veja o molde preenchível em
[`work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/requirements.md`](work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/requirements.md).

---

## Automação

Scripts Node.js (sem dependências) em [`automation/`](automation/README.md):
`start-story.js`/`finish-story.js` para o dia a dia, mais criar épico/item,
arquivar, sincronizar a view do Kiro e validar links. Veja o
[`automation/README.md`](automation/README.md) para o uso de cada um.

---

## Decisões arquiteturais

Mudanças estruturais relevantes do workspace viram um ADR em
[`governance/decisions/`](governance/decisions/). A decisão que resultou
nesta própria arquitetura está registrada em
[`ADR-0001-arquitetura-do-workspace.md`](governance/decisions/ADR-0001-arquitetura-do-workspace.md).
