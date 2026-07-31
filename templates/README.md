# Templates

> Moldes de documentos que **não** têm um exemplo vivo em outro lugar do
> workspace. Épico, história e aplicação já são auto-documentados onde vivem —
> use-os como molde diretamente, para não ter duas fontes de verdade do mesmo
> formato:

| Tipo de documento | Onde está o molde |
| ------------------ | ------------------ |
| Épico               | [`work/active/PROJ-100-exemplo-epico/`](../work/active/PROJ-100-exemplo-epico/) |
| História            | [`work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/`](../work/active/PROJ-100-exemplo-epico/PROJ-101-exemplo-historia/) |
| Aplicação           | [`applications/example-app/`](../applications/example-app/) |
| Playbook            | [`playbooks/implement-feature/PLAYBOOK.md`](../playbooks/implement-feature/PLAYBOOK.md) |
| Persona de agente   | [`agents/architect/AGENT.md`](../agents/architect/AGENT.md) |
| Tópico de conhecimento | [`knowledge/practices/example-practice/`](../knowledge/practices/example-practice/) |

Os moldes **desta pasta** cobrem documentos avulsos, sem um lar próprio:

- [`adr.md`](adr.md) — registro de decisão arquitetural.
- [`api-contract.md`](api-contract.md) — contrato de API/evento entre aplicações.
- [`bug-report.md`](bug-report.md) — relato de defeito, base para o playbook `bug-fix`.

`automation/new-epic.js` e `automation/new-story.js` copiam dos exemplos
vivos acima (não desta pasta) ao gerar um épico/história novo.
