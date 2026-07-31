---
name: "exemplo-power"
displayName: "<Nome visível do power>"
description: "<Uma ou duas frases: que capacidade este power dá ao agente e em que tipo de tarefa ele deve ativar>"
keywords: ["<termo-gatilho>", "<termo-gatilho>", "<termo-gatilho>"]
author: "<autor ou time>"
---

# Power: `<nome do power>`

> Um **power** é um pacote instalável de capacidade para o Kiro: junta, em uma
> pasta, o *onboarding* (o que preparar antes de usar), *steering* sob demanda
> (workflows carregados só quando necessários) e, opcionalmente, servidores
> **MCP** (`mcp.json`). O Kiro ativa o power quando o pedido do usuário casa
> com a `description`/`keywords` do frontmatter — por isso elas precisam usar o
> vocabulário real de quem pede a tarefa.
>
> Este arquivo é um **molde**. Substitua os placeholders, apague as instruções
> em citação e:
>
> - **Instalação:** o Kiro **não** carrega `.kiro/powers/` automaticamente.
>   Versionar o power aqui serve para o time compartilhá-lo; cada pessoa
>   instala uma vez via *Powers panel → Add Custom Power* apontando para esta
>   pasta (ou importa do GitHub).
> - **Power × skill:** se o procedimento é portável entre ferramentas (só
>   texto), prefira uma skill em `.ai/skills/`. Faça um power quando precisar
>   do que só ele oferece: ativação por keyword, steering dinâmico e MCP
>   embutido.
> - **Estrutura simples × completa:** se tudo couber aqui (até ~500 linhas),
>   apague a pasta `steering/` e escreva os workflows neste arquivo. Se houver
>   workflows independentes, este arquivo vira um **roteador**: a tabela da
>   seção "Workflows" mapeia tarefa → arquivo em `steering/`.
> - Os nomes em `mcpServers` do frontmatter (se usar) devem bater com os do
>   [`mcp.json`](mcp.json) ao lado.

## Onboarding

> Passos que o agente executa na primeira ativação para deixar o ambiente
> pronto (instalar CLI, validar credenciais, checar versões). Remova se não
> houver preparo.

1. `<passo de preparação, ex.: verificar se a CLI X está instalada>`
2. `<passo de preparação>`

## Workflows

> Se o power for simples, escreva as instruções aqui mesmo. Se for complexo,
> use esta tabela como roteador para os arquivos de `steering/` — o Kiro
> carrega cada um sob demanda.

| Quando a tarefa for...       | Siga |
| ---------------------------- | ---- |
| `<tipo de tarefa>`           | [`steering/exemplo-workflow.md`](steering/exemplo-workflow.md) |

## Regras

> Duas ou três regras inegociáveis deste power. O que valer para o projeto
> inteiro pertence ao [`AGENTS.md`](../../../AGENTS.md) — referencie, não copie.

- `<regra do power>`
- As convenções do projeto continuam valendo: leia o `AGENTS.md`.
