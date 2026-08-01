# Instruções para o GitHub Copilot

> Este arquivo é o **ponteiro do Copilot** para a fonte de verdade. Ele existe
> porque algumas superfícies do Copilot (ex.: code review no github.com) leem
> apenas este arquivo, mesmo que o Copilot no VS Code já leia o `AGENTS.md`
> diretamente. Use-o só para apontar e reforçar — **nunca** para duplicar regras.
>
> Este arquivo é um **molde**: mantenha o ponteiro abaixo e troque os lembretes
> de exemplo pelos seus (se precisar de algum). Apague as instruções em citação.

**A fonte de verdade é o [`AGENTS.md`](../AGENTS.md) na raiz.** Leia-o antes de
qualquer implementação: lá estão a arquitetura e o **mapa de módulos**, os
comandos, as permissões, o fluxo de specs (`.kiro/specs/<ID>-<slug>/`), as
skills (`.ai/skills/`) e o handoff de sessão (`.ai/HANDOFF.md`).

> Liste no máximo dois ou três lembretes curtos, específicos do Copilot. Se um
> lembrete explicar uma regra por completo, ele pertence ao `AGENTS.md`.

- **Não commite, não faça push, não crie branch** — o dev revisa e publica.
- Consulte o **Mapa de módulos** do `AGENTS.md` antes de procurar arquivo pelo
  repositório.
