# spec-driven-template

> Template de **desenvolvimento orientado a specs** para agentes de código com
> IA — uma fonte única de verdade (`AGENTS.md`), skills portáveis e specs
> independentes de ferramenta.

Este repositório é um **workspace de IA orientado a specs**: ele contém **apenas
as specs** das suas demandas (épicos, histórias, tasks) — **não o código**. A IA
lê as specs daqui e implementa o código em **repositórios separados** (um por
app), sem nunca commitar lá. Clone, ajuste os placeholders e comece.

> Esta é a variante **workspace multi-app**. Para o modelo simples (specs junto
> do código, num projeto só), veja a branch `main`.

---

## Modo workspace — dois repositórios

O fluxo envolve **dois repositórios ao mesmo tempo**:

| Repositório           | O que contém             | A IA pode...                        |
| --------------------- | ------------------------ | ----------------------------------- |
| **Este (specs)**      | épicos, histórias, tasks | `pull` → editar → `commit`/`push`   |
| **O do app (código)** | o código real            | editar arquivos, mas **NUNCA** `commit`/`push` |

Regras que todo agente segue (a íntegra está no [`AGENTS.md`](AGENTS.md)):

- **Um item por vez** — uma história, ou uma task, ou uma sub-task.
- **`pull` antes, `push` depois** — só neste repo de specs.
- **No repo de código, nada de commit/push** — o dev humano revisa e commita.
- **Jira é a verdade do status/atribuição** — a IA não toca em item de outro.
- **[`apps.yml`](apps.yml)** diz onde está o código de cada app.

> Dica: abra um workspace multi-root (specs + app lado a lado) para a IA ler as
> specs aqui e editar o código lá na mesma sessão.

---

## Filosofia

Trabalhar com agentes de IA em código quebra por três motivos recorrentes:
regras duplicadas que se contradizem, contexto que se perde quando você troca de
ferramenta, e specs que vivem na cabeça de uma pessoa. Este template ataca os
três com quatro princípios:

1. **Uma fonte de verdade por artefato.** Regras do projeto vivem em um lugar só
   (`AGENTS.md`). O específico *referencia* o comum, nunca o copia.
2. **Contexto compartilhado e versionado.** Specs, skills e o estado da sessão
   ficam no repositório, legíveis por qualquer ferramenta e por qualquer pessoa.
3. **Independência de ferramenta.** Nada aqui depende de um único agente. Se
   amanhã você trocar de ferramenta, o contexto continua valendo.
4. **Handoff explícito.** Quando o trabalho passa de uma ferramenta (ou sessão)
   para outra, o estado é entregue por escrito — nada se perde no meio.

---

## Estrutura

```
.
├── README.md                          # este arquivo
├── AGENTS.md                          # fonte única de verdade (lida nativamente pelos agentes)
├── apps.yml                           # registro: app → repo de código + stack + camada
├── .ai/                               # material neutro e portável (independe de ferramenta)
│   ├── skills/
│   │   └── exemplo-skill/SKILL.md     # skill portável (convenção aberta Agent Skills)
│   └── prompts/
│       └── exemplo-prompt.md          # prompt reutilizável (molde)
├── .kiro/
│   ├── steering/
│   │   ├── stack.md                   # orientação de ferramenta (opcional)
│   │   └── workspace.md               # reforço das regras do modo workspace
│   └── specs/                         # TUDO flat (exigência do Kiro)
│       ├── PROJ-100-exemplo-epico/    # ÉPICO: contexto + design compartilhado
│       │   ├── requirements.md        #   contexto + índice das histórias
│       │   └── design.md
│       └── PROJ-100.PROJ-101-exemplo-historia/   # HISTÓRIA (prefixo do épico)
│           ├── requirements.md        #   história + critérios EARS
│           ├── design.md              #   (opcional) design só da história
│           ├── tasks.md               #   sub-tasks: app · camada · repo-alvo
│           └── HANDOFF.md             #   handoff por história (anti-conflito)
└── .github/
    ├── copilot-instructions.md        # ponteiro do Copilot para o AGENTS.md
    └── instructions/
        └── exemplo.instructions.md    # regra com glob específica de ferramenta
```

> **Os arquivos de exemplo são moldes auto-documentados.** Em vez de um caso
> real preenchido, cada `.md` de exemplo descreve *o que deve conter aquele
> arquivo*, de forma genérica e independente de linguagem ou arquitetura. Abra,
> leia, substitua os placeholders `<...>` e apague as instruções em citação.

### Papel de cada peça

| Arquivo / pasta                     | Papel |
| ----------------------------------- | ----- |
| `AGENTS.md`                         | **A fonte de verdade.** Stack, arquitetura, convenções, e as regras de spec e handoff. Comece por aqui. |
| `apps.yml`                          | Registro dos apps → repositório de código, stack e camada. Diz à IA onde codar. |
| `.kiro/specs/PROJ-XX-<epico>/`      | Spec do épico: contexto + índice das histórias (`requirements.md`) e design compartilhado (`design.md`). |
| `.kiro/specs/PROJ-XX.PROJ-YY-<historia>/` | Spec da história (uma pasta cada): critérios EARS, design opcional, `tasks.md` (sub-tasks) e `HANDOFF.md` próprio. |
| `.ai/skills/<skill>/SKILL.md`       | Procedimentos reutilizáveis que qualquer agente pode carregar sob demanda. |
| `.ai/prompts/`                       | Prompts recorrentes do projeto, para reúso literal. |
| `.kiro/steering/`                    | Orientações que só uma ferramenta específica lê. Deve referenciar o `AGENTS.md`, nunca duplicá-lo. |
| `.github/copilot-instructions.md`   | Ponteiro do Copilot para o `AGENTS.md` — algumas superfícies do Copilot (ex.: code review no github.com) leem apenas este arquivo. |
| `.github/instructions/`             | Regras com escopo de arquivo (glob) para ferramentas que suportam esse formato. |

---

## Como usar este template

1. **Crie um repositório a partir do template** (botão *Use this template* no
   GitHub) ou clone e reinicie o histórico.
2. **Preencha o `AGENTS.md`.** Troque os placeholders (`<...>`) pela realidade do
   seu projeto: nome, stack, comandos, convenções.
3. **Preencha o [`apps.yml`](apps.yml)** com seus apps (repo de código + stack).
4. **Use os specs de exemplo como molde** (`.kiro/specs/PROJ-100-exemplo-epico/`
   e `.kiro/specs/PROJ-100.PROJ-101-exemplo-historia/`) para criar seu primeiro
   épico e suas histórias.
5. **Aponte seu agente para o repositório** (specs) e para o repo do app. A
   maioria lê o `AGENTS.md` automaticamente; siga a documentação da ferramenta.

---

## Do épico à sub-task — o que configurar em cada nível

O **repositório é o global**: nele cabem vários épicos. Pensando na hierarquia de
um rastreador de issues (ex.: Jira → **Épico → História / Task → Sub-task**), cada
nível de demanda tem um lugar próprio, para que nada se duplique e cada coisa
tenha uma fonte de verdade.

```
REPOSITÓRIO (specs)  ── global · vale para TODOS os épicos
    AGENTS.md · apps.yml · .ai/skills · .ai/prompts · .kiro/steering · .github/instructions

ÉPICO = uma spec flat  →  .kiro/specs/PROJ-42-<epico>/
    requirements.md ..... contexto + índice das histórias
    design.md ........... design técnico compartilhado

HISTÓRIA = uma spec flat  →  .kiro/specs/PROJ-42.PROJ-101-<historia>/
    requirements.md ..... história + critérios EARS
    tasks.md ............ SUB-TASKS: cada uma com app · camada (front/back) · repo-alvo
    HANDOFF.md .......... bastão de revezamento desta história

HISTÓRIA = outra spec flat  →  .kiro/specs/PROJ-42.PROJ-102-<historia>/
    ...
```

O detalhamento normativo de cada nível — a tabela de onde cada coisa é
configurada, o que fazer com uma task técnica sem história e a regra de nunca
copiar status do rastreador para os `.md` — vive na seção **"Níveis de
demanda"** do [`AGENTS.md`](AGENTS.md), que é o que os agentes leem. Aqui fica
só o mapa visual; mantenha a regra em um lugar só.

---

## Uma spec, várias ferramentas

Uma dúvida natural: *"se eu usar Kiro e Copilot no mesmo projeto, vou ter que
mapear o épico duas vezes?"* **Não.** O épico é escrito **uma vez só**, em
`.kiro/specs/<PROJ-XX-epico>/` — e como spec é markdown puro, qualquer agente
lê. O que muda entre ferramentas é apenas *como cada uma chega até ela*:

| Ferramenta      | Como encontra a spec |
| --------------- | -------------------- |
| **Kiro**        | Nativamente — reconhece `.kiro/specs/` e oferece o fluxo de specs dele (executar tasks, marcar checkboxes) em cima *desses mesmos arquivos*. |
| **Copilot**     | Via `AGENTS.md` (VS Code) ou [`.github/copilot-instructions.md`](.github/copilot-instructions.md), que mandam ler a spec do épico antes de codar. |
| **Claude Code** | Lê o `AGENTS.md` nativamente — mesmo caminho, zero configuração extra. |

**Por que a pasta canônica é a do Kiro?** Porque markdown qualquer agente lê,
mas só o Kiro tem um fluxo nativo de specs que depende do caminho
`.kiro/specs/`. Mantendo a cópia única lá, o Kiro ganha a integração nativa de
graça e os demais chegam via ponteiro. Mover a spec para uma pasta "neutra"
não melhoraria nada para Copilot/Claude — e quebraria o fluxo nativo do Kiro.
O caminho é do Kiro; o conteúdo não pertence a ferramenta nenhuma.

A única coisa que existe por-ferramenta são os **arquivos-ponteiro**, de custo
quase zero porque referenciam em vez de copiar:

```
AGENTS.md                            ← as regras, escritas UMA vez
├── .kiro/steering/                  ← ponteiro do Kiro: "leia o AGENTS.md"
├── .github/copilot-instructions.md  ← ponteiro do Copilot: "leia o AGENTS.md"
└── (Claude Code lê o AGENTS.md direto — não precisa de ponteiro)
```

Na prática, o ciclo de um épico novo fica assim:

1. Chega o épico `PROJ-42` no rastreador → você cria
   `.kiro/specs/PROJ-42-<epico>/` (uma vez).
2. Abre no **Kiro** → ele enxerga a spec e trabalha nela nativamente.
3. Acabou o limite de uso? Abre o **Copilot** → ele lê `AGENTS.md` +
   `HANDOFF.md` e continua **nos mesmos arquivos**, marcando as mesmas tasks.
4. Adotou **Claude Code** depois? Nada a configurar — ele lê o `AGENTS.md` e
   entra no mesmo fluxo.

Nada é mapeado duas vezes; o único dever de casa é o do handoff — quem encerra
a sessão atualiza `tasks.md` e o `HANDOFF.md` da história para o próximo retomar.

---

## O fluxo de handoff entre ferramentas

Times raramente usam uma única ferramenta o tempo todo, e o limite de uso de uma
pode acabar no meio de uma história. O handoff garante que trocar de ferramenta
(ou retomar amanhã) não custe o contexto.

Como o workspace é **compartilhado por vários devs em paralelo**, o handoff é
**por história**: cada spec de história tem seu próprio `HANDOFF.md`, dentro da
pasta dela — assim viaja junto com o trabalho e não conflita com o de outras
histórias. Cada um tem três seções: **Feito**, **Decisões** (com o porquê) e
**Próximos passos**.

### O ciclo

```
Sessão A (ex.: Kiro)                        Sessão B (Copilot, ou amanhã)
1. pull                                     1. pull
2. lê o HANDOFF.md da história         →    2. lê o HANDOFF.md da história
3. trabalha, marca o tasks.md               3. continua de onde A parou
4. atualiza HANDOFF.md → commit + push ─────┘
```

Como tudo — spec, tasks e handoff — está versionado no Git, o próximo agente
retoma com o mesmo entendimento, seja qual for a ferramenta. Aqui o `HANDOFF.md`
é sempre commitado: ele precisa viajar entre pessoas e ferramentas.

---

## Notação EARS (nas specs de requisitos)

Os requisitos usam **EARS** (Easy Approach to Requirements Syntax), que torna
critérios de aceite testáveis e sem ambiguidade. A tabela de padrões vive na
seção **"Notação EARS"** do [`AGENTS.md`](AGENTS.md) — a fonte que os agentes
leem. Veja o molde preenchível em
[`.kiro/specs/PROJ-100.PROJ-101-exemplo-historia/requirements.md`](.kiro/specs/PROJ-100.PROJ-101-exemplo-historia/requirements.md).

---
