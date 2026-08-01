# AGENTS.md

> **Fonte única de verdade para agentes de IA que trabalham neste repositório.**
> Lido nativamente pelas ferramentas orientadas a specs/agentes. O que é
> específico de uma ferramenta vive em outro lugar e **referencia** este
> arquivo — nunca duplique regras.
>
> Este arquivo é carregado em **toda** sessão: mantenha-o curto e concreto.
> Procedimentos usados de vez em quando (ex.: criar uma spec) vivem em
> [`.kiro/steering/`](.kiro/steering/) com carregamento sob demanda.
>
> Este é um **template**: substitua os blocos `> Descreva aqui...` e os
> placeholders `<...>` pela realidade do seu projeto.

---

## Projeto

> O essencial para alguém (humano ou agente) entender o projeto em um minuto.

- **Nome:** `<nome-da-aplicação>`
- **O que faz:** `<uma ou duas frases>`
- **Stack:** `<linguagem, framework, banco>`
- **Rastreador:** `<ex.: Jira, projeto XPTO>` · **Documentação:** `<link do espaço no Confluence>`

---

## Arquitetura

> Como o código é organizado e por quê: camadas/módulos e a regra de dependência
> entre eles.

```
<esboço da estrutura de pastas/módulos>
```

### Mapa de módulos

> **Preencha isto.** É o que impede um agente de gastar contexto redescobrindo a
> estrutura do repositório com `ls`/`find`/`grep` a cada sessão. Liste só o que
> alguém teria que **procurar** — se o caminho é óbvio, não entra.

| O quê | Onde |
| ----- | ---- |
| Entrypoint | `<ex.: src/main/java/com/acme/App.java>` |
| `<módulo — ex.: api>` | `<caminho>` |
| `<módulo — ex.: domínio>` | `<caminho>` |
| `<módulo — ex.: infra>` | `<caminho>` |
| Testes | `<caminho>` |
| Migrações de banco | `<caminho>` |

**Regra para o agente:** consulte esta tabela antes de varrer o repositório.
Caminho errado aqui é bug — avise em vez de sair procurando.

---

## Specs — como o trabalho é definido e construído

Cada **work item** do rastreador (story, task, bug grande, spike) que será
implementado aqui tem uma spec em `.kiro/specs/<ID>-<slug>/`:

- `requirements.md` — **o quê e por quê** (a história + critérios de aceite em EARS).
- `design.md` — **como** (decisões técnicas). Curto quando não há decisão real.
- `tasks.md` — **passos** (as sub-tasks, com o ID do rastreador em cada uma).

**Uma spec por work item, não por épico.** Duas pessoas em stories diferentes do
mesmo épico trabalham em pastas diferentes — sem disputa pelo mesmo `tasks.md`.
O épico é costurado pelo rastreador, que é o índice natural dele.

**Só o que é implementado aqui.** Um épico que atravessa backend e frontend gera
uma spec **em cada repositório**, cada uma com a sua fatia.

**Regras para todo agente:**

1. **Leia a spec antes de escrever código:** `requirements.md` → `design.md` →
   `tasks.md`.
2. **Implemente contra as sub-tasks**, uma por vez, na ordem.
3. **Mantenha o `tasks.md` atualizado.** Ao concluir, marque `- [x]`. Trabalho
   novo vira sub-task nova.
4. **A spec é o contrato.** Se a realidade divergir, atualize a spec na mesma
   mudança — ela vai no mesmo PR que o código, então o revisor vê as duas.
5. **Nunca copie status, responsável ou sprint** para dentro dos `.md`. Isso é
   do rastreador; a spec guarda conteúdo, não fluxo.

**Para criar uma spec nova**, peça: *"cria a spec da `<ID>`"*. O procedimento
completo (buscar o card, seguir para a documentação, destilar) está em
[`.kiro/steering/criar-spec.md`](.kiro/steering/criar-spec.md) e é carregado sob
demanda — não ocupa contexto nas sessões de implementação.

### Notação EARS — critérios de aceite

| Padrão | Forma |
| ------ | ----- |
| Ubíquo | `O sistema DEVE <resposta>.` |
| Dirigido a evento | `QUANDO <gatilho>, o sistema DEVE <resposta>.` |
| Dirigido a estado | `ENQUANTO <estado>, o sistema DEVE <resposta>.` |
| Indesejado | `SE <condição indesejada>, ENTÃO o sistema DEVE <resposta>.` |
| Opcional | `ONDE <feature presente>, o sistema DEVE <resposta>.` |

---

## Permissões da IA

Um limite resume o resto: **a IA não publica.** Ela escreve código e spec no
working tree; **o humano commita, abre o PR e move o card.**

| Recurso | Ler | Escrever | Restrições |
| ------- | --- | -------- | ---------- |
| **Código e testes deste repo** | ✅ | ✅ | Só o que a sub-task em foco exige. |
| **`.kiro/specs/<item ativo>/`** | ✅ | ✅ | Um work item por sessão. |
| **`.kiro/specs/` (outros itens)** | ⚠️ só se referenciado | ❌ | Não escaneie em busca de contexto extra. |
| **`AGENTS.md`, `.kiro/steering/`** | ✅ **sempre** | ⚠️ só sob pedido explícito | São as regras do repo: mudar é decisão do time, não efeito colateral de uma story. |
| **Rastreador (Jira, MCP)** | ✅ | ⚠️ só comentário, sob pedido | ❌ nunca transicione status, reatribua ou crie card. ❌ nunca atue em item de outra pessoa. |
| **Documentação (Confluence, MCP)** | ✅ sob demanda | ❌ **nunca** | Só páginas alcançadas a partir do card. Não navegue o espaço inteiro. |
| **Git** | ✅ `status`, `diff`, `log` | ❌ **nunca** | ❌ sem `commit`, `push`, `branch`, `checkout`, `stash`, `merge`, `reset`. |
| **Fora deste repo · segredos** | ❌ | ❌ | Nunca vasculhe o disco. Nunca leia `.env`/credenciais nem copie valores para spec, commit ou comentário. |

---

## Critério de conclusão

"Encerrei a sessão" e "concluí o item" não são a mesma coisa:

| Nível | Está pronto quando... | Quem valida |
| ----- | --------------------- | ----------- |
| **Sub-task** | Código implementado · teste cobrindo o critério · convenções respeitadas · `- [x]` marcado | A IA, no ato |
| **Sessão** | Handoff atualizado · spec ≡ realidade (divergiu? corrigiu) | A IA, ao encerrar |
| **Work item** | Todas as sub-tasks marcadas · suíte de testes passando · spec e código no mesmo PR · card movido no rastreador | O dev, no PR |

**A fronteira: o critério termina no PR.** Deploy e homologação ficam fora — não
estão sob controle de quem implementa, e incluí-los tornaria o critério
inatingível, o que na prática faz o time ignorá-lo por inteiro.

---

## Contratos entre aplicações

**Um contrato é código, não documentação.** A verdade de um contrato REST é o
OpenAPI que **esta** aplicação serve; a de um evento é o schema publicado por
quem produz.

- **Se este repo é o produtor:** o contrato vive aqui, versionado com o código
  que o implementa. Mudou o contrato? Muda no mesmo PR.
- **Se este repo é o consumidor:** leia o contrato do produtor. **Não invente
  payload** — se ele ainda não existe, registre a dependência no `tasks.md` e
  avise, em vez de assumir um formato.
- **Ordem de implantação** (produtor antes do consumidor) é coordenada pelo
  rastreador, com `blocks`/`is blocked by`. Não reimplemente isso na spec.

Dentro de um steering você pode incluir o contrato vivo com
`#[[file:<caminho>]]` (ex.: um OpenAPI) — melhor que colar uma cópia que
envelhece.

---

## Handoff de sessão

O estado da sessão vive em **[`.ai/HANDOFF.md`](.ai/HANDOFF.md)** (arquivo
pessoal, fora do histórico compartilhado — veja o aviso no topo dele).

1. **No início da sessão,** leia-o para saber onde o trabalho parou.
2. **Ao encerrar um bloco relevante** (ou antes de estourar o contexto),
   atualize **Feito**, **Decisões** (com o porquê), **Próximos passos** e
   **Arquivos tocados** — esta última é o que evita redescobrir o repositório na
   sessão seguinte.
3. Curto e atual. É um bastão de revezamento, não um changelog.

Quando o trabalho passa para **outra pessoa** (e não só para outra sessão), o
bastão é o `tasks.md` da spec e a descrição do PR — não o handoff pessoal.

---

## Skills — capacidades reutilizáveis e portáveis

Procedimentos repetíveis vivem como **skills** em
`.ai/skills/<nome>/SKILL.md` (convenção aberta Agent Skills). **Antes de
executar uma tarefa repetível, verifique se já existe uma skill que a cubra.**
Veja o molde em [`.ai/skills/exemplo-skill/SKILL.md`](.ai/skills/exemplo-skill/SKILL.md).

---

## Convenções de código

> As regras que valem para o código deste repositório. Quanto mais objetivo,
> mais fácil para um agente seguir e para uma revisão cobrar.

- **Estilo/formatação:** `<linter, formatter>`
- **Nomenclatura:** `<convenções de nomes>`
- **Testes:** `<o que precisa de teste e em que nível>`
- **Limites:** `<ex.: tamanho máximo de arquivo, uma responsabilidade por unidade>`
- **Commits:** `<ex.: Conventional Commits>`
- **Nunca:** `<coisas proibidas neste repositório>`

### Comandos

> Preencha com os comandos reais. É o que impede o agente de descobrir por
> tentativa e erro como rodar os testes.

| Tarefa | Comando |
| ------ | ------- |
| Instalar | `<comando>` |
| Rodar | `<comando>` |
| Testar | `<comando>` |
| Lint | `<comando>` |
| Build | `<comando>` |

---

## Precedência

Se instruções conflitarem, resolva nesta ordem:

1. Instrução explícita do usuário na sessão atual.
2. Regra com glob em `.github/instructions/*.instructions.md` ou steering
   `fileMatch` (para os arquivos que ela casa) — vence por ser **mais
   restrita**, não por poder contradizer.
3. Este `AGENTS.md`.
4. Ponteiros e steering de ferramenta: `.kiro/steering/` e
   `.github/copilot-instructions.md`.

Arquivos específicos de ferramenta devem **restringir ou referenciar** este
arquivo, nunca contradizê-lo.
