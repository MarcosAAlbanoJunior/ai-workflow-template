# `.kiro/` — superfícies nativas do Kiro

> Esta pasta concentra tudo que o **Kiro** lê ou executa nativamente. O conteúdo
> segue a regra do template: o que vale para o projeto inteiro vive no
> [`AGENTS.md`](../AGENTS.md); o que está aqui **referencia, restringe ou
> automatiza** — nunca duplica.

| Pasta / arquivo      | O que o Kiro faz com ela | Molde |
| -------------------- | ------------------------ | ----- |
| `specs/`             | Fluxo nativo de specs: reconhece `requirements.md` / `design.md` / `tasks.md`, executa tasks e marca checkboxes. **Uma pasta por work item** (`<ID>-<slug>`), não por épico. É a cópia canônica — os outros agentes leem os mesmos arquivos via `AGENTS.md`. | [`specs/PROJ-101-exemplo-historia/`](specs/PROJ-101-exemplo-historia/) |
| `steering/`          | Orientações carregadas no contexto do agente. O frontmatter `inclusion` controla **quando**: `always` (sempre), `fileMatch` (só ao mexer em arquivos do glob), `manual` (só quando citado com `#nome`) ou `auto` (entra sozinho quando o pedido casa com a `description`). | [`steering/stack.md`](steering/stack.md), [`steering/exemplo-por-arquivo.md`](steering/exemplo-por-arquivo.md), [`steering/exemplo-manual.md`](steering/exemplo-manual.md), [`steering/criar-spec.md`](steering/criar-spec.md) |
| `hooks/`             | **Agent hooks**: automações disparadas por eventos (salvar arquivo, antes/depois de uma ferramenta, fim do turno, task de spec). Arquivos JSON — como JSON não aceita comentários, a explicação vive no [`hooks/README.md`](hooks/README.md). | [`hooks/exemplo-hook-agente.json`](hooks/exemplo-hook-agente.json), [`hooks/exemplo-hook-comando.json`](hooks/exemplo-hook-comando.json) |
| `powers/`            | **Powers**: pacotes instaláveis de capacidade (onboarding + steering sob demanda + servidores MCP). O Kiro **não** carrega esta pasta sozinho — versione o power aqui e instale via *Powers panel → Add Custom Power*. | [`powers/exemplo-power/`](powers/exemplo-power/) |
| `settings/mcp.json`  | Servidores **MCP** disponíveis para o Kiro neste workspace (há também um global em `~/.kiro/settings/mcp.json`; o do workspace tem precedência). Molde comentado abaixo. | [`settings/mcp.json`](settings/mcp.json) |

---

## Regras de convivência com o resto do template

1. **Steering aponta, não copia.** Qualquer regra completa pertence ao
   `AGENTS.md`; steering guarda só o lembrete e o gatilho de inclusão. A
   exceção é o **procedimento** que só é usado de vez em quando (ex.:
   [`criar-spec.md`](steering/criar-spec.md)): ele mora em steering justamente
   para **não** ocupar contexto nas sessões de implementação.
2. **Cuidado com o "Generate Steering Docs".** O Kiro oferece gerar
   `product.md`, `tech.md` e `structure.md` automaticamente — nesse projeto isso
   duplicaria o `AGENTS.md`. Se gerar, reduza-os a ponteiros (como o
   [`steering/stack.md`](steering/stack.md)).
3. **Hooks de exemplo vêm desabilitados** (`"enabled": false`). Leia o
   [`hooks/README.md`](hooks/README.md), ajuste e habilite conscientemente —
   hooks com ação de agente disparam um loop de agente (consomem créditos).
4. **Skill × Power:** um procedimento portável entre ferramentas é uma *skill*
   (`.ai/skills/`); um pacote que só faz sentido no Kiro (porque junta steering
   dinâmico + MCP + onboarding) é um *power*. Na dúvida, comece como skill.

## `settings/mcp.json` — notas do molde

O arquivo é JSON puro, então as instruções ficam aqui:

- `mcpServers.<nome>` — um bloco por servidor. Troque o exemplo pelo servidor
  real (ex.: `command: "uvx"` ou `"npx"`, `args` com o pacote do servidor).
- `env` — variáveis de ambiente; **nunca** commite segredos, use variáveis da
  máquina (`"${MINHA_VAR}"`).
- `disabled: true` — o molde vem desligado de propósito; mude para `false`
  quando configurar um servidor de verdade.
- `autoApprove` — lista de nomes de ferramentas do servidor que dispensam
  confirmação. Comece vazia e adicione só as comprovadamente seguras.
