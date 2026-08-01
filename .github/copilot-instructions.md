# Instruções para o GitHub Copilot

> Este arquivo é o **ponteiro do Copilot** para a fonte de verdade. Ele existe
> porque algumas superfícies do Copilot (ex.: code review no github.com) leem
> apenas este arquivo, mesmo que o Copilot no VS Code já leia o `AGENTS.md`
> diretamente. Use-o só para apontar e reforçar — **nunca** para duplicar regras.
>
> Este arquivo é um **molde**: mantenha o ponteiro abaixo e troque os lembretes
> de exemplo pelos seus (se precisar de algum). Apague as instruções em citação.

**A fonte de verdade é o [`AGENTS.md`](../AGENTS.md) na raiz.** Leia-o antes de
qualquer implementação: lá estão as regras do **modo workspace** (dois
repositórios), as permissões, a estratégia de contexto, o trabalho ativo em
[`work/active/`](../work/active/), os [playbooks](../playbooks/) e o handoff
**por work item** (o `handoff.md` dentro da pasta de cada item).

> Liste no máximo dois ou três lembretes curtos, específicos do Copilot. Se um
> lembrete explicar uma regra por completo, ele pertence ao `AGENTS.md`.

- **Nunca** commite nem faça push no repositório de **código** (o do app) — só
  neste repo de specs. Detalhe na seção *Modo workspace* do `AGENTS.md`.
- Comece a sessão por `node automation/start-story.js <ID>` e leia o
  `.context/resolved-context.yaml` que ele gera — evita reabrir Jira/Confluence
  e redescobrir a estrutura do repositório de código.
