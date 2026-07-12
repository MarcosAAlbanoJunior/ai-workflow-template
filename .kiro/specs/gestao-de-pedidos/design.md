# Design — Gestão de Pedidos

> **COMO.** Arquitetura, modelagem do domínio e decisões que satisfazem os
> [requisitos](requirements.md). Segue as convenções do [`AGENTS.md`](../../../AGENTS.md).

## Visão geral

Contexto delimitado **Pedidos** implementado em DDD tático, em camadas, com a
dependência apontando sempre para dentro:

```
interfaces/rest  ──▶  application  ──▶  domain
                                          ▲
infrastructure  ──────────────────────────┘   (implementa contratos do domínio)
```

### Pacotes

```
com.<org>.pedidos
├── domain
│   ├── model        # Pedido, ItemPedido, Dinheiro, StatusPedido, PedidoConfirmado
│   ├── repository   # PedidoRepository (interface)
│   └── exception    # PedidoNaoEncontradoException, PedidoInvalidoException, ConflitoDeEstadoException
├── application
│   ├── usecase      # RegistrarPedidoUseCase, ConfirmarPedidoUseCase, CancelarPedidoUseCase, ConsultarPedidosUseCase
│   ├── command      # RegistrarPedidoCommand, ItemCommand, ConfirmarPedidoCommand, CancelarPedidoCommand
│   └── port         # (nenhuma porta externa neste exemplo)
├── infrastructure
    └── event        # RegistradorDePedidoConfirmado (@TransactionalEventListener)
```

## Modelagem do domínio

### `Dinheiro` (objeto de valor)

`record` imutável marcado como `@Embeddable`, com `quantia: BigDecimal` e
`moeda: Currency`. Concentra a matemática monetária (`somar`, `multiplicar`) e
protege a invariante de moeda única (rejeita soma entre moedas diferentes).

**Decisão:** modelar dinheiro como objeto de valor, e não `BigDecimal` solto,
evita espalhar arredondamento e regras de moeda pela base — satisfaz o requisito
1.5 (moeda única por pedido) em um só lugar.

### `Pedido` (raiz de agregado)

Entidade JPA que **contém comportamento** (modelo rico, não anêmico):

- Fábrica estática `registrar(itens)` valida (≥ 1 item, quantidades > 0, moeda
  única), define status `RASCUNHO` e calcula o total. — reqs 1.1–1.5
- `confirmar()` só transita de `RASCUNHO`; publica `PedidoConfirmado`; senão
  lança `ConflitoDeEstadoException`. — reqs 2.1, 2.2, 2.4
- `cancelar()` transita de `RASCUNHO`/`CONFIRMADO`; senão conflito. — req 3
- Mudanças de item bloqueadas fora de `RASCUNHO`. — req 2.3
- Itens acessados apenas pela raiz; coleção exposta como imutável.

### `ItemPedido` (entidade filha)

Pertence ao agregado `Pedido`. Guarda produto, quantidade e o `Dinheiro` do
preço unitário no momento da compra. Não é acessível fora da raiz.

### `StatusPedido` (enum)

`RASCUNHO`, `CONFIRMADO`, `CANCELADO`. As transições válidas são responsabilidade
do agregado, não do enum.

### `PedidoConfirmado` (evento de domínio)

`record` publicado via `ApplicationEventPublisher` do Spring.

**Decisão:** usar o mecanismo de eventos do próprio Spring
(`@TransactionalEventListener`, publicação após commit) em vez de uma fila
própria — "usar o máximo do Spring, não reinventar a roda". Satisfaz o req 2.2.

## Camada de aplicação

Um caso de uso por classe, `@Service` + `@Transactional`, dependências por
construtor (`final`). Responsabilidade: **orquestrar**, não conter regra de
negócio (que vive no agregado).

| Caso de uso              | Entrada                    | Faz                                                        |
| ------------------------ | -------------------------- | ---------------------------------------------------------- |
| `RegistrarPedidoUseCase` | `RegistrarPedidoCommand`   | `Pedido.registrar(...)`, salva, retorna id.                |
| `ConfirmarPedidoUseCase` | `ConfirmarPedidoCommand`   | busca, `pedido.confirmar()`.                                |
| `CancelarPedidoUseCase`  | `CancelarPedidoCommand`    | busca, `pedido.cancelar()`.                                 |
| `ConsultarPedidosUseCase`| `Pageable` / id            | consulta paginada / por id.                                |

## Persistência

`PedidoRepository extends JpaRepository<Pedido, UUID>`. A listagem usa
`@EntityGraph` para carregar os itens junto e evitar N+1 (req 4.3), sempre
retornando `Page<Pedido>` (req 4.2).

**Decisão:** Spring Data JPA em vez de DAO manual — menos código, mesma
performance quando o fetch é planejado.

## Fronteira REST

`PedidoController` recebe/retorna DTOs `record`, validados com
`jakarta.validation`. O agregado nunca sai pela borda; um mapper converte
`Pedido → PedidoResponse`.

| Método e rota                     | Caso de uso        | Sucesso        |
| --------------------------------- | ------------------ | -------------- |
| `POST /pedidos`                   | Registrar          | `201 Created`  |
| `POST /pedidos/{id}/confirmacao`  | Confirmar          | `202 Accepted` |
| `POST /pedidos/{id}/cancelamento` | Cancelar           | `202 Accepted` |
| `GET  /pedidos/{id}`              | Consultar por id   | `200 OK`       |
| `GET  /pedidos`                   | Listar (paginado)  | `200 OK`       |

## Tratamento de erros

Um único `@RestControllerAdvice` (`GlobalExceptionHandler`) mapeia:

- `PedidoNaoEncontradoException` → `404`
- `ConflitoDeEstadoException` → `409`
- `PedidoInvalidoException` / `MethodArgumentNotValidException` → `400`

**Decisão:** tratamento centralizado em vez de `try/catch` por controller —
mantém controllers enxutos e o comportamento de erro consistente.

## Configuração

Datasource, JPA e paginação padrão ficam em `application.yml`. Nenhuma classe
`@Configuration` é necessária para este contexto.

## Decisões que satisfazem os limites do projeto

- Cada classe abaixo de 200 linhas, uma responsabilidade cada.
- Sem comentários no código — nomes e métodos pequenos explicam a intenção.
- Regra de negócio no agregado (SRP + modelo rico); aplicação só orquestra.
