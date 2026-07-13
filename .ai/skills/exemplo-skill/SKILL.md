---
name: exemplo-skill
description: <Uma frase que descreve o que esta skill faz e QUANDO usá-la. É por esta descrição que o agente decide carregar a skill — seja específico sobre o gatilho.>
---

# Skill: `<nome da skill>`

> Uma **skill** é um procedimento reutilizável: um passo a passo que se repete no
> projeto e que você quer que qualquer agente execute sempre da mesma forma
> (ex.: "adicionar um endpoint", "criar uma migração", "publicar uma release").
>
> Este arquivo é um **molde**. Cada seção abaixo explica o que colocar.
> Substitua pelo conteúdo real da sua skill e apague as instruções em citação.
>
> Convenção: uma pasta por skill, sempre com um `SKILL.md` dentro
> (`.ai/skills/<nome>/SKILL.md`). O bloco `---` no topo (frontmatter) com
> `name` e `description` é obrigatório — ferramentas que implementam a
> convenção Agent Skills escolhem a skill por essa descrição.
>
> **Atenção:** ferramentas que não implementam a convenção (ex.: Copilot e
> Kiro) **não descobrem skills sozinhas**. Elas chegam até aqui porque o
> `AGENTS.md` as instrui a consultar `.ai/skills/` antes de tarefas repetíveis
> — por isso a `description` precisa deixar claro **quando** usar a skill.

## Quando usar

> Descreva o gatilho: em que situação um agente deve aplicar esta skill. Quanto
> mais claro o "quando", menos a skill é usada fora de hora.

Use esta skill quando `<situação/gatilho>`.

## Pré-requisitos

> O que precisa estar pronto ou lido antes de começar (ex.: uma spec existente,
> um serviço no ar). Remova se não houver.

- `<pré-requisito>`

## Passo a passo

> O coração da skill: os passos, na ordem. Cada passo diz **o que fazer** e,
> quando útil, **onde**. Se um trecho de código/exemplo ajudar a padronizar,
> inclua — mas mantenha genérico ao propósito da skill, não a um caso específico.

1. `<passo>`
2. `<passo>`
3. `<passo>`

## Checklist antes de concluir

> Uma lista curta de verificação para o agente conferir que o resultado seguiu as
> convenções do projeto (as regras gerais vivem no `AGENTS.md`).

- [ ] `<verificação>`
- [ ] `<verificação>`
- [ ] Spec/tasks atualizadas quando aplicável.
