---
name: novo-caso-de-uso
description: Cria um novo caso de uso seguindo a arquitetura DDD em camadas do projeto (Spring Boot 4+), do comando de entrada ao endpoint REST, respeitando a regra de dependência e as convenções de código.
---

# Skill: Novo caso de uso

Use esta skill sempre que for **adicionar um caso de uso** (uma nova ação de
negócio) a um contexto delimitado existente. Ela garante que o resultado siga a
arquitetura, o SOLID e as convenções descritas em `AGENTS.md`.

## Pré-requisitos

- A feature já tem uma spec em `.kiro/specs/<feature>/`. Leia `requirements.md` e
  `design.md` antes de começar.
- O contexto delimitado (pacote `com.<org>.<contexto>`) já existe.

## Passo a passo

### 1. Comando de entrada (`application/command/`)

Crie um `record` imutável com os dados de entrada do caso de uso. Sem lógica.

```java
public record ConfirmarPedidoCommand(UUID pedidoId) {}
```

### 2. Porta de saída, se houver (`application/port/`)

Se o caso de uso precisar falar com o mundo externo (notificação, gateway),
declare uma **interface** aqui. A implementação concreta vai em
`infrastructure/` (Dependency Inversion).

```java
public interface NotificadorDePedido {
    void notificarConfirmacao(UUID pedidoId);
}
```

### 3. Caso de uso (`application/usecase/`)

**Uma classe por caso de uso.** Anote com `@Service` e `@Transactional`. Injete
dependências por construtor com campos `final`. A orquestração fica aqui; a
**regra de negócio fica no agregado**.

```java
@Service
@Transactional
public class ConfirmarPedidoUseCase {

    private final PedidoRepository pedidos;

    public ConfirmarPedidoUseCase(PedidoRepository pedidos) {
        this.pedidos = pedidos;
    }

    public void executar(ConfirmarPedidoCommand comando) {
        var pedido = pedidos.findById(comando.pedidoId())
                .orElseThrow(() -> new PedidoNaoEncontradoException(comando.pedidoId()));
        pedido.confirmar();
    }
}
```

> Observe: nada de arredondamento, validação de estado ou mudança de status
> aqui — `pedido.confirmar()` protege a própria invariante no agregado.

### 4. Endpoint REST (`interfaces/rest/`)

Receba um DTO de request (`record`), valide com `jakarta.validation`, chame o
caso de uso e devolva um DTO de response. **Nunca** exponha o agregado.

```java
@RestController
@RequestMapping("/pedidos")
public class ConfirmarPedidoController {

    private final ConfirmarPedidoUseCase confirmar;

    public ConfirmarPedidoController(ConfirmarPedidoUseCase confirmar) {
        this.confirmar = confirmar;
    }

    @PostMapping("/{id}/confirmacao")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void confirmar(@PathVariable UUID id) {
        confirmar.executar(new ConfirmarPedidoCommand(id));
    }
}
```

### 5. Testes

- **Domínio:** teste unitário puro do método do agregado (`pedido.confirmar()`),
  sem Spring.
- **Caso de uso / REST:** slice adequado — `@WebMvcTest` para o controller,
  `@DataJpaTest` para repositório.

### 6. Atualize a spec

Marque a task correspondente em `.kiro/specs/<feature>/tasks.md` como concluída
(`- [x]`).

## Checklist antes de concluir

- [ ] Regra de dependência respeitada (`domain` não importa camadas externas).
- [ ] Regra de negócio no agregado, não no caso de uso.
- [ ] Sem comentários no código; nomes explicam a intenção.
- [ ] Nenhuma classe passa de 200 linhas.
- [ ] DTOs (`record`) na borda REST; agregado não exposto.
- [ ] Erros tratados via `@ControllerAdvice` (não `try/catch` espalhado).
- [ ] Testes cobrindo a nova regra de negócio.
- [ ] `tasks.md` atualizado.
