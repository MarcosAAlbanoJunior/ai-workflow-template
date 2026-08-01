# Automation

> Scripts pequenos, idempotentes e sem dependências externas (Node.js puro,
> só `fs`/`path`/`child_process`) que operacionalizam as regras do workspace.
> Nenhum requer instalação — rode com `node automation/<script>.js`.

## Setup (uma vez por clone)

```
git config core.hooksPath hooks
```

Ativa a sincronização automática de `.kiro/specs/` após `pull`/`checkout`.

## O dia a dia — os dois comandos que você realmente usa

| Script | Quando usar |
| ------ | ----------- |
| [`start-story.js`](start-story.js) | **Ao começar a trabalhar.** Aceita o ID de um work item **ou de uma sub-task**. Localiza a pasta, atualiza workspace e repo do app, imprime o briefing e **grava `.context/resolved-context.yaml`** com todo o contexto já resolvido. |
| [`finish-story.js`](finish-story.js) | **Ao encerrar a sessão.** Confere as sub-tasks **do seu escopo**, o handoff e os links da doc; gera um rascunho de PR; commita/pusha o workspace. |

```
node automation/start-story.js PROJ-101          # work item
node automation/start-story.js PROJ-105          # sub-task dentro dele
node automation/finish-story.js PROJ-101 --app payments-api
```

### O contexto resolvido

`start-story.js` grava `.context/resolved-context.yaml`: pasta do item,
sub-task em foco, playbook, ordem de leitura, aplicações com `local_path`,
`code_map` e `commands`, tópicos de conhecimento e os próximos passos do
handoff. **A IA lê esse arquivo em vez de resolver o grafo** — 1 leitura no
lugar de 6.

Ele é um **cache**: sempre regerado, nunca versionado. A regra para os agentes
é *nunca leia um `resolved-context.yaml` que você não acabou de gerar* — o que
torna a invalidação impossível por construção, sem TTL nem hash.

### Escopo da sessão (`--app`)

Quando duas pessoas trabalham no mesmo item (uma sub-task de back, outra de
front), `finish-story.js` só bloqueia por sub-tasks **da sua aplicação**. As
demais são listadas como informação. O escopo vem de `--app <id>` ou é
inferido quando você passou o ID de uma sub-task.

**Encerrar a sessão ≠ concluir o item.** O critério de conclusão está em
[`governance/standards/modelo-operacional.md`](../governance/standards/modelo-operacional.md).

## Criação e manutenção da estrutura

| Script | O que faz |
| ------ | --------- |
| [`new-epic.js`](new-epic.js) | Cria um épico novo em `work/active/`, a partir do molde vivo. Já roda `sync-kiro.js`. |
| [`new-story.js`](new-story.js) | Cria um work item dentro de um épico existente. Já roda `sync-kiro.js`. |
| [`archive-epic.js`](archive-epic.js) | Move um épico para `work/archive/` — e pergunta o que deveria ser promovido para `knowledge/`/`governance/` antes. **É o único gatilho de curadoria do modelo; responda de verdade.** |
| [`sync-kiro.js`](sync-kiro.js) | Gera a *view* flat em `.kiro/specs/` a partir de `work/active/` (ver [ADR-0001](../governance/decisions/ADR-0001-arquitetura-do-workspace.md)). Roda sozinho via git hook. |
| [`validate-docs.js`](validate-docs.js) | Verifica links relativos quebrados nos `.md`. Chamado por `finish-story.js`. |

```
node automation/new-epic.js PROJ-200 checkout-v2 "Checkout v2"
node automation/new-story.js PROJ-200-checkout-v2 PROJ-201 pagamento-pix "Pagamento via Pix"
node automation/archive-epic.js PROJ-100-exemplo-epico
node automation/validate-docs.js
```

`.kiro/specs/` e `.context/` não são fonte de verdade — podem ser apagados e
regenerados a qualquer momento, e já estão no `.gitignore`.

## `lib/`

[`lib/workspace.js`](lib/workspace.js) reúne os helpers compartilhados:
localizar um work item por ID (pasta **ou** sub-task, com épico ou avulso),
interpretar as linhas do `tasks.md` e ler os campos de `application.yaml`
(incluindo `code_map` e `commands`). Não é executável.
