# Work

> O trabalho **temporário**: épicos e histórias em andamento. Ao contrário de
> `applications/`, `knowledge/`, `playbooks/` etc. (que mudam devagar e servem
> de referência), o que está aqui tem prazo de validade — nasce, é implementado,
> e vai para o arquivo.
>
> **Estrutura aninhada de verdade** (ao contrário de `.kiro/specs/`, que só
> aceita pastas diretas): aqui um épico é uma pasta e cada história é uma
> subpasta dele. Isso é possível porque o **Kiro não lê este diretório
> diretamente** — ele lê uma *view* gerada e achatada em `.kiro/specs/` (veja
> [`automation/sync-kiro.js`](../automation/sync-kiro.js)). O canônico vive
> aqui; a ferramenta consome uma projeção.

## Ciclo de vida

```
work/
├── active/     ← épicos e histórias em andamento
│   └── <EPIC>/
│       ├── epic.yaml · requirements.md · design.md
│       └── <STORY>/
│           ├── story.yaml · requirements.md · design.md · tasks.md · handoff.md
└── archive/    ← épicos concluídos (todas as histórias fechadas no rastreador)
    └── <EPIC>/  ← mesma estrutura, só que fora do "hot path"
```

- **`active/`** é o que a IA e os devs consultam no dia a dia. Mantenha só o
  que está de fato em andamento — isso reduz o que precisa ser escaneado e o
  que aparece na view gerada para o Kiro.
- **`archive/`** existe para o histórico não se acumular para sempre em
  `active/`. Mover um épico para cá é uma operação de **arquivo**, não de
  reescrita: a estrutura interna não muda.
- Um épico só migra para `archive/` quando **todas** as suas histórias estão
  concluídas no rastreador (Jira) — não antes.

## Regras

- **Um agente atua em uma história, task ou sub-task por vez** (regra em
  [`AGENTS.md`](../AGENTS.md) e [`workspace.yaml`](../workspace.yaml)).
- **Status e atribuição vêm do rastreador (Jira)** — nunca escreva isso aqui.
- Ao concluir uma sub-task: marque no `tasks.md`, atualize o `handoff.md` da
  história, e faça `pull`/`push` **deste repositório de specs**.
- No repositório de **código** do app: edite, mas **nunca** commite ou dê push.

## Como criar um épico/história novos

Use os moldes em [`templates/`](../templates/), ou o script
[`automation/new-epic.js`](../automation/new-epic.js) /
[`automation/new-story.js`](../automation/new-story.js) para gerar o esqueleto.
Veja um exemplo completo em
[`active/PROJ-100-exemplo-epico/`](active/PROJ-100-exemplo-epico/).
