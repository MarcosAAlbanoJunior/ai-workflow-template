---
name: bug-fix
description: Como investigar e corrigir um defeito reportado, isolando a causa raiz antes de alterar código. Use quando a story.yaml/task apontar playbook: bug-fix.
---

# Playbook: Correção de bug

> Molde de playbook — mesmo formato de [`implement-feature`](../implement-feature/PLAYBOOK.md).
> Adapte o conteúdo e apague as instruções em citação.

## Quando usar

Quando o trabalho for corrigir um comportamento incorreto reportado (via Jira
ou [`templates/bug-report.md`](../../templates/bug-report.md)), não entregar
comportamento novo.

## Pré-requisitos

- Existe um relato do bug (ticket do Jira ou `bug-report.md` preenchido) com
  passos de reprodução.

## Passo a passo

1. **Carregue o contexto mínimo:** `AGENTS.md` + `applications/<id>/` do app
   afetado + tópicos de `knowledge/` relevantes (ex.: `practices/testing`).
2. **Reproduza o bug** antes de mexer em qualquer código — confirme a causa
   raiz, não só o sintoma.
3. **Escreva (ou identifique) um teste que falha** por causa do bug.
4. **Corrija a causa raiz**, no repositório de código do app — sem refatorar
   além do necessário para o fix. **Não commite nem dê push** lá.
5. **Confirme que o teste agora passa** e que nada mais quebrou.
6. **Registre a correção** no `tasks.md`/`handoff.md` da história ou task
   correspondente, e faça `pull`/`push` neste repo de specs.

## Checklist antes de concluir

- [ ] Causa raiz identificada e corrigida (não só o sintoma).
- [ ] Existe teste cobrindo o caso do bug.
- [ ] Nenhum commit/push foi feito no repositório de código.
- [ ] `handoff.md` atualizado com a causa raiz encontrada (para conhecimento
      futuro).
