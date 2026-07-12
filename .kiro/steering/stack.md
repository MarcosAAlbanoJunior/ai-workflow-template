# Steering: stack

> Orientação que uma ferramenta específica pode carregar automaticamente. Este
> arquivo **não duplica** o `AGENTS.md` — ele apenas o referencia e destaca dois
> ou três pontos que valem lembrete constante.

**A fonte de verdade é o [`AGENTS.md`](../../AGENTS.md) na raiz.** Leia-o antes
de qualquer implementação. Este steering só reforça:

- **Arquitetura:** DDD em camadas por contexto delimitado. Dependência aponta
  para dentro: `interfaces → application → domain`. O `domain` não conhece Spring
  Web nem infraestrutura.
- **Use o máximo do Spring.** Antes de escrever "cola" manual, verifique se o
  Spring já resolve (validação, eventos, transação, tratamento de erro, cliente
  HTTP). Prefira `application.yml` a classes `@Configuration`.
- **Limites duros:** sem comentários no código; nenhuma classe acima de 200
  linhas; uma responsabilidade por classe.

Para o fluxo completo de specs, handoff e convenções, veja o `AGENTS.md`.
