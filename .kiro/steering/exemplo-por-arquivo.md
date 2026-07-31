---
inclusion: fileMatch
fileMatchPattern: "<glob dos arquivos que ativam este steering, ex.: src/api/**/*.ts>"
---

# Steering condicional: `<área / tipo de arquivo>`

> Molde do modo **`inclusion: fileMatch`**: o Kiro só carrega este arquivo no
> contexto quando a interação envolve arquivos casados pelo `fileMatchPattern`
> acima (aceita um glob ou uma lista: `["**/*.ts", "**/*.tsx"]`).
>
> É o equivalente, no Kiro, das regras com glob de
> `.github/instructions/*.instructions.md` — a mesma regra de ouro vale aqui:
> coloque só o que é **específico** desses arquivos; o que vale para o projeto
> inteiro pertence ao [`AGENTS.md`](../../AGENTS.md). Se você mantém a mesma
> regra nos dois formatos, escreva-a em um deles e faça o outro apontar.
>
> Nomeie o arquivo pelo tema (ex.: `api.md`, `testes.md`) e apague as
> instruções em citação ao preencher.

Ao trabalhar nos arquivos deste glob:

- `<regra específica para os arquivos deste glob>`
- `<regra específica para os arquivos deste glob>`

Para arquitetura, convenções gerais e o fluxo de specs, veja o
[`AGENTS.md`](../../AGENTS.md).
