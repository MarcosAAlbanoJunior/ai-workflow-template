# Prompt: Revisão de código

> Prompt reutilizável para revisar um diff/PR seguindo as convenções deste
> projeto. Cole no seu agente e aponte para o diff (ou a branch) a revisar.

---

Revise o código a seguir considerando **exclusivamente** as convenções do
projeto definidas em `AGENTS.md`. Para cada achado, aponte o arquivo e a linha,
explique o problema em uma frase e proponha a correção.

Verifique, em ordem de prioridade:

1. **Arquitetura DDD e regra de dependência.** O `domain` não importa nada de
   `infrastructure`/`interfaces`? A dependência aponta para dentro
   (`interfaces → application → domain`)? Regras de negócio estão no agregado
   (modelo rico), e não em serviços anêmicos?
2. **SOLID / Clean Code.** Cada classe tem uma responsabilidade só? Injeção por
   construtor com campos `final`? Interfaces pequenas e coesas?
3. **Limites do projeto.** Alguma classe passa de **200 linhas**? Existe
   **comentário** no código que deveria virar um método com nome descritivo?
4. **Uso do Spring.** Está reinventando algo que o Spring já entrega (validação,
   eventos, transação, tratamento de erro, cliente HTTP)? Há classe de
   `@Configuration` que poderia ser uma propriedade no `application.yml`?
5. **Performance / Big O.** Há risco de N+1? Consultas de lista estão paginadas?
   As estruturas de dados têm a complexidade adequada ao acesso? A solução é a
   mais enxuta **sem** custar desempenho?
6. **Fronteira REST.** Entidades de domínio estão sendo expostas diretamente, ou
   há DTOs (`record`) na borda? Validação com `jakarta.validation` presente?
7. **Testes.** Regras de negócio novas têm teste? Domínio com teste unitário
   puro; adaptadores com o slice adequado (`@DataJpaTest`, `@WebMvcTest`)?

Ao final, liste os achados do mais crítico para o menos crítico. Se não houver
problemas, diga isso de forma direta.
