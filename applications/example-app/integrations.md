# Integrações — `<example-app>`

> Com o que esta aplicação conversa: outras aplicações, filas, APIs externas,
> bancos compartilhados. Uma IA que vai mexer numa integração precisa saber o
> contrato e o impacto antes de mudar algo.
>
> Molde: uma entrada por integração. Prefira referenciar um contrato vivo (ex.:
> um OpenAPI no repo do app) a colar uma cópia que envelhece.

## `<nome da integração>`

- **Tipo:** `<ex.: REST síncrono, evento assíncrono, banco compartilhado>`
- **Com quem:** `<outra aplicação / serviço externo>`
- **Contrato:** `<link/caminho para o contrato — ex.: OpenAPI, schema de evento>`
- **Direção:** `<esta app chama / é chamada / ambos>`
- **Impacto de mudança:** `<o que quebra do outro lado se isto mudar>`
