---
applyTo: "**/*Test.java,**/*Tests.java,**/src/test/**"
---

# Instruções para arquivos de teste

> Regra com escopo de arquivo (glob) para ferramentas que suportam este formato.
> Vale apenas para os arquivos casados pelo `applyTo` acima. As convenções gerais
> continuam no [`AGENTS.md`](../../AGENTS.md) — aqui só o específico de testes.

- **Escolha o nível certo:**
  - **Domínio** (agregados, objetos de valor, serviços de domínio): teste
    unitário puro, **sem** contexto Spring. Deve ser rápido e sem I/O.
  - **Repositório:** `@DataJpaTest`.
  - **Controller REST:** `@WebMvcTest` com `MockMvc`.
  - **Fluxo ponta a ponta:** `@SpringBootTest` apenas quando necessário.
- **Nomeie o teste pelo comportamento**, não pelo método:
  `deveRecusarConfirmacaoDePedidoJaCancelado()`.
- **Padrão Arrange–Act–Assert**, com uma asserção lógica por teste.
- **Sem comentários** — o nome do teste e a estrutura AAA explicam a intenção.
- **Nada de `Thread.sleep`** nem dependência de ordem entre testes.
- Toda **regra de negócio nova** ou **correção de bug** entra com um teste que
  falharia sem a mudança.
