# Tasks — Gestão de Pedidos

> **PASSOS.** Plano de implementação ordenado e verificável para os
> [requisitos](requirements.md), conforme o [design](design.md).
>
> Marque `- [x]` ao concluir cada tarefa. Cada item aponta o(s) requisito(s) que
> atende. As três primeiras estão marcadas como exemplo de progresso em
> andamento (veja também [ai/HANDOFF.md](../../../ai/HANDOFF.md)).

## Domínio

- [x] 1. Objeto de valor `Dinheiro` (`@Embeddable`, `record`) com `somar`,
      `multiplicar` e invariante de moeda única. Testes unitários puros. — req 1.5
- [x] 2. Enum `StatusPedido` (`RASCUNHO`, `CONFIRMADO`, `CANCELADO`).
- [x] 3. Agregado `Pedido` + entidade filha `ItemPedido`: fábrica `registrar`,
      cálculo do total, `confirmar`, `cancelar`, bloqueio de alteração fora de
      `RASCUNHO`. Evento `PedidoConfirmado`. Testes unitários puros cobrindo cada
      transição. — reqs 1.1–1.4, 2.1–2.4, 3.1–3.2

## Aplicação

- [ ] 4. `RegistrarPedidoUseCase` + `RegistrarPedidoCommand`/`ItemCommand`.
      Teste. — req 1
- [ ] 5. `ConfirmarPedidoUseCase` + `ConfirmarPedidoCommand`. Teste. — req 2
- [ ] 6. `CancelarPedidoUseCase` + `CancelarPedidoCommand`. Teste. — req 3
- [ ] 7. `ConsultarPedidosUseCase` (por id e listagem paginada). — req 4

## Infraestrutura

- [ ] 8. `PedidoRepository extends JpaRepository<Pedido, UUID>` com `@EntityGraph`
      na listagem para evitar N+1. Teste `@DataJpaTest`. — reqs 4.2, 4.3
- [ ] 9. `RegistradorDePedidoConfirmado` com `@TransactionalEventListener` para
      reagir a `PedidoConfirmado`. — req 2.2
- [ ] 10. `application.yml`: datasource, JPA e paginação padrão (sem classe de
      configuração).

## Fronteira REST

- [ ] 11. DTOs `record` de request/response + mapper `Pedido → PedidoResponse`.
- [ ] 12. `PedidoController` com as cinco rotas do design. Validação com
      `jakarta.validation`. Teste `@WebMvcTest`. — reqs 1, 2, 3, 4
- [ ] 13. `GlobalExceptionHandler` (`@RestControllerAdvice`) mapeando 404/409/400.
      — reqs 2.4, 2.5, 3.2, 4.4

## Fechamento

- [ ] 14. Rodar toda a suíte de testes; garantir cobertura das regras de negócio.
- [ ] 15. Atualizar [ai/HANDOFF.md](../../../ai/HANDOFF.md) com o estado final.
