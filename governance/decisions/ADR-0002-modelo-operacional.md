# ADR-0002 — Modelo operacional: fontes de verdade, permissões da IA e work items tipados

**Status:** aceito
**Data:** 2026-08-01
**Contexto de origem:** definição do modelo operacional do workspace, feita
depois que a arquitetura ([ADR-0001](ADR-0001-arquitetura-do-workspace.md))
foi considerada madura o suficiente. O objetivo não era reorganizar nada, e
sim tornar explícito **como** a estrutura existente deve ser usada de forma
consistente por pessoas e agentes de IA.

## Contexto

A arquitetura definia onde cada artefato mora, mas deixava três perguntas em
aberto, cada uma com potencial de erodir o workspace com o uso diário:

1. **Duplicação de informação.** Com Confluence, Jira, workspace e código no
   mesmo fluxo, nada impedia que requisitos, status e design fossem escritos
   em dois ou três lugares — e divergissem.
2. **Autoridade da IA.** As regras existentes eram claras sobre commit/push no
   repositório de código, mas silenciosas sobre Jira, Confluence, camadas
   permanentes do workspace e operações de Git além de commit.
3. **Trabalho que não é história.** A estrutura falava de épico → história →
   sub-task, enquanto o time também lida com bugs, spikes, improvements,
   dívida técnica e investigações — sem lugar definido.

Dimensionamento assumido: **um time, ~5 desenvolvedores, ~5 aplicações**, com
crescimento de algumas unidades. Toda decisão abaixo aplica YAGNI para esse
tamanho.

## Decisão

1. **Cada informação tem exatamente um dono, e os demais linkam.**
   Confluence = intenção; Jira = fluxo (status, responsável, sprint);
   `work/active/` = contrato de execução; `applications/`, `knowledge/`,
   `governance/` = conhecimento durável; repositório de código = comportamento
   real; Git = histórico. A tabela completa está em
   [`governance/standards/modelo-operacional.md`](../standards/modelo-operacional.md).

2. **O fluxo oficial da informação tem volta.** Além de
   Confluence → Jira → Workspace → Código, ficam definidos o retorno de
   aprendizado para `knowledge/`/`governance/` (no fechamento do épico, via
   `archive-epic.js`) e a correção excepcional de volta ao Confluence, sempre
   feita por humano.

3. **A IA nunca publica.** Fica formalizada uma matriz de permissões por
   recurso em `AGENTS.md`, ancorada em três limites: sem `push` no repositório
   de código, sem transição de status no Jira, sem escrita no Confluence.
   Escrita autônoma da IA existe apenas no item de trabalho ativo e no código
   das aplicações que esse item declara.

4. **O conceito de Work Item é adotado como vocabulário e um campo `type:`,
   não como nova estrutura.** A pasta de item já era genérica; o que faltava
   era nomear o tipo. `story.yaml` mantém o nome, e ganha `type:` com o enum
   `epic | story | task | subtask | bug | spike | improvement |
   technical-debt`. O tipo determina o playbook padrão e o formato esperado do
   `requirements.md`.

5. **Nem todo item de trabalho vira pasta.** Um item só ganha pasta em
   `work/active/` se atender ao menos um critério (mais de uma sessão, mais de
   uma aplicação, critérios de aceite que não cabem no ticket, decisão de
   design a registrar, ou necessidade de handoff). Itens menores são
   trabalhados direto do ticket do Jira com o playbook do tipo. Sub-tasks
   nunca viram pasta.

6. **O algoritmo de carregamento de contexto é resolução de grafo, não
   varredura.** A partir do ID do item, o agente segue os ponteiros de
   `story.yaml`/`epic.yaml`/`application.yaml` e para. Formalizado em
   `AGENTS.md`, com uma lista explícita do que **não** carregar.

7. **A divisão documental é normativa para agentes vs. doutrina para
   humanos.** `AGENTS.md` hospeda o que o agente precisa em toda sessão
   (permissões, algoritmo de contexto); `governance/standards/modelo-operacional.md`
   hospeda fontes de verdade, fluxos e tipos de item. Nenhuma regra nos dois.

## Alternativas consideradas

- **Renomear `story.yaml` → `item.yaml` e `new-story.js` → `new-item.js`**,
  para refletir o conceito genérico de Work Item — descartada: o ganho é
  cosmético e o custo é real (quebra `automation/lib/workspace.js`,
  `sync-kiro.js`, a view do Kiro, os moldes e os links da documentação). O
  campo `type:` entrega o mesmo valor operacional a custo próximo de zero.

- **Criar diretórios por tipo (`work/bugs/`, `work/spikes/`)** — descartada:
  tipo é atributo de um item, não um lugar. Separar por pasta romperia a
  relação épico → filhos, que é a que realmente organiza o trabalho.

- **Exigir pasta em `work/active/` para todo item do Jira** — descartada por
  YAGNI: infla o hot path e o Kiro com specs de cinco linhas, e cria trabalho
  manual que não paga por si. Daí o limiar da decisão 5.

- **Espelhar status/responsável do Jira nos `.yaml` para poupar chamadas MCP**
  — descartada: cria uma segunda verdade que diverge no mesmo dia. O custo de
  uma consulta MCP por sessão é irrelevante.

- **Dar à IA permissão de escrita no Jira (transições, atribuições)** —
  descartada para este time: economiza segundos e arrisca poluir o sistema
  compartilhado que governa o fluxo de todos. Comentário no ticket permanece
  possível, mas apenas sob pedido explícito do dev.

- **Um playbook por tipo de work item (8 playbooks)** — descartada: os três
  existentes (`implement-feature`, `bug-fix`, `refactor`) cobrem todos os tipos
  hoje. `playbooks/investigation/` nasce quando o time fizer o terceiro spike,
  não antes.

## Consequências

- O workspace passa a ter uma resposta única e citável para "onde isso mora?"
  e "a IA pode fazer isso?" — as duas perguntas que mais geram inconsistência
  entre pessoas diferentes usando ferramentas diferentes.
- A superfície de escrita autônoma da IA fica pequena e auditável: um item de
  trabalho e o working tree dos apps declarados nele.
- Custo: `story.yaml` ganha um campo, e quem cria specs precisa conhecer o
  limiar de §5.2 do modelo operacional. Nenhuma automação existente muda.
- Itens abaixo do limiar não deixam rastro no workspace — é intencional, mas
  significa que o Jira é o único registro deles. Aceitável porque o Jira já é
  a fonte de verdade do fluxo.
- `governance/standards/` deixa de estar vazio e ganha seu primeiro padrão,
  estabelecendo o precedente de onde documentos desse tipo moram.
