# ADR-0003 — Enxugamento operacional: poda de artefatos, mapa físico do código e contexto resolvido

**Status:** aceito
**Data:** 2026-08-01
**Supersede parcialmente:** [ADR-0001](ADR-0001-arquitetura-do-workspace.md),
na parte em que lista `agents/` e `prompts/` entre as pastas canônicas de topo,
e `.cursor/` entre os adapters.
**Contexto de origem:** revisão crítica do workspace por dois modelos
independentes, com foco em custo de tokens, simplicidade e experiência diária,
para um time de **6 engenheiros, 5 aplicações backend e 1 frontend**, usando
**apenas Kiro e GitHub Copilot**.

## Contexto

O workspace tinha objetivos corretos (separar descoberta de execução, reduzir
tokens, ser independente de ferramenta), mas acumulou artefatos que não pagam o
próprio custo nesta escala — e deixou sem resposta os problemas que aparecem no
uso diário.

Medições que motivaram a decisão:

| Item | Antes |
| ---- | ----- |
| `AGENTS.md` (carregado em toda sessão) | 22,4 KB |
| Total fixo por sessão (`AGENTS.md` + `workspace.yaml` + steering) | 28,4 KB ≈ 7–8k tokens |
| `agents/` (4 personas, nunca alcançadas automaticamente por Kiro/Copilot) | 6,9 KB |

Os problemas não tratados eram concretos: o workspace sabia **qual** aplicação,
mas não **onde o código mora**; itens sem épico (bug, spike, dívida) não cabiam
na estrutura; sub-tasks não eram endereçáveis por ID; e `finish-story.js`
travava quando outra pessoa ainda tinha sub-tasks abertas no mesmo item.

## Decisão

1. **Poda dos artefatos que não são usados semanalmente.** Removidos
   `agents/`, `prompts/`, `.cursor/`, `automation/build-index.js` (com
   `.context/index.json`) e `templates/bug-report.md`. Critério aplicado:
   *isto é tocado por alguém do time numa semana típica?*

2. **Mapa físico do código em `application.yaml`.** Novos campos `code_map:`
   (entrypoint, módulos, testes, migrations) e `commands:` (build, test, lint).
   É o que elimina o maior custo recorrente — a redescoberta da estrutura do
   repositório a cada sessão. Teto de ~15 linhas por aplicação: só caminhos que
   alguém teria que procurar.

3. **`.context/resolved-context.yaml` como cache regerado.**
   `start-story.js` passa a gravar o contexto já resolvido (pasta do item,
   sub-task em foco, playbook, ordem de leitura, apps com `local_path`/
   `code_map`/`commands`, conhecimento, próximos passos). A IA lê 1 arquivo em
   vez de resolver um grafo de 6. É **cache, não índice**: sempre regerado,
   nunca versionado, com o invariante *nunca leia um resolved-context que você
   não acabou de gerar*.

4. **Work item avulso é cidadão normal.** Uma pasta com `story.yaml` direto em
   `work/active/` é um item sem épico. A distinção épico/item é feita pela
   presença de `epic.yaml` vs `story.yaml`, não por diretório.

5. **Sub-task endereçável por ID.** `start-story.js <ID-da-sub-task>` resolve
   procurando o ID dentro dos `tasks.md` e foca a sessão naquela sub-task e na
   aplicação dela. A sub-task continua sendo uma linha de checklist.

6. **Sessão escopada por aplicação.** `finish-story.js <ID> [--app <id>]` só
   bloqueia por sub-tasks da aplicação em escopo; as demais são informação.
   Formalizados **três níveis de conclusão** (sub-task, sessão, work item), com
   o DoD do workspace terminando no **PR**.

7. **`AGENTS.md` contém apenas o que vale em toda sessão.** O conteúdo de
   Etapa 1 (destilar Confluence/Jira, tipos de work item, notação EARS, níveis
   de demanda) foi para [`work/README.md`](../../work/README.md). Além do custo
   de tokens, uma lista de regras de 22 KB piora a aderência do modelo a cada
   regra individual.

8. **Ownership por gatilho, não por nome.** Campo `last_verified:` em
   `application.yaml`, com aviso do `start-story.js` após 90 dias; nascimento
   de tópico de `knowledge/` na 3ª repetição e **morte** após 6 meses sem
   referência.

9. **Contratos: verdade no repositório produtor.** O workspace guarda o
   **mapa** (`applications/<id>/integrations.md`) e o **acordo** do épico
   (`design.md`), nunca uma cópia do contrato.

10. **Conhecimento não é versionado por item.** Uma spec aponta sempre para o
    conhecimento **atual**; o snapshot histórico já é dado pelo Git.

11. **Critério Markdown vs YAML: consulta vs raciocínio.** YAML para fatos que
    o agente procura (`application.yaml`, `story.yaml`, `epic.yaml`,
    `resolved-context.yaml`); Markdown para conteúdo que ele lê para raciocinar
    (`requirements.md`, `design.md`, `handoff.md`, `PLAYBOOK.md`, `knowledge/`,
    ADRs).

## Alternativas consideradas

- **Converter `knowledge/`, `playbooks/` e as docs de `applications/` para
  YAML** (recomendação principal de uma das revisões) — descartada. Para a
  mesma informação, YAML custa **igual ou mais** que Markdown (aspas,
  indentação, repetição de chave); o ganho real vem de *converter prosa em
  fato*, não da sintaxe. Um playbook em YAML vira uma lista de strings longas:
  Markdown com sintaxe extra e pior legibilidade para quem mantém.

- **Separar `work/active/epics/` e `work/active/standalone/`** — descartada:
  cria uma decisão a tomar ("onde isto vai?") sem gerar informação nova. A
  presença de `epic.yaml`/`story.yaml` já responde.

- **Tornar sub-task uma entidade de primeira classe (pasta ou arquivo
  próprio)** — descartada: multiplicaria o número de arquivos por 3–5 pela
  menor unidade de trabalho. O problema real era **endereçabilidade**, resolvido
  pela decisão 5 com ~10 linhas de script.

- **Manter `agents/` "porque deixa a arquitetura organizada"** — descartada:
  organização aparente não é benefício. Um artefato que ninguém lê e que pode
  contradizer outro que é lido tem valor negativo. O conteúdo aproveitável
  (checklist de revisão) migra para o passo do playbook onde é alcançado.

- **Snapshot/pinning do conhecimento por story** — descartada (decisão 10):
  preservaria a decisão errada com fidelidade, e Git já resolve o caso
  histórico.

- **`contracts/` dentro do épico** — descartada: cria uma terceira cópia do
  contrato, dentro de uma pasta que é arquivada quando o épico fecha.

- **Dono nominal por pasta de conhecimento** — descartada: com 6 pessoas, o
  dono nominal não tem como saber que a doc ficou errada. Gatilho no fluxo
  funciona; agenda não.

- **Gerar um `.code-workspace` multi-root por aplicação** — adiada. O benefício
  depende de como o Kiro resolve contexto com dois roots abertos, o que ainda
  não foi verificado. Vale um experimento antes de virar mecanismo.

## Consequências

- O custo fixo por sessão cai de ~28 KB para ~12 KB, e a sessão de
  implementação passa a ler um `resolved-context.yaml` no lugar de seis
  arquivos.
- A superfície do workspace encolhe em 5 artefatos, todos sem uso semanal.
- `application.yaml` fica maior e vira o arquivo mais importante do workspace —
  e o mais sujeito a desatualizar. Mitigação: erro de caminho falha alto e na
  hora, e `last_verified:` cobra revisão de quem está com o contexto na cabeça.
- `.context/` deixa de ser opcional: sem rodar `start-story.js`, o agente cai
  no caminho manual (mais caro, mas documentado no `AGENTS.md`).
- Fica um débito conhecido: a hipótese de que dividir o `AGENTS.md` reduz
  tokens **não foi medida** nas duas ferramentas. A decisão se sustenta pelo
  argumento de aderência mesmo que a economia seja menor que a estimada.
