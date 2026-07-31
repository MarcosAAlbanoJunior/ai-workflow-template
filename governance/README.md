# Governance

> Regras e decisões que **cruzam** aplicações e histórias — o nível acima de
> `applications/<app>/conventions.md` (que é específico de um app).

```
governance/
├── decisions/    # ADRs — uma decisão arquitetural por arquivo, nunca editada após aceita
└── standards/    # padrões que valem para todo o workspace (convenções gerais, não de um app)
```

## Decisions (ADRs)

Um ADR registra **uma** decisão, com contexto, alternativas descartadas e
consequências — usando o molde em [`templates/adr.md`](../templates/adr.md).
Depois de aceito, não se edita para mudar de ideia: cria-se um novo ADR que o
supersede. Veja [`decisions/ADR-0001-arquitetura-do-workspace.md`](decisions/ADR-0001-arquitetura-do-workspace.md)
como exemplo real — é a decisão que resultou nesta própria estrutura.

## Standards

Convenções que valem para **todas** as aplicações (ex.: como nomear
repositórios, política geral de testes). Convenções específicas de uma
aplicação ficam em `applications/<app>/conventions.md` e apenas referenciam
o que está aqui, sem repetir.
