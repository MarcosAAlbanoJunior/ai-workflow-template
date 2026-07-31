# Contrato — `<nome da API/evento>`

> Contrato entre duas ou mais aplicações. Referenciado a partir de
> `applications/<app>/integrations.md` dos dois lados — não copie o conteúdo,
> aponte para este arquivo (ou, melhor ainda, para o contrato vivo no
> repositório de código, como um OpenAPI real).

**Tipo:** `<REST síncrono | evento assíncrono | gRPC | outro>`
**Fornecedor:** `<app que expõe/publica>`
**Consumidor(es):** `<app(s) que consomem>`

## Formato

> Descreva o payload/schema, ou referencie o arquivo real (ex.:
> `openapi.yaml` no repositório do app fornecedor) em vez de duplicá-lo aqui.

`<schema ou link para o schema>`

## Versionamento

> Como mudanças incompatíveis são comunicadas e adotadas pelos consumidores.

`<estratégia de versionamento>`

## Compatibilidade

> O que quebra do lado consumidor se este contrato mudar, e o que é seguro
> mudar sem aviso (ex.: campo novo opcional).

- **Mudança segura:** `<exemplo>`
- **Mudança que quebra:** `<exemplo>`
