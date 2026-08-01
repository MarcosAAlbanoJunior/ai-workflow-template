---
inclusion: auto
name: criar-spec
description: Procedimento para criar a spec de um work item a partir do card do Jira e da documentação no Confluence. Use quando pedirem para criar, gerar ou montar a spec de um ID do rastreador (ex.: "cria a spec da ABC-456").
---

# Criar a spec de um work item

> Este steering existe para o dev **digitar só o ID**. Sem ele, o procedimento
> teria que ser reexplicado a cada story — e alguém sempre esqueceria um passo.
>
> Ativa sozinho quando o pedido casa com a `description` acima. Também pode ser
> chamado à mão com `#criar-spec`.

**Entrada:** um ID do rastreador (ex.: `ABC-456`).
**Saída:** `.kiro/specs/<ID>-<slug>/` com `requirements.md`, `design.md` e
`tasks.md`, commitados **antes** de qualquer código.

## Passo a passo

1. **Busque o card no rastreador** via MCP: tipo, título, descrição, critérios
   de aceite, responsável, épico pai e sub-tasks.
   - ⛔ **Atribuído a outra pessoa → PARE** e avise. Não crie spec de item
     alheio.
   - ⛔ **ID não existe → PARE.** Não invente escopo a partir do nome.

2. **Suba para o épico pai** e siga os links de documentação (PRD/EDD/ERD).
   Não peça o link ao dev: o card aponta para o épico, e o épico aponta para a
   doc. Se não houver link em lugar nenhum, aí sim pergunte.

3. **Leia a documentação inteira, escreva só o essencial.** A íntegra fica no
   Confluence; a spec recebe o destilado + o link. **Nunca copie o documento** —
   duas cópias divergem, uma referência não.

4. **Verifique se há contrato com outra aplicação** (endpoint, evento, payload).
   Se houver:
   - O contrato **já decidido** na documentação do épico manda. Siga-o.
   - Se não estiver decidido, **a aplicação produtora define** e as
     consumidoras leem o contrato dela. Não invente payload de um lado só.
   - ⛔ Se este repo é o consumidor e o contrato não existe ainda → registre a
     dependência em `tasks.md` e avise o dev, em vez de assumir um formato.

5. **Só este repositório.** Traga para a spec apenas as sub-tasks que serão
   implementadas **aqui**. As sub-tasks de outra aplicação viram spec no
   repositório dela — não neste. O épico do Jira é o índice que costura as duas.

6. **Gere a pasta** `.kiro/specs/<ID>-<slug>/`:
   - `requirements.md` — a história + critérios de aceite em **EARS**
     (tabela no [`AGENTS.md`](../../AGENTS.md)) + link para a doc de origem.
   - `design.md` — decisões técnicas desta implementação. **Se não houver
     decisão real a registrar, deixe curto** — design vazio por cerimônia é
     custo de leitura sem retorno.
   - `tasks.md` — as sub-tasks, com o ID do rastreador em cada uma.

7. **Não copie status, responsável nem sprint** para dentro dos `.md`. Isso é
   do rastreador e muda todo dia; a spec guarda conteúdo, não fluxo.

8. **Pare e mostre** `requirements.md` para o dev antes de seguir para design e
   tasks. É o portão barato: corrigir um critério de aceite custa uma linha,
   corrigir código pronto custa uma tarde.

9. **Commit** `docs(spec): <ID> <título curto>` — a spec entra no repositório
   antes da implementação começar.

## Onde a spec NÃO deve nascer

- **Sub-task pequena de uma story que já tem spec** → é um item no `tasks.md`
  existente, não uma pasta nova.
- **Bug de uma linha** → não precisa de spec. Corrija seguindo o card, e
  registre o teste de regressão no PR.

Regra: **a spec existe para reduzir ambiguidade.** Onde não há ambiguidade,
ela é só burocracia.
