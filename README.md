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
├── .agents/
│   └── skills/
│       └── novo-caso-de-uso/
│           └── SKILL.md               # skill portável (convenção aberta Agent Skills)
├── ai/
│   ├── HANDOFF.md                     # estado da sessão para troca de ferramenta/sessão
│   └── prompts/
│       └── revisao-de-codigo.md       # prompt reutilizável de exemplo
├── .kiro/
│   ├── steering/
│   │   └── stack.md                   # orientação específica de ferramenta (opcional)
│   └── specs/
│       └── gestao-de-pedidos/         # spec de exemplo
│           ├── requirements.md        # notação EARS
│           ├── design.md
│           └── tasks.md
└── .github/
    └── instructions/
        └── testes.instructions.md     # regra com glob específica de ferramenta
```

### Papel de cada peça

| Arquivo / pasta                     | Papel |
| ----------------------------------- | ----- |
| `AGENTS.md`                         | **A fonte de verdade.** Stack, arquitetura, convenções, e as regras de spec e handoff. Comece por aqui. |
| `.kiro/specs/<feature>/`            | Uma spec por feature: `requirements.md` (o quê/por quê, em EARS), `design.md` (como) e `tasks.md` (passos). |
| `.agents/skills/<skill>/SKILL.md`   | Procedimentos reutilizáveis que qualquer agente pode carregar sob demanda. |
| `ai/HANDOFF.md`                      | O bastão de revezamento entre ferramentas/sessões (veja abaixo). |
| `ai/prompts/`                        | Prompts recorrentes do projeto, para reúso literal. |
| `.kiro/steering/`                    | Orientações que só uma ferramenta específica lê. Deve referenciar o `AGENTS.md`, nunca duplicá-lo. |
| `.github/instructions/`             | Regras com escopo de arquivo (glob) para ferramentas que suportam esse formato. |

---

## Como usar este template

1. **Crie um repositório a partir do template** (botão *Use this template* no
   GitHub) ou clone e reinicie o histórico.
2. **Preencha o `AGENTS.md`.** Troque os placeholders (`<...>`) pela realidade do
   seu projeto: nome, stack, comandos, convenções.
3. **Adapte ou remova a spec de exemplo** em `.kiro/specs/gestao-de-pedidos/` e
   crie a spec da sua primeira feature de verdade.
4. **Escreva suas skills** em `.agents/skills/` conforme os procedimentos do time
   forem se repetindo.
5. **Aponte seu agente para o repositório.** A maioria lê o `AGENTS.md`
   automaticamente; siga a documentação da sua ferramenta.

---

## O fluxo de handoff entre ferramentas

Este é o coração do template. Times raramente usam uma única ferramenta o tempo
todo — cada uma tem forças diferentes, e o orçamento de tokens/uso de uma pode
acabar no meio de uma tarefa. O handoff garante que trocar de ferramenta (ou
apenas retomar amanhã) não custe o contexto.

O estado vive em [`ai/HANDOFF.md`](ai/HANDOFF.md), com três seções:

- **Feito** — o que foi concluído.
- **Decisões** — escolhas feitas e *por quê* (para ninguém rediscutir).
- **Próximos passos** — as próximas ações concretas, prontas para retomar.

### O ciclo

```
┌─────────────────────────────────────────────────────────────┐
│  Ferramenta / Sessão A                                       │
│                                                              │
│  1. Lê ai/HANDOFF.md ........... (de onde paramos?)          │
│  2. Lê a spec da feature ....... (o quê / como)             │
│  3. Trabalha, marcando tasks.md conforme conclui            │
│  4. Antes de encerrar (ou no limite de tokens):             │
│     escreve Feito / Decisões / Próximos passos no HANDOFF   │
└───────────────────────────┬─────────────────────────────────┘
                            │  git commit + push
                            ▼
┌─────────────────────────────────────────────────────────────┐
│  Ferramenta / Sessão B  (outra ferramenta, ou o dia seguinte)│
│                                                              │
│  1. Lê ai/HANDOFF.md ........... retoma sem perder contexto │
│  2. Continua de onde A parou                                │
│  ...                                                         │
└─────────────────────────────────────────────────────────────┘
```

Como tudo — spec, tasks e handoff — está versionado no Git, o próximo agente
retoma com o mesmo entendimento, independentemente de qual ferramenta seja.

> **Dica para repositórios de empresa:** no template, `ai/HANDOFF.md` é commitado
> como exemplo didático. Em um projeto real, o handoff costuma ser pessoal e de
> curta duração — considere mantê-lo fora do versionamento compartilhado (por
> exemplo em `.git/info/exclude` local) para não poluir o histórico do time.

---

## Notação EARS (nas specs de requisitos)

Os requisitos usam **EARS** (Easy Approach to Requirements Syntax), que torna
critérios de aceite testáveis e sem ambiguidade. Os padrões:

| Padrão        | Forma                                                       |
| ------------- | ---------------------------------------------------------- |
| Ubíquo        | `O sistema DEVE <resposta>.`                               |
| Dirigido a evento | `QUANDO <gatilho>, o sistema DEVE <resposta>.`         |
| Dirigido a estado | `ENQUANTO <estado>, o sistema DEVE <resposta>.`        |
| Indesejado    | `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.`|
| Opcional      | `ONDE <feature presente>, o sistema DEVE <resposta>.`      |

Veja o exemplo em
[`.kiro/specs/gestao-de-pedidos/requirements.md`](.kiro/specs/gestao-de-pedidos/requirements.md).

---
