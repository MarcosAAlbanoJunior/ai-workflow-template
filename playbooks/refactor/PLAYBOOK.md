---
name: refactor
description: Como refatorar código sem alterar comportamento observável, protegido por testes existentes. Use quando a story.yaml/task apontar playbook: refactor.
---

# Playbook: Refatoração

> Molde de playbook — mesmo formato de [`implement-feature`](../implement-feature/PLAYBOOK.md).
> Adapte o conteúdo e apague as instruções em citação.

## Quando usar

Quando o objetivo é melhorar a estrutura interna do código **sem** mudar
comportamento observável (nenhum critério de aceite novo).

## Pré-requisitos

- Existe cobertura de teste razoável na área a ser refatorada — se não
  existir, a primeira sub-task é escrevê-la, antes de refatorar.

## Passo a passo

1. **Carregue o contexto mínimo:** `applications/<id>/architecture.md` e
   `conventions.md` do app + tópicos relevantes de `knowledge/architecture/`.
2. **Confirme que há testes cobrindo o comportamento atual.** Sem isso, pare e
   escreva os testes primeiro.
3. **Refatore em passos pequenos**, rodando os testes a cada passo.
4. **Não altere comportamento observável.** Se perceber que precisa, isso é
   uma feature/bug nova — pare e crie uma história/task separada.
5. **Documente a decisão** se a refatoração mudar um padrão relevante (pode
   virar um ADR em [`governance/decisions/`](../../governance/decisions/)).
6. Atualize `tasks.md`/`handoff.md` e faça `pull`/`push` neste repo de specs.

## Checklist antes de concluir

- [ ] Todos os testes existentes continuam passando.
- [ ] Nenhum comportamento observável mudou.
- [ ] Nenhum commit/push foi feito no repositório de código.
