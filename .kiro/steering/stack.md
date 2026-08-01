---
inclusion: always
---

# Steering: `<assunto>`

> A pasta `.kiro/steering/` guarda **orientações que o Kiro carrega
> automaticamente** no contexto. Use-a apenas para reforçar ou particularizar
> algo — **nunca** para duplicar o `AGENTS.md`.
>
> Este arquivo é um **molde** do modo `inclusion: always`: entra em **toda**
> interação (é também o padrão quando não há frontmatter). Por isso, todo
> conteúdo aqui custa contexto sempre — seja curto. Para regras que só valem
> em parte do código, use o modo `fileMatch`
> ([`exemplo-por-arquivo.md`](exemplo-por-arquivo.md)); para material de
> consulta sob demanda, use `manual` ([`exemplo-manual.md`](exemplo-manual.md)).
>
> Dica: dentro de um steering você pode incluir um arquivo vivo do repositório
> com `#[[file:caminho/relativo]]` (ex.: um OpenAPI, um schema) — melhor que
> colar uma cópia que envelhece.
>
> Renomeie o arquivo conforme o tema (ex.: `stack.md`, `seguranca.md`). Apague
> as instruções em citação ao preencher.

**A fonte de verdade é o [`AGENTS.md`](../../AGENTS.md) na raiz.** Leia-o antes
de qualquer implementação. Este steering apenas reforça pontos que valem lembrete
constante:

> Liste de dois a quatro lembretes curtos. Se um lembrete começar a explicar uma
> regra por completo, ele provavelmente deveria estar (ou já está) no `AGENTS.md`
> — aqui fica só o destaque.

- **Antes de varrer o repositório**, consulte o **Mapa de módulos** e os
  **Comandos** no `AGENTS.md`. Descobrir a estrutura com `ls`/`find`/`grep` a
  cada sessão é o maior desperdício de contexto que existe aqui.
- **Não commite, não faça push, não crie branch.** Deixe as mudanças no working
  tree para o dev revisar.
- `<lembrete curto específico deste projeto>`

Para o fluxo completo de specs, permissões, critério de conclusão e convenções,
veja o `AGENTS.md`. Para **criar** uma spec, peça "cria a spec da `<ID>`" — o
procedimento carrega sozinho ([`criar-spec.md`](criar-spec.md)).
