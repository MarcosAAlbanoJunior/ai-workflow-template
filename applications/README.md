# Applications

> Uma pasta por **aplicação** — cada uma com seu próprio repositório de código.
> Aqui vive o conhecimento **permanente** sobre a aplicação: o que ela é, como é
> feita, com o que integra e quais convenções segue. Isto **não é código** — é o
> contexto que uma IA precisa carregar antes de tocar naquele app.
>
> Por que separado de `knowledge/`? `knowledge/` é conhecimento genérico e
> reutilizável entre apps (ex.: "como usar Spring"); aqui é o conhecimento
> **específico** de uma aplicação (ex.: "como ESTE app usa Spring, e por quê").
>
> Uma história em `work/active/` referencia as apps que toca pelo `id` usado
> aqui (mesmo `id` do `application.yaml`). A IA carrega só a(s) pasta(s) das
> apps citadas na história — nunca todas.

## Estrutura por aplicação

```
applications/<app-id>/
├── application.yaml   # metadados: repo, stack, camada, time responsável
├── overview.md         # o que a aplicação faz, para quem
├── architecture.md      # como é estruturada internamente
├── conventions.md       # convenções de código específicas (se diferem do genérico)
├── integrations.md      # com o que ela conversa (outras apps, filas, APIs externas)
└── deployment.md        # como é implantada, ambientes, pipelines
```

## Como adicionar uma aplicação

1. Copie a pasta [`example-app/`](example-app/) e renomeie para o `id` da sua app.
2. Preencha o `application.yaml` primeiro — é o que a automação e a IA leem.
3. Preencha os `.md` que fizerem sentido; apague os que não se aplicam.
4. Referencie o `id` nas histórias de `work/active/` que tocam essa app.
