# Agents

> Personas de IA por **responsabilidade** — não papéis que orquestram
> automaticamente uns aos outros (nenhuma das ferramentas listadas no
> `AGENTS.md` faz isso hoje), mas **prompts de sistema reutilizáveis** que dão
> a um agente genérico o enquadramento certo para o tipo de trabalho em mãos.
>
> Use assim: ao pedir para uma IA fazer um design de arquitetura, cole/aponte
> para [`architect/AGENT.md`](architect/AGENT.md) junto do contexto normal
> (`AGENTS.md` + a história). O mesmo agente de código (Kiro, Copilot, Claude
> Code...) "veste" a persona certa para a tarefa.

## Personas disponíveis

- [`architect/`](architect/AGENT.md) — desenha `design.md` de épicos/histórias, decide trade-offs, registra ADRs.
- [`backend-engineer/`](backend-engineer/AGENT.md) — implementa sub-tasks de camada `back`.
- [`frontend-engineer/`](frontend-engineer/AGENT.md) — implementa sub-tasks de camada `front`.
- [`reviewer/`](reviewer/AGENT.md) — revisa mudanças contra a spec e as convenções.

> Ainda não cobertos neste template: QA, Security Engineer, Performance
> Engineer, Documentation Writer — crie seguindo o mesmo molde quando o time
> sentir a necessidade real. Não crie personas "por completude".

## Como colaboram

O fluxo típico de uma história segue o playbook (`playbooks/implement-feature/`),
e cada passo sugere qual persona costuma conduzi-lo:

```
architect  →  design.md do épico/história (decisões e trade-offs)
    │
    ▼
backend-engineer / frontend-engineer  →  implementam as sub-tasks (tasks.md)
    │
    ▼
reviewer  →  valida contra requirements.md e as convenções antes de fechar
```

Isto é uma **sugestão de sequência**, não uma orquestração automática — quem
decide qual persona usar em cada passo é o humano conduzindo a sessão.
