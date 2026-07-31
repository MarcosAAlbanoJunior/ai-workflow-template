# Knowledge

> Conhecimento **permanente e reutilizável**, independente de qualquer
> aplicação ou história específica. É aqui que fica "como usamos Java", "como
> fazemos DDD neste time", "nossos padrões de segurança" — escrito **uma vez**
> e referenciado por todas as histórias/aplicações que precisarem, em vez de
> re-explicado a cada spec.
>
> Diferença de `applications/`: `knowledge/` é genérico (vale para qualquer
> app que use aquela tecnologia/prática); `applications/<app>/` é específico
> (como ESTA app usa aquilo, e por quê).

## Taxonomia

```
knowledge/
├── languages/      # convenções e idiomas de uma linguagem (Java, TypeScript...)
├── frameworks/      # como o time usa um framework (Spring, React...)
├── platforms/       # plataformas e infraestrutura (AWS, Kafka, PostgreSQL...)
├── practices/        # práticas transversais (DDD, testes, segurança, observabilidade...)
└── architecture/     # padrões e princípios arquiteturais de referência
```

## Como um agente consome isto

1. Uma história (`work/active/**/story.yaml`) declara `knowledge: [...]` com os
   tópicos relevantes — **só esses** são carregados, nunca a pasta inteira.
2. Uma aplicação (`applications/<app>/application.yaml`) também pode listar
   `relevant_knowledge` — os tópicos que qualquer trabalho nessa app deve
   considerar por padrão.
3. Um [playbook](../playbooks/) pode referenciar tópicos que todo trabalho
   daquele tipo (ex.: "correção de bug de segurança") deve carregar.

Isto é o que mantém o consumo de contexto baixo em um workspace com muitos
tópicos: a IA resolve um pequeno grafo de referências, não varre tudo.

## Como adicionar um tópico

1. Escolha a categoria (`languages/`, `frameworks/`, `platforms/`, `practices/`,
   `architecture/`) e crie `<categoria>/<topico>/README.md`.
2. Escreva o conteúdo como você escreveria para um novo integrante do time:
   direto, com exemplos, sem redundância com o que já está no `AGENTS.md`.
3. Referencie o caminho (`<categoria>/<topico>`) nos `story.yaml` ou
   `application.yaml` que precisarem dele.

> Veja o molde em [`practices/example-practice/README.md`](practices/example-practice/README.md).
