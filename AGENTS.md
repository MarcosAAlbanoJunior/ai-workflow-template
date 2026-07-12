# AGENTS.md

> **Fonte única de verdade para agentes de IA que trabalham neste repositório.**
> Este arquivo é lido nativamente pela maioria das ferramentas de código
> orientadas a specs/agentes. Tudo que é específico de uma ferramenta vive em
> outro lugar e **referencia** este arquivo — nunca duplique regras. Se algo
> vale para o projeto inteiro, o lugar é aqui.

---

## Projeto

<!-- Substitua esta seção pela descrição real do seu projeto. -->

**Nome:** `<nome-do-projeto>`
**O que faz:** `<descrição em um parágrafo do produto/serviço>`
**Linguagem:** Java 21 (LTS)
**Framework:** Spring Boot 4+ (Spring Framework 7, Jakarta EE, Jackson 3)
**Build:** `<Maven ou Gradle>`
**Banco:** `<ex.: PostgreSQL via Spring Data JPA>`

### Arquitetura — DDD em camadas por contexto delimitado

O código é organizado **por contexto delimitado (bounded context) primeiro, e
por camada depois**. Cada contexto é autocontido:

```
com.<org>.<contexto>/
├── domain/                 # o coração — sem dependência de infraestrutura
│   ├── model/              # agregados, entidades, objetos de valor, eventos de domínio
│   ├── repository/         # interfaces de repositório (contratos)
│   └── service/            # serviços de domínio (regra que cruza agregados)
├── application/            # casos de uso — orquestra o domínio
│   ├── usecase/            # um caso de uso por classe (@Service, @Transactional)
│   ├── command/            # comandos/consultas de entrada (records)
│   └── port/               # portas de saída (ex.: notificação, gateway externo)
├── infrastructure/         # detalhes: adaptadores, implementações, listeners
└── interfaces/rest/        # controllers REST + DTOs de request/response + mappers
```

**Regra de dependência (Dependency Inversion — o "D" de SOLID):**
`interfaces → application → domain`. O `domain` **não** conhece Spring Web,
JPA de infraestrutura, nem nenhuma camada externa. A `infrastructure`
implementa as interfaces declaradas em `domain` e `application`.

---

## Specs — como features são definidas e construídas

Toda feature não-trivial tem uma **spec** em:

```
.kiro/specs/<nome-da-feature>/
├── requirements.md   # O QUÊ e POR QUÊ — histórias de usuário + critérios (notação EARS)
├── design.md         # COMO — arquitetura, modelagem do domínio, decisões
└── tasks.md          # PASSOS — plano de implementação ordenado e verificável
```

**Regras para todo agente, em qualquer ferramenta:**

1. **Leia a spec antes de escrever código.** Comece por `requirements.md`,
   depois `design.md`, depois `tasks.md` da feature em questão.
2. **Implemente contra as tasks.** Siga `tasks.md` na ordem, salvo dependência.
3. **Mantenha `tasks.md` atualizado.** Ao concluir uma tarefa, marque-a
   (`- [x]`). Ao descobrir trabalho novo, adicione como tarefa.
4. **A spec é o contrato.** Se a realidade divergir da spec, atualize a spec na
   mesma mudança — não deixe código e spec se distanciarem.

> Exemplo completo em [.kiro/specs/gestao-de-pedidos/](.kiro/specs/gestao-de-pedidos/).

---

## Handoff de sessão — continuidade entre ferramentas e sessões

Este projeto foi desenhado para que o trabalho possa passar entre diferentes
ferramentas de IA (ou entre sessões da mesma ferramenta) sem perder contexto —
por exemplo quando o orçamento de tokens de uma acaba no meio da tarefa.

O estado compartilhado da sessão vive em **[ai/HANDOFF.md](ai/HANDOFF.md)**.

**Regras para todo agente:**

1. **No início da sessão,** leia `ai/HANDOFF.md` para saber o estado atual: o
   que acabou de ser feito, quais decisões foram tomadas e o que vem a seguir.
2. **Ao concluir um bloco de trabalho relevante** (ou antes de atingir um
   limite), atualize `ai/HANDOFF.md` com três coisas:
   - **Feito** — o que você concluiu nesta sessão.
   - **Decisões** — escolhas feitas e *por quê* (para o próximo agente não
     rediscutir).
   - **Próximos passos** — as próximas ações concretas, prontas para retomar.
3. Curto e atual. É um bastão de revezamento, não um changelog.

---

## Skills — capacidades reutilizáveis e portáveis

Procedimentos repetíveis (como criar um caso de uso, como adicionar um endpoint)
vivem como **skills** em:

```
.agents/skills/<nome-da-skill>/SKILL.md
```

Segue a convenção aberta Agent Skills: uma pasta por skill, cada uma com um
`SKILL.md`. Qualquer agente pode carregar a skill relevante sob demanda. Veja
[.agents/skills/novo-caso-de-uso/SKILL.md](.agents/skills/novo-caso-de-uso/SKILL.md).

---

## Prompts reutilizáveis

Prompts recorrentes e específicos do projeto (checklists de revisão, receitas de
refatoração) vivem em [ai/prompts/](ai/prompts/) para reúso literal entre ferramentas.

---

## Convenções de código

> Princípio-guia: **código otimizado é o que resolve com menos linhas, mas
> sempre priorizando performance e complexidade (Big O)** — nunca sacrifique
> desempenho por brevidade, e nunca infle o código por hábito.

- **Sem comentários no código.** O código deve se explicar por nomes claros e
  funções pequenas. Se sentiu vontade de comentar, extraia um método com nome
  descritivo. (Documentação de negócio vai nas specs, não no código.)
- **Classes com no máximo 200 linhas.** Passou disso, há mais de uma
  responsabilidade — separe (Single Responsibility).
- **Uma responsabilidade por classe/arquivo.** Um caso de uso por classe.
- **SOLID e Clean Code** são inegociáveis. Prefira composição, injeção por
  construtor (`final` nos campos), e interfaces pequenas (Interface Segregation).
- **Use o máximo que o Spring oferece — não reinvente a roda.** Spring Data
  para persistência, `@Transactional`, `ApplicationEventPublisher` para eventos
  de domínio, Bean Validation (`jakarta.validation`), `@ControllerAdvice` para
  erros, `RestClient`/`HttpInterface` para HTTP de saída.
- **Prefira `application.yml` a classes de configuração.** Só crie uma
  `@Configuration` quando não houver propriedade equivalente no YAML.
- **DDD tático:** agregados ricos (comportamento no modelo, não em "services
  anêmicos"); objetos de valor imutáveis como `record`/`@Embeddable`; invariantes
  protegidas dentro do agregado; acesso ao agregado só pela raiz.
- **DTOs e comandos como `record`.** Nunca exponha entidades de domínio na borda
  REST — mapeie para DTOs.
- **Imutabilidade por padrão:** `final`, coleções imutáveis, sem setters no
  domínio (mude estado por métodos de negócio).
- **Performance:** evite N+1 (use `@EntityGraph`/fetch join), pagine consultas
  de lista, prefira estruturas com a complexidade correta para o acesso.
- **Testes:** toda regra de negócio tem teste. Domínio com testes unitários
  puros (sem Spring); casos de uso e adaptadores com `@SpringBootTest`/slices
  (`@DataJpaTest`, `@WebMvcTest`).
- **Commits:** Conventional Commits.

### Comandos

<!-- Ajuste para Maven ou Gradle conforme seu build. -->

| Tarefa   | Maven                     | Gradle              |
| -------- | ------------------------- | ------------------- |
| Compilar | `./mvnw compile`          | `./gradlew build`   |
| Testar   | `./mvnw test`             | `./gradlew test`    |
| Rodar    | `./mvnw spring-boot:run`  | `./gradlew bootRun` |
| Empacotar| `./mvnw package`          | `./gradlew bootJar` |

---

## Precedência

Se instruções conflitarem, resolva nesta ordem:

1. Instrução explícita do usuário na sessão atual.
2. Regra com glob em `.github/instructions/*.instructions.md` (para os arquivos
   que ela casa).
3. Este `AGENTS.md`.
4. Steering/padrões em `.kiro/steering/`.

Arquivos específicos de ferramenta devem **restringir ou referenciar** este
arquivo, nunca contradizê-lo.
