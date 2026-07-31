# Automation

> Scripts pequenos, idempotentes e sem dependências externas (Node.js puro,
> só `fs`/`path`) que operacionalizam as regras do workspace. Nenhum requer
> instalação — rode com `node automation/<script>.js`.

## Scripts

| Script | O que faz |
| ------ | --------- |
| [`sync-kiro.js`](sync-kiro.js) | Gera a *view* flat em `.kiro/specs/` a partir do canônico em `work/active/` (ver [ADR-0001](../governance/decisions/ADR-0001-arquitetura-do-workspace.md)). Rode após criar/editar um épico ou história. |
| [`new-epic.js`](new-epic.js) | Cria um épico novo em `work/active/`, a partir do molde vivo em `work/active/PROJ-100-exemplo-epico/`. |
| [`new-story.js`](new-story.js) | Cria uma história nova dentro de um épico existente, a partir do molde vivo. |
| [`archive-epic.js`](archive-epic.js) | Move um épico de `work/active/` para `work/archive/` (confirme antes que todas as histórias estejam concluídas no Jira). |
| [`validate-docs.js`](validate-docs.js) | Verifica links relativos quebrados em todos os `.md` do workspace. |
| [`build-index.js`](build-index.js) | Gera `.context/index.json` — um manifesto das aplicações, tópicos de conhecimento e trabalho ativo, para uso de automação/IA. |

## Uso

```
node automation/new-epic.js PROJ-200 checkout-v2 "Checkout v2"
node automation/new-story.js PROJ-200-checkout-v2 PROJ-201 pagamento-pix "Pagamento via Pix"
node automation/sync-kiro.js
node automation/validate-docs.js
node automation/build-index.js
node automation/archive-epic.js PROJ-100-exemplo-epico
```

`.kiro/specs/` (a view gerada) e `.context/` (o índice gerado) não são fonte
de verdade — ambos podem ser apagados e regenerados a qualquer momento.
