# Por que este modelo — specs no repositório da aplicação, uma por work item

> Relatório de decisão. Registra **por que** o template tem a forma que tem
> quando a ferramenta principal é o **Kiro**, com base na documentação oficial
> e no estado da prática em 2026.
>
> Este arquivo é **meta**: documenta o template, não a aplicação. Ao usar o
> template num repositório real, apague-o (ou mova para o repositório
> compartilhado do time, onde ele existe uma vez só).

## Resumo da decisão

| | |
| --- | --- |
| **Onde a spec vive** | No repositório da aplicação, em `.kiro/specs/<ID>-<slug>/` |
| **Granularidade** | Uma spec por **work item** (story, task, bug grande, spike) — não por épico |
| **Quando nasce** | Sob demanda, quando o dev pega o item — não no refinamento |
| **Quem costura o épico** | O rastreador (Jira), com a documentação no Confluence |
| **O que fica compartilhado** | Só o que é cross-app: convenções comuns, ADRs, registro de aplicações |

**Contexto:** um time de 6 engenheiros, 5 aplicações backend e 1 frontend,
usando Kiro como ferramenta principal e GitHub Copilot como apoio. Jira e
Confluence acessíveis por MCP; **repositórios de código só localmente**.
Orçamento de tokens limitado.

---

## As evidências, e o que cada uma implica

### 1. A recomendação oficial do Kiro é spec junto do código

A documentação de boas práticas é explícita:

> *"Store specs directly in your project repository alongside the code they
> describe. This keeps all project artifacts together and maintains the
> connection between requirements and implementation."*

**Implicação:** manter as specs num repositório separado significa remar contra
o fluxo nativo da ferramenta principal. Todo mecanismo construído para
contornar isso (geração de view, sincronização, hooks de `pull`/`checkout`) é
custo permanente de manutenção para recuperar algo que já viria de graça.

### 2. O Kiro recomenda várias specs pequenas, não uma monolítica

A doc recomenda criar **specs separadas por feature** em vez de uma única spec
para o projeto inteiro, com uma estrutura de exemplo do tipo
`user-authentication/`, `product-catalog/`, `shopping-cart/`.

**Implicação:** uma story do Jira é exatamente do tamanho de uma "feature" na
acepção do Kiro. Uma spec por épico, com histórias como seções, é maior que a
unidade que a ferramenta espera — e cria disputa de arquivo (ver §6).

### 3. O repositório central de specs existe, mas para outra coisa

Para compartilhamento entre projetos, a doc recomenda *"establish a dedicated
repository for shared specifications that multiple projects can reference"*,
ligado por **submodules, package references ou symlinks**.

**Implicação:** o repositório central é a recomendação para **especificações
compartilhadas** — o caso minoritário. Usá-lo como casa de todo o trabalho do
dia a dia é aplicar a exceção como regra.

### 4. Multi-root funciona, e resolve o acesso a outros repositórios

A doc de multi-root workspaces confirma:

- o Kiro lê `.kiro/` **de cada root**;
- as specs de todos os roots aparecem numa **lista unificada**, com o nome do
  root ao lado de cada uma;
- steering `always` carrega **independente do root** em que o agente atua;
  steering `fileMatch` carrega **só** quando ele mexe em arquivo daquele root;
- indexação de código e repository maps cobrem **todos** os roots.

**Implicação dupla.** Primeiro: o modelo funciona — abrir a aplicação + o
repositório compartilhado lado a lado entrega as regras comuns em qualquer
root. Segundo, e mais importante: **quando a IA precisa entender outra
aplicação, ela não "vai buscar" — o repositório já está aberto e indexado.**
O argumento de que specs centralizadas facilitam a visão cross-app perde força.

### 5. O Kiro tem quatro modos de carregamento de contexto

| Modo | Quando carrega |
| ---- | -------------- |
| `always` | Toda interação |
| `fileMatch` | Só ao mexer em arquivos que casam um glob |
| `manual` | Só quando citado com `#nome` |
| `auto` | Sozinho, quando o pedido casa com a `description` |

Há ainda `#[[file:<caminho>]]`, que injeta um arquivo **vivo** do repositório
(um OpenAPI, um schema) em vez de uma cópia que envelhece.

**Implicação:** o custo de contexto é uma escolha, não um dado. Um procedimento
usado uma vez por story — como criar a spec — não precisa ser pago em toda
sessão de implementação. É por isso que
[`.kiro/steering/criar-spec.md`](.kiro/steering/criar-spec.md) usa `auto`: ele
entra quando alguém pede uma spec e fica fora do resto do tempo.

### 6. O consenso de 2026: drift vem de spec que não muda junto com o código

O material corrente sobre *living specs* converge num ponto: times versionam o
código gerado por agentes mas negligenciam versionar a spec que o produziu, e
**o drift só para quando as decisões de implementação voltam para a spec na
mesma mudança**.

**Implicação — e é o argumento mais forte de todos:** spec e código em
repositórios diferentes **não cabem no mesmo Pull Request**. O revisor vê a
implementação sem ver o que foi combinado, e "mantenha a spec atualizada" vira
uma regra de disciplina que depende de cada pessoa lembrar. Com a spec no mesmo
repositório, ela entra no mesmo PR e no mesmo merge: a consistência deixa de
ser hábito e passa a ser **estrutura**.

### 7. Documentação viva (Confluence) não é substrato operacional

O material sobre agentes e conhecimento disperso é consistente: agentes não
conseguem confiar em arquivos espalhados e páginas desatualizadas; quando a
spec está numa wiki e o código está no repositório, **ninguém sabe qual dos
dois é o atual**.

**Implicação:** Confluence permanece excelente para **intenção** (PRD/EDD/ERD),
escrita por Produto e Tech Lead. Como contrato de execução ele falha em quatro
pontos: não é versionado com o código, não tem diff, não passa por revisão de
PR, e exige uma ida ao MCP por sessão — exatamente o custo de token que se quer
evitar.

---

## Como as evidências viraram o modelo

| Decisão | Evidência |
| ------- | --------- |
| Spec em `.kiro/specs/` do repo da aplicação | §1, §6 |
| Uma spec por work item, não por épico | §2, §6 |
| Spec criada sob demanda, não no refinamento | §6 (a spec nasce no branch e morre no merge, junto com o código) |
| Procedimento de criar spec em steering `auto` | §5 |
| Mapa de módulos e comandos no `AGENTS.md` | §5 (contexto explícito é mais barato que exploração) |
| Contrato mora no repositório produtor | §6 (contrato é código, versionado com quem o implementa) |
| Repositório compartilhado só para o cross-app | §3 |
| Épico costurado pelo rastreador | §4 (o índice já existe; duplicá-lo cria uma segunda verdade) |
| Confluence permanece como intenção | §7 |

---

## O que foi descartado, e por quê

**Repositório separado só para specs de trabalho** — contraria §1, exige um
mecanismo de sincronização permanente, e impede spec e código no mesmo PR (§6).
Continua fazendo sentido para o caso que a própria doc do Kiro descreve:
especificações **compartilhadas** entre aplicações.

**Uma spec por épico** — duas pessoas em stories diferentes do mesmo épico, em
branches diferentes, editam o mesmo `tasks.md`. O conflito de merge não é
eventual: acontece no segundo PR que mergear, sempre. Uma spec por item elimina
a disputa por construção.

**Branch centralizadora do épico** — um branch existe **dentro de um
repositório**; ele não consegue centralizar um épico que atravessa backend e
frontend, porque não há branch em comum. Além disso, branch de longa duração
para documento acumula divergência e mantém a spec fora da `main` — o pior dos
dois mundos.

**Specs no Confluence** — §7.

**Criar todas as specs do épico no refinamento** — gera spec para story que
será repriorizada ou cancelada, e a spec envelhece entre a criação e a
implementação. Sob demanda, quem implementa escreve com o estado real do código
na mão.

---

## O que este modelo custa

Um relatório que só lista vantagens não serve para decidir. Os custos reais:

1. **O épico fica fatiado entre repositórios.** Ninguém vê o todo num único
   lugar do código. Mitigação: o épico do Jira e o EDD do Confluence são esse
   lugar — mas é preciso que estejam de fato preenchidos.

2. **Contrato entre back e front precisa de acordo prévio.** Se os dois lados
   criarem spec de forma independente, cada um assume um payload. Mitigação: o
   contrato é decidido no refinamento (EDD) ou definido pela aplicação
   produtora; o consumidor registra a dependência em vez de inventar formato.

3. **Seis `AGENTS.md` para manter** em vez de um. Mitigação: cada um descreve o
   próprio repositório e é atualizado no mesmo PR que muda a realidade — o que
   é justamente o que impede o apodrecimento. O que é comum aos seis vive no
   repositório compartilhado.

4. **Conhecimento comum exige um segundo root aberto.** Custo baixo (é
   configuração de workspace), mas é uma etapa a mais no onboarding.

---

## Quando reavaliar

Este modelo é dimensionado para o time atual. Revise se:

- **a maioria dos épicos passar a gerar código em mais de um repositório na
  mesma sprint** — nesse cenário a casa única do épico começa a se pagar;
- **o número de aplicações crescer muito** (dezenas), tornando a replicação de
  convenções mais cara que a centralização;
- **o time crescer para vários times**, quando specs compartilhadas viram a
  regra e não a exceção — o caso do §3.

**Teste empírico barato, antes de qualquer mudança:** olhe os últimos 10
épicos. Conte quantos produziram código em mais de um repositório na mesma
sprint. Se for minoria, este modelo está certo.

---

## Fontes

- [Kiro — Specs best practices](https://kiro.dev/docs/specs/best-practices/)
- [Kiro — Multi-root Workspaces](https://kiro.dev/docs/editor/multi-root-workspaces/)
- [Kiro — Steering](https://kiro.dev/docs/steering/)
- [Kiro — blog: Multi-root workspaces](https://kiro.dev/blog/multi-root-workspaces/)
- [Augment Code — Living specs for AI agent development](https://www.augmentcode.com/guides/living-specs-for-ai-agent-development)
- [Specularis — Canonical specs that agents trust](http://specularis.org/blog/canonical-specs-that-agents-trust)
- [Kiro showcase — Automating changes across several repos](https://dev.to/dvddpl/kiro-showcase-automating-changes-across-several-repos-with-spec-driven-development-and-custom-8bo)

*Pesquisa feita em agosto de 2026. As documentações do Kiro evoluem — revalide
os pontos §1, §3 e §5 antes de tomar uma decisão grande com base neste texto.*
