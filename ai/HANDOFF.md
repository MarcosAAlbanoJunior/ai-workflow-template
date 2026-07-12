# HANDOFF — estado da sessão

> Bastão de revezamento entre ferramentas/sessões de IA. Leia isto ao **iniciar**
> uma sessão; atualize ao **encerrar** um bloco de trabalho relevante (ou antes
> de atingir um limite de tokens). Mantenha curto e atual — é estado, não histórico.
>
> Preencha os campos abaixo. O conteúdo atual é um **exemplo didático**.

---

**Feature ativa:** `gestao-de-pedidos`
**Spec:** [.kiro/specs/gestao-de-pedidos/](../.kiro/specs/gestao-de-pedidos/)
**Última atualização:** 2026-07-12 — sessão de exemplo

---

## Feito

- Modelagem do agregado `Pedido` com o objeto de valor `Dinheiro` concluída
  (`domain/model`), com testes unitários puros passando.
- Repositório `PedidoRepository` (interface Spring Data) criado em
  `domain/repository`.
- Tasks 1 a 3 marcadas como concluídas em
  [tasks.md](../.kiro/specs/gestao-de-pedidos/tasks.md).

## Decisões

- **`Dinheiro` como `@Embeddable` imutável (`record`)** em vez de `BigDecimal`
  solto. *Por quê:* protege a invariante de moeda única por pedido e evita
  espalhar arredondamento pela base.
- **Eventos de domínio via `ApplicationEventPublisher` do Spring**, não uma
  fila própria. *Por quê:* "usar o máximo do Spring, não reinventar a roda";
  a publicação transacional já vem pronta com `@TransactionalEventListener`.
- **Sem classe de configuração para o datasource** — tudo em `application.yml`.
  *Por quê:* convenção do projeto (preferir YAML a `@Configuration`).

## Próximos passos

1. Implementar o caso de uso `ConfirmarPedido`
   (`application/usecase/ConfirmarPedidoUseCase`) — task 4 em `tasks.md`.
2. Expor `POST /pedidos/{id}/confirmacao` no controller REST — task 5.
3. Adicionar teste de slice `@WebMvcTest` para o controller — task 6.
4. Verificar consulta de listagem paginada (evitar N+1 com `@EntityGraph`).
