# Requisitos — Gestão de Pedidos

> **O QUÊ e POR QUÊ.** Histórias de usuário e critérios de aceite em notação
> **EARS**. Esta é a spec de exemplo do template — substitua pela sua feature.
>
> Padrões EARS usados: `DEVE` (ubíquo), `QUANDO ... DEVE` (evento),
> `ENQUANTO ... DEVE` (estado), `SE ... ENTÃO ... DEVE` (indesejado).

## Contexto

O contexto delimitado **Pedidos** é responsável por registrar pedidos de
clientes, calcular o valor total e gerenciar o ciclo de vida do pedido
(rascunho → confirmado → cancelado). É o exemplo que percorre toda a stack:
domínio → aplicação → REST.

## Glossário

- **Pedido:** raiz de agregado. Agrupa itens e controla o próprio status.
- **Item de pedido:** produto + quantidade + preço unitário no momento da compra.
- **Dinheiro:** objeto de valor imutável (quantia + moeda). Toda a matemática
  monetária passa por ele.
- **Status:** `RASCUNHO`, `CONFIRMADO`, `CANCELADO`.

---

## Requisito 1 — Registrar um pedido

**História:** Como cliente, quero registrar um pedido com um ou mais itens, para
iniciar uma compra.

### Critérios de aceite

1. QUANDO um pedido é registrado com pelo menos um item, o sistema DEVE criá-lo
   com status `RASCUNHO` e um identificador único.
2. O sistema DEVE calcular o valor total do pedido como a soma de
   (preço unitário × quantidade) de todos os itens.
3. SE um pedido é registrado sem nenhum item, ENTÃO o sistema DEVE rejeitar o
   registro com um erro de validação.
4. SE algum item tem quantidade menor ou igual a zero, ENTÃO o sistema DEVE
   rejeitar o registro com um erro de validação.
5. O sistema DEVE garantir que todos os itens de um mesmo pedido usem a mesma
   moeda; SE houver moedas diferentes, ENTÃO o sistema DEVE rejeitar o registro.

---

## Requisito 2 — Confirmar um pedido

**História:** Como cliente, quero confirmar um pedido em rascunho, para efetivá-lo.

### Critérios de aceite

1. QUANDO um pedido em `RASCUNHO` é confirmado, o sistema DEVE alterar seu status
   para `CONFIRMADO`.
2. QUANDO um pedido é confirmado, o sistema DEVE publicar um evento de domínio
   `PedidoConfirmado`.
3. ENQUANTO um pedido está `CONFIRMADO`, o sistema DEVE impedir a alteração de
   seus itens.
4. SE a confirmação é solicitada para um pedido que já está `CONFIRMADO` ou
   `CANCELADO`, ENTÃO o sistema DEVE rejeitar a operação com um erro de conflito.
5. SE a confirmação é solicitada para um identificador inexistente, ENTÃO o
   sistema DEVE responder com um erro de "não encontrado".

---

## Requisito 3 — Cancelar um pedido

**História:** Como cliente, quero cancelar um pedido ainda não finalizado, para
desistir da compra.

### Critérios de aceite

1. QUANDO um pedido em `RASCUNHO` ou `CONFIRMADO` é cancelado, o sistema DEVE
   alterar seu status para `CANCELADO`.
2. SE o cancelamento é solicitado para um pedido já `CANCELADO`, ENTÃO o sistema
   DEVE rejeitar a operação com um erro de conflito.

---

## Requisito 4 — Consultar pedidos

**História:** Como operador, quero listar pedidos de forma paginada, para
acompanhar as compras sem sobrecarregar o sistema.

### Critérios de aceite

1. O sistema DEVE expor a consulta de um pedido por identificador.
2. O sistema DEVE expor a listagem de pedidos de forma **paginada**.
3. QUANDO a listagem é solicitada, o sistema DEVE carregar os itens sem incorrer
   em consultas N+1.
4. SE um pedido consultado por identificador não existe, ENTÃO o sistema DEVE
   responder com um erro de "não encontrado".

---

## Requisitos não-funcionais

- **Performance:** consultas de listagem sempre paginadas; sem N+1 (fetch
  planejado). Operações de escrita são transacionais.
- **Fronteira:** entidades de domínio nunca são expostas na API; apenas DTOs.
- **Qualidade:** toda regra de negócio acima tem teste automatizado
  correspondente.
