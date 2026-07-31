# `.kiro/hooks/` — agent hooks do Kiro

> **Hooks são automações dirigidas a eventos**: quando algo acontece (um
> arquivo é salvo, o agente vai usar uma ferramenta, o turno termina), o Kiro
> executa uma ação — um comando de shell ou um prompt para o agente. Cada hook
> é um arquivo **JSON** nesta pasta; como JSON não aceita comentários, este
> README é o `.md` explicativo dos moldes.
>
> Os dois moldes desta pasta vêm com `"enabled": false` de propósito: ajuste o
> gatilho/ação para o seu projeto e habilite conscientemente.

## Anatomia de um hook

```json
{
  "version": "v1",
  "hooks": [
    {
      "name": "nome-do-hook",
      "description": "o que ele faz e por quê",
      "trigger": "PostFileSave",
      "matcher": "\\.ts$",
      "action": { "type": "command", "command": "npm run lint" },
      "timeout": 60,
      "enabled": true
    }
  ]
}
```

| Campo         | Obrigatório | O que é |
| ------------- | ----------- | ------- |
| `name`        | sim | Identificador do hook. |
| `description` | não | Documentação — capriche, é o que aparece na UI. |
| `trigger`     | sim | O evento que dispara (tabela abaixo). |
| `matcher`     | não | Regex que filtra **caminho de arquivo** (gatilhos de arquivo) ou **nome de ferramenta** (`PreToolUse`/`PostToolUse`, ex.: `@mcp.*sql.*`). |
| `action`      | sim | `{"type": "command", "command": "..."}` ou `{"type": "agent", "prompt": "..."}`. |
| `timeout`     | não | Segundos para ações de comando (padrão 60; `0` desliga). |
| `enabled`     | não | Liga/desliga sem apagar o arquivo. |

## Gatilhos disponíveis

| `trigger`          | Dispara quando... |
| ------------------ | ----------------- |
| `PostFileCreate`   | um arquivo casando o `matcher` é criado. |
| `PostFileSave`     | um arquivo casando o `matcher` é salvo. |
| `PostFileDelete`   | um arquivo casando o `matcher` é apagado. |
| `PreToolUse`       | o agente **vai** invocar uma ferramenta (pode bloquear a invocação). |
| `PostToolUse`      | o agente acabou de invocar uma ferramenta. |
| `UserPromptSubmit` | o usuário envia um prompt (pode bloquear o envio). |
| `SessionStart`     | uma sessão começa. |
| `Stop`             | o agente termina o turno. |
| `PreTaskExec` / `PostTaskExec` | uma task de spec entra em execução / é concluída. |

## Comando × agente — quando usar cada ação

- **`command`** roda um shell local: é rápido, determinístico e **não consome
  créditos**. O código de saída importa: com saída `0`, o stdout entra no
  contexto do agente; com saída ≠ 0, o stderr vai ao agente como erro — e, em
  `PreToolUse`/`UserPromptSubmit`, **bloqueia** a ação. É assim que se fazem
  guard rails (ex.: impedir edição de arquivo gerado).
- **`agent`** manda um prompt em linguagem natural e **dispara um loop de
  agente** (consome créditos). Use para tarefas que dependem de julgamento —
  ex.: manter o `.ai/HANDOFF.md` do template em dia, como no molde
  [`exemplo-hook-agente.json`](exemplo-hook-agente.json).

## Regras deste template

1. Hooks **automatizam** as regras do [`AGENTS.md`](../../AGENTS.md) — não as
   substituem nem contradizem. A regra continua escrita lá; o hook só cobra.
2. Comandos de hook rodam na máquina de quem abriu o workspace: prefira
   comandos do próprio projeto (lint, testes) e evite depender de shell
   específico se o time é misto (Windows/macOS/Linux).
3. Um arquivo por hook, nomeado pelo efeito (ex.: `lint-ao-salvar.json`).
