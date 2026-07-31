---
name: implement-feature
description: Como implementar uma história do zero, do requisito ao código, respeitando o modelo de dois repositórios e a regra de uma sub-task por vez. Use quando a story.yaml de uma história apontar playbook: implement-feature.
---

# Playbook: Implementar feature

> Molde de playbook. Ajuste os passos à realidade do seu time; mantenha o
> formato (frontmatter + seções abaixo) para os demais playbooks ficarem
> consistentes. Apague as instruções em citação ao preencher.

## Quando usar

Quando a história ativa (`story.yaml`) referenciar este playbook — tipicamente
qualquer história voltada a entregar comportamento novo para o usuário.

## Pré-requisitos

- A história tem `requirements.md` com critérios EARS e `story.yaml` preenchido.
- As aplicações citadas em `story.yaml` têm `applications/<id>/` preenchido
  (arquitetura, convenções, integrações).

## Passo a passo

1. **Carregue o contexto mínimo:** `AGENTS.md` + `workspace.yaml` (sempre) →
   `applications/<id>/` das apps da história → tópicos de `knowledge:` listados
   no `story.yaml` e no `epic.yaml`. Não carregue o resto do workspace.
2. **Leia a história de cima para baixo:** `design.md` do épico (contexto
   compartilhado) → `requirements.md` da história → `tasks.md`.
3. **Escolha uma sub-task não concluída** do `tasks.md` — apenas uma.
   Confirme no Jira que ela está atribuída a você/ao agente antes de começar.
4. **Implemente no repositório de código** da aplicação indicada na sub-task,
   seguindo `applications/<id>/conventions.md` e os tópicos de `knowledge/`
   carregados. **Não commite nem dê push** nesse repositório.
5. **Marque a sub-task** como concluída (`- [x]`) no `tasks.md` desta história.
6. **Atualize o `handoff.md`** da história com o que foi feito, decisões e
   próximos passos.
7. **`pull` e `push`** neste repositório de specs.

## Checklist antes de concluir

- [ ] Uma única sub-task foi implementada.
- [ ] Nenhum commit/push foi feito no repositório de código.
- [ ] `tasks.md` e `handoff.md` desta história estão atualizados.
- [ ] `pull`/`push` feitos neste repo de specs.
