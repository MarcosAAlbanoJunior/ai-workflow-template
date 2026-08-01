# spec-driven-template

> Template de **desenvolvimento orientado a specs** para agentes de código com
> IA — uma fonte única de verdade (`AGENTS.md`), skills portáveis e specs
> independentes de ferramenta.

Este repositório é um **template**. Ele te dá uma estrutura pronta para trabalhar
com qualquer agente de código moderno de forma consistente, sem amarrar o projeto
a uma ferramenta específica. Clone, ajuste os placeholders e comece.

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
├── .ai/                               # material neutro e portável (independe de ferramenta)
│   ├── skills/
│   │   └── exemplo-skill/
│   │       └── SKILL.md               # skill portável (convenção aberta Agent Skills)
│   ├── prompts/
│   │   └── exemplo-prompt.md          # prompt reutilizável (molde)
│   └── HANDOFF.md                     # estado da sessão para troca de ferramenta/sessão
├── .kiro/                             # superfícies nativas do Kiro (mapa em .kiro/README.md)
│   ├── README.md                      # o que o Kiro lê/executa em cada pasta
│   ├── steering/
│   │   ├── stack.md                   # steering sempre no contexto (inclusion: always)
│   │   ├── exemplo-por-arquivo.md     # steering condicional por glob (inclusion: fileMatch)
│   │   └── exemplo-manual.md          # steering sob demanda (#nome no chat)
│   ├── hooks/
│   │   ├── README.md                  # como funcionam os agent hooks (JSON não comenta)
│   │   ├── exemplo-hook-agente.json   # hook com ação de agente (vem desabilitado)
│   │   └── exemplo-hook-comando.json  # hook com ação de comando (vem desabilitado)
│   ├── powers/
│   │   └── exemplo-power/             # molde de power: POWER.md + mcp.json + steering/
│   ├── settings/
│   │   └── mcp.json                   # servidores MCP do workspace (molde, desligado)
│   └── specs/
│       └── PROJ-101-exemplo-historia/ # spec de um work item (molde)
│           ├── requirements.md        # notação EARS
│           ├── design.md
│           └── tasks.md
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
| `.kiro/specs/<ID>-<slug>/`          | Uma spec por **work item**: `requirements.md` (o quê/por quê, em EARS), `design.md` (como) e `tasks.md` (as sub-tasks). |
| `.ai/skills/<skill>/SKILL.md`       | Procedimentos reutilizáveis que qualquer agente pode carregar sob demanda. |
| `.ai/HANDOFF.md`                     | O bastão de revezamento entre ferramentas/sessões (veja abaixo). |
| `.ai/prompts/`                       | Prompts recorrentes do projeto, para reúso literal. |
| `.kiro/steering/`                    | Orientações que o Kiro carrega no contexto — sempre, por glob (`fileMatch`) ou sob demanda (`manual`). Deve referenciar o `AGENTS.md`, nunca duplicá-lo. |
| `.kiro/hooks/`                       | Agent hooks do Kiro: automações por evento (salvar arquivo, antes de uma ferramenta, fim do turno) que **cobram** as regras do `AGENTS.md`. Explicação em [`.kiro/hooks/README.md`](.kiro/hooks/README.md). |
| `.kiro/powers/`                      | Powers do Kiro: pacotes instaláveis de capacidade (onboarding + steering sob demanda + MCP). Versionados aqui, instalados via *Powers panel*. |
| `.kiro/settings/mcp.json`            | Servidores MCP disponíveis para o Kiro neste workspace. |
| `.kiro/README.md`                    | Mapa das superfícies do Kiro e as regras de convivência delas com o restante do template. |
| `.github/copilot-instructions.md`   | Ponteiro do Copilot para o `AGENTS.md` — algumas superfícies do Copilot (ex.: code review no github.com) leem apenas este arquivo. |
| `.github/instructions/`             | Regras com escopo de arquivo (glob) para ferramentas que suportam esse formato. |

---

## Como usar este template

1. **Crie um repositório a partir do template** (botão *Use this template* no
   GitHub) ou clone e reinicie o histórico.
2. **Preencha o `AGENTS.md`.** Troque os placeholders (`<...>`) pela realidade do
   seu projeto: nome, stack, comandos, convenções.
3. **Peça a primeira spec de verdade:** *"cria a spec da `<ID>`"*. O molde vivo
   está em `.kiro/specs/PROJ-101-exemplo-historia/` e o procedimento em
   [`.kiro/steering/criar-spec.md`](.kiro/steering/criar-spec.md).
4. **Escreva suas skills** em `.ai/skills/` conforme os procedimentos do time
   forem se repetindo.
5. **Aponte seu agente para o repositório.** A maioria lê o `AGENTS.md`
   automaticamente; siga a documentação da sua ferramenta.

---

## Uma spec por work item — e por que não por épico

O **repositório é o global**; dentro dele, cada **work item** do rastreador que
for implementado aqui vira uma spec.

```
REPOSITÓRIO  ── global · vale para TODOS os work items
│   AGENTS.md · .ai/skills · .kiro/steering · .kiro/hooks · .github/instructions
│   (arquitetura, mapa de módulos, comandos, convenções)
│
├── .kiro/specs/PROJ-101-<slug>/     ← uma STORY
│   │   requirements.md ..... a história + critérios de aceite (EARS)
│   │   design.md ........... decisões técnicas (curto se não houver decisão)
│   │   tasks.md ............ as sub-tasks, com o ID do rastreador
│   │
│   └── implementada num branch → PR com spec + código juntos
│
├── .kiro/specs/PROJ-102-<slug>/     ← outra story, outro branch, outro PR
└── .kiro/specs/BUG-77-<slug>/       ← bug grande, mesma forma
```

**Por que não uma spec por épico?** Porque duas pessoas em stories diferentes do
mesmo épico editariam o mesmo `tasks.md`, em branches diferentes — conflito de
merge garantido a cada PR. Com uma spec por item, cada branch tem a sua pasta e
ninguém disputa arquivo.

**E o épico, quem costura?** O rastreador — é literalmente o que ele faz. Um
épico que atravessa backend e frontend gera **uma spec em cada repositório**,
cada uma com a sua fatia, ligadas pelo ID do épico. O contexto compartilhado
(regra de negócio, contrato acordado) vive na documentação de origem, linkada no
`requirements.md` de cada lado.

As regras normativas — permissões, critério de conclusão, contratos entre
aplicações — vivem no [`AGENTS.md`](AGENTS.md), que é o que os agentes leem.
Aqui fica só o mapa visual.

> **Por que este modelo e não outro?** O raciocínio completo, com as evidências
> da documentação do Kiro e as alternativas descartadas, está em
> [`POR-QUE-ESTE-MODELO.md`](POR-QUE-ESTE-MODELO.md).

---

## Uma spec, várias ferramentas

Uma dúvida natural: *"se eu usar Kiro e Copilot no mesmo projeto, vou ter que
mapear a demanda duas vezes?"* **Não.** A spec é escrita **uma vez só**, em
`.kiro/specs/<ID>-<slug>/` — e como spec é markdown puro, qualquer agente lê. O
que muda entre ferramentas é apenas *como cada uma chega até ela*:

| Ferramenta      | Como encontra a spec |
| --------------- | -------------------- |
| **Kiro**        | Nativamente — reconhece `.kiro/specs/` e oferece o fluxo de specs dele (executar tasks, marcar checkboxes) em cima *desses mesmos arquivos*. |
| **Copilot**     | Via `AGENTS.md` (VS Code) ou [`.github/copilot-instructions.md`](.github/copilot-instructions.md), que mandam ler a spec do item antes de codar. |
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

Na prática, o ciclo de uma story nova fica assim:

1. Você pega `PROJ-101` no rastreador e pede: *"cria a spec da PROJ-101"* → o
   agente busca o card, segue para a documentação do épico e gera
   `.kiro/specs/PROJ-101-<slug>/`.
2. Abre no **Kiro** → ele enxerga a spec e trabalha nela nativamente.
3. Acabou o limite de uso? Abre o **Copilot** → ele lê `AGENTS.md` +
   `HANDOFF.md` e continua **nos mesmos arquivos**, marcando as mesmas tasks.
4. Adotou **Claude Code** depois? Nada a configurar — ele lê o `AGENTS.md` e
   entra no mesmo fluxo.

Nada é mapeado duas vezes; o único dever de casa é o do handoff — quem encerra
a sessão atualiza `tasks.md` e `.ai/HANDOFF.md` para o próximo retomar.

---

## O fluxo de handoff entre ferramentas

Este é o coração do template. Times raramente usam uma única ferramenta o tempo
todo — cada uma tem forças diferentes, e o orçamento de tokens/uso de uma pode
acabar no meio de uma tarefa. O handoff garante que trocar de ferramenta (ou
apenas retomar amanhã) não custe o contexto.

O estado vive em [`.ai/HANDOFF.md`](.ai/HANDOFF.md), com três seções:

- **Feito** — o que foi concluído.
- **Decisões** — escolhas feitas e *por quê* (para ninguém rediscutir).
- **Próximos passos** — as próximas ações concretas, prontas para retomar.

### O ciclo

```
┌─────────────────────────────────────────────────────────────┐
│  Ferramenta / Sessão A                                       │
│                                                              │
│  1. Lê .ai/HANDOFF.md .......... (de onde paramos?)          │
│  2. Lê a spec do épico ......... (o quê / como)             │
│  3. Trabalha, marcando tasks.md conforme conclui            │
│  4. Antes de encerrar (ou no limite de tokens):             │
│     escreve Feito / Decisões / Próximos passos no HANDOFF   │
└───────────────────────────┬─────────────────────────────────┘
                            │  git commit + push
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Ferramenta / Sessão B  (outra ferramenta, ou o dia seguinte)│
│                                                              │
│  1. Lê .ai/HANDOFF.md .......... retoma sem perder contexto │
│  2. Continua de onde A parou                                │
│  ...                                                         │
└─────────────────────────────────────────────────────────────┘
```

Como tudo — spec, tasks e handoff — está versionado no Git, o próximo agente
retoma com o mesmo entendimento, independentemente de qual ferramenta seja.

> **Dica para repositórios de empresa:** no template, `.ai/HANDOFF.md` é commitado
> como exemplo didático. Em um projeto real, escolha conforme o alcance do handoff:
>
> - **Handoff pessoal, na mesma máquina** (ex.: alternar entre Copilot e Kiro ao
>   longo do dia) — mantenha-o fora do histórico compartilhado adicionando
>   `.ai/HANDOFF.md` ao exclude local (`.git/info/exclude`); o arquivo continua no
>   disco e o ciclo acima funciona sem o passo de commit.
> - **Handoff que cruza máquinas ou pessoas** — aí o arquivo precisa viajar, e é o
>   `git commit + push` do diagrama que carrega o bastão.

---

## Notação EARS (nas specs de requisitos)

Os requisitos usam **EARS** (Easy Approach to Requirements Syntax), que torna
critérios de aceite testáveis e sem ambiguidade. A tabela de padrões vive na
seção **"Notação EARS"** do [`AGENTS.md`](AGENTS.md) — a fonte que os agentes
leem. Veja o molde preenchível em
[`.kiro/specs/PROJ-101-exemplo-historia/requirements.md`](.kiro/specs/PROJ-101-exemplo-historia/requirements.md).

---
