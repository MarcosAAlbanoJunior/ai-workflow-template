# Playbooks

> Fluxos de execução **reutilizáveis por tipo de trabalho** — "como um agente
> implementa uma feature", "como investiga e corrige um bug", "como conduz uma
> refatoração". Uma história referencia um playbook (`story.yaml: playbook:`)
> em vez de reexplicar o processo a cada spec.
>
> Isto substitui e amplia o antigo conceito de "skill" (procedimento estreito
> tipo "como criar uma migração"): um playbook cobre a **categoria** de
> trabalho; passos mais estreitos e específicos de uma stack podem viver como
> uma seção dentro do playbook, ou ser referenciados a partir dele em
> `knowledge/`.
>
> Convenção: uma pasta por playbook, com um `PLAYBOOK.md` dentro. Segue o
> mesmo espírito da convenção aberta Agent Skills (frontmatter com
> `name`/`description`), então ferramentas que a implementam podem descobrir o
> playbook sozinhas; as demais chegam até aqui via `AGENTS.md`.

## Playbooks disponíveis

- [`implement-feature/`](implement-feature/PLAYBOOK.md) — implementar uma história nova, do requisito ao código.
- [`bug-fix/`](bug-fix/PLAYBOOK.md) — investigar e corrigir um defeito.
- [`refactor/`](refactor/PLAYBOOK.md) — refatorar sem alterar comportamento.

> Ainda não cobertos neste template (crie seguindo o mesmo molde quando o time
> precisar): investigation, performance-optimization, security-fix, migration.

## Como um agente usa isto

1. Lê `playbook:` no `story.yaml` da história ativa.
2. Abre `playbooks/<playbook>/PLAYBOOK.md` e segue os passos.
3. O playbook pode apontar para tópicos de [`knowledge/`](../knowledge/)
   específicos daquele tipo de trabalho — carregue-os conforme indicado.

## Como criar um playbook novo

Copie [`implement-feature/PLAYBOOK.md`](implement-feature/PLAYBOOK.md) como
molde de formato e adapte o conteúdo ao novo tipo de trabalho.
