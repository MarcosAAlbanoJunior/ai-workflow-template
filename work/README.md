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

### Da documentação e do Jira até a spec aqui

O caminho comum: alguém (tipicamente o Tech Lead) escreve a documentação de
negócio/técnica num Confluence (ou equivalente) e cria o Épico com suas
Histórias/Tasks/Sub-tasks no Jira. Isso **não substitui** a spec aqui — os
dois são fontes complementares (ver "Rastreador × spec" no
[`AGENTS.md`](../AGENTS.md)): o Confluence guarda a documentação completa e o
Jira o fluxo/status; **esta pasta guarda o conteúdo que a IA e o time
implementam contra**, destilado do resto.

**Com MCP do Atlassian configurado** (Jira + Confluence — ver
[`workspace.yaml: integrations:`](../workspace.yaml)), o pedido é simples:
diga à IA **"cria a spec do épico `<ID-do-Jira>`"**. Ela busca o épico, as
histórias, as tasks/sub-tasks e o(s) documento(s) linkado(s) de Confluence
diretamente via MCP, e segue os passos abaixo sozinha — incluindo destilar o
PRD/ERD/EDD (ela lê o documento inteiro via MCP, mas escreve só o essencial
no `requirements.md`/`design.md`, mantendo o link em `references:`). O único
ponto que costuma precisar de confirmação humana é **qual task vai para qual
`app`/`camada`** — o Jira não sabe o mapeamento para
[`applications/<id>/`](../applications/); a IA pode arriscar um palpite pelo
texto da task, mas vale conferir.

**Sem MCP** (ou se preferir fazer manualmente), os mesmos passos, com você
fornecendo o conteúdo:

1. **Crie a pasta do épico**, com o ID do Jira:
   `node automation/new-epic.js <ID-do-Jira> <slug> "<título>"`.
2. **Preencha `epic.yaml: references:`** com os links do PRD/ERD/EDD no
   Confluence — é o rastro de volta à documentação completa.
3. **Preencha `requirements.md` e `design.md` do épico** com o essencial
   *destilado* do PRD/ERD/EDD — **não copie os documentos inteiros.** Se a
   fonte mudar depois, duas cópias divergem; uma referência não.
4. **Para cada História do Jira**, rode
   `node automation/new-story.js <epic-dir> <ID-da-história> <slug> "<título>"`
   e traduza a descrição/critério de aceite da Jira Story para critérios em
   notação **EARS** no `requirements.md` da história.
5. **Preencha `tasks.md`** com as Tasks/Sub-tasks do Jira, etiquetadas com
   `app`/`camada` (ver [`applications/`](../applications/)).

Quem faz isso não é fixo — pode ser o Tech Lead (que já tem o contexto do
Confluence) ou o primeiro dev que pegar a primeira história do épico. O que
importa é que a spec exista **antes** de alguém rodar
[`automation/start-story.js`](../automation/start-story.js) nela.

**Importante mesmo com MCP:** Jira e Confluence são alcançados remotamente
pela IA, mas **repositórios de código não** — não há acesso remoto a Git.
Criar a spec não precisa do repo do app aberto; **implementar** a história,
sim (ver "Modo workspace" no [`AGENTS.md`](../AGENTS.md)).
