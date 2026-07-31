# Automation

> Scripts pequenos, idempotentes e sem dependências externas (Node.js puro,
> só `fs`/`path`/`child_process`) que operacionalizam as regras do workspace.
> Nenhum requer instalação — rode com `node automation/<script>.js`.

## Setup (uma vez por clone)

Ative os git hooks deste repositório, para `.kiro/specs/` se manter
sincronizado sozinho após `pull`/`checkout` (sem precisar lembrar de rodar
nada manualmente):

```
git config core.hooksPath hooks
```

## O dia a dia — os dois comandos que você realmente usa

| Script | Quando usar |
| ------ | ----------- |
| [`start-story.js`](start-story.js) | **Ao começar a trabalhar numa história.** Localiza a pasta, atualiza o workspace (e o repo do app, se `local_path` estiver configurado), e imprime um briefing: aplicações, onde fica o código, conhecimento a consultar, playbook e — se estiver retomando — os "Próximos passos" do `handoff.md`. |
| [`finish-story.js`](finish-story.js) | **Ao terminar uma sessão de trabalho na história.** Confere sub-tasks pendentes e se o `handoff.md` foi preenchido, valida os links da documentação, gera um rascunho de descrição de PR a partir dos critérios de aceite, e — com confirmação — commita/pusha as mudanças **desta história** no workspace. |

```
node automation/start-story.js PROJ-101
node automation/finish-story.js PROJ-101
```

## Criação e manutenção da estrutura

| Script | O que faz |
| ------ | --------- |
| [`new-epic.js`](new-epic.js) | Cria um épico novo em `work/active/`, a partir do molde vivo em `work/active/PROJ-100-exemplo-epico/`. Já roda `sync-kiro.js` ao final. |
| [`new-story.js`](new-story.js) | Cria uma história nova dentro de um épico existente, a partir do molde vivo. Já roda `sync-kiro.js` ao final. |
| [`archive-epic.js`](archive-epic.js) | Move um épico de `work/active/` para `work/archive/` (confirma antes que todas as histórias estejam concluídas no Jira, e pergunta se algo deveria ser promovido para `knowledge/`/`governance/` antes de arquivar). Já roda `sync-kiro.js` ao final. |
| [`sync-kiro.js`](sync-kiro.js) | Gera a *view* flat em `.kiro/specs/` a partir do canônico em `work/active/` (ver [ADR-0001](../governance/decisions/ADR-0001-arquitetura-do-workspace.md)). Roda sozinho via git hook e nos scripts acima — raramente precisa ser chamado à mão. |
| [`validate-docs.js`](validate-docs.js) | Verifica links relativos quebrados em todos os `.md` do workspace. Chamado por `finish-story.js`; pode rodar isolado também. |
| [`build-index.js`](build-index.js) | Gera `.context/index.json` — um manifesto das aplicações, tópicos de conhecimento e trabalho ativo. Útil para automação futura; não faz parte do fluxo diário nesta escala de time. |

```
node automation/new-epic.js PROJ-200 checkout-v2 "Checkout v2"
node automation/new-story.js PROJ-200-checkout-v2 PROJ-201 pagamento-pix "Pagamento via Pix"
node automation/archive-epic.js PROJ-100-exemplo-epico
node automation/validate-docs.js
node automation/build-index.js
```

`.kiro/specs/` (a view gerada) e `.context/` (o índice/rascunhos gerados) não
são fonte de verdade — ambos podem ser apagados e regenerados a qualquer
momento, e já estão no `.gitignore`.

## `lib/`

[`lib/workspace.js`](lib/workspace.js) reúne os helpers compartilhados por
`start-story.js` e `finish-story.js` (localizar uma história, ler campos de
YAML simples). Não é um script executável.
