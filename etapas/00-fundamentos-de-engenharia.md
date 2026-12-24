# 00. Fundamentos de engenharia

Feature de IA cai em produção pelos mesmos motivos que qualquer outra: timeout, fila entupida, banco lento. E o usuário desiste pelos mesmos motivos: tela parada, erro mudo. Antes do modelo, a base.

No frontend, só o que muda por causa de IA. Framework de UI é outro roadmap.

## Backend

### HTTP e APIs

Toda chamada de modelo é uma chamada HTTP, e resposta de LLM chega em streaming. Retry sem idempotência duplica cobrança e ação.

- ⭐ [MDN: Visão geral do HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP) 🇧🇷
- [Usando eventos enviados pelo servidor (SSE), MDN](https://developer.mozilla.org/pt-BR/docs/Web/API/Server-sent_events/Using_server-sent_events) 🇧🇷
- [Designing robust and predictable APIs with idempotency, da Stripe](https://stripe.com/blog/idempotency) 🇺🇸
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines) 🇺🇸

**Conecta com:** [02. Saída estruturada](02-prompt-e-contexto.md#saída-estruturada-e-schemas) · [05. Chamada de ferramentas](05-ferramentas-e-agentes.md#chamada-de-ferramentas)

### Bancos de dados

Histórico de conversa, memória de agente e vetores moram em banco. Índice errado aparece como latência do "modelo".

- ⭐ [Use The Index, Luke, de Markus Winand](https://use-the-index-luke.com/) 🇺🇸
- [PostgreSQL Exercises](https://pgexercises.com/) 🇺🇸
- [Intro to Database Systems, CMU 15-445 (aulas no YouTube)](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5) 🇺🇸
- [Otimizando o desempenho de consultas do PostgreSQL, AWS Prescriptive Guidance](https://docs.aws.amazon.com/pt_br/prescriptive-guidance/latest/postgresql-query-tuning/introduction.html) 🇧🇷

**Conecta com:** [03. Bancos vetoriais](03-representacoes.md#bancos-vetoriais) · [05. Memória e estado do agente](05-ferramentas-e-agentes.md#memória-e-estado-do-agente)

### Filas e processamento assíncrono

Chamada de LLM leva segundos e falha com frequência. Ingestão de documentos e agentes longos não cabem num request síncrono.

- ⭐ [Prevenção de backlogs intransponíveis de filas, AWS Builders' Library](https://aws.amazon.com/pt/builders-library/avoiding-insurmountable-queue-backlogs/) 🇧🇷
- [Understanding Temporal: durable execution](https://docs.temporal.io/evaluate/understanding-temporal) 🇺🇸
- [Tutoriais do RabbitMQ](https://www.rabbitmq.com/tutorials) 🇺🇸
- [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/) 🇺🇸

**Conecta com:** [04. Ingestão para RAG](04-rag.md#parsing-e-ingestão-de-documentos) · [05. Workflows agênticos](05-ferramentas-e-agentes.md#workflows-agênticos) · [08. Batching](08-llmops-e-serving.md#quantização-e-batching)

### Resiliência

Provedor de modelo devolve 429 e 529 com frequência. Timeout, retry com jitter e circuit breaker decidem se a feature degrada ou cai.

- ⭐ [Tempos limite, novas tentativas e recuo com jitter, AWS Builders' Library](https://aws.amazon.com/pt/builders-library/timeouts-retries-and-backoff-with-jitter/) 🇧🇷
- [Exponential backoff and jitter, AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/) 🇺🇸
- [Addressing cascading failures, Google SRE Book](https://sre.google/sre-book/addressing-cascading-failures/) 🇺🇸
- [Circuit Breaker, de Martin Fowler](https://martinfowler.com/bliki/CircuitBreaker.html) 🇺🇸

**Conecta com:** [08. Escolha e roteamento de modelo](08-llmops-e-serving.md#escolha-e-roteamento-de-modelo)

### Cache

Token é o custo que mais cresce. Cache certo corta custo e latência; cache errado serve resposta velha.

- ⭐ [Caching challenges and strategies, AWS Builders' Library](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) 🇺🇸
- [Caching best practices, da AWS](https://aws.amazon.com/caching/best-practices/) 🇺🇸
- [Documentação do Redis](https://redis.io/docs/latest/) 🇺🇸
- [Padrão Cache-Aside, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/architecture/patterns/cache-aside) 🇧🇷

**Conecta com:** [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo)

### Observabilidade

Log, métrica e trace são a base de tracing de LLM. Sem isso, não dá para saber qual passo do agente errou.

- ⭐ [Introdução à observabilidade, OpenTelemetry](https://opentelemetry.io/pt/docs/concepts/observability-primer/) 🇧🇷
- [Monitoring distributed systems, Google SRE Book](https://sre.google/sre-book/monitoring-distributed-systems/) 🇺🇸
- [Handling overload, Google SRE Book](https://sre.google/sre-book/handling-overload/) 🇺🇸

**Conecta com:** [06. Tracing e depuração](06-avaliacao.md#tracing-e-depuração) · [06. Métricas em produção](06-avaliacao.md#métricas-em-produção)

### Design de sistemas

O modelo é um componente lento, caro e não determinístico. O resto do sistema precisa ser desenhado em volta disso.

- ⭐ [The System Design Primer](https://github.com/donnemartin/system-design-primer) 🇺🇸
- [Designing Data-Intensive Applications, de Martin Kleppmann](https://dataintensive.net/) 🇺🇸
- [The System Design Newsletter, de Neo Kim](https://newsletter.systemdesign.one/) 🇺🇸
- [The Architecture of Open Source Applications](https://aosabook.org/en/) 🇺🇸

**Conecta com:** [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Frontend

### Streaming na interface

Resposta de LLM chega aos pedaços. A interface precisa renderizar token a token, aceitar cancelamento e lidar com JSON incompleto.

- ⭐ [Best practices to render streamed LLM responses, do Chrome](https://developer.chrome.com/docs/ai/render-llm-responses) 🇺🇸
- [Using readable streams, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams) 🇺🇸
- [AbortController, MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) 🇺🇸
- [AI SDK UI, da Vercel](https://ai-sdk.dev/docs/ai-sdk-ui/overview) 🇺🇸

**Conecta com:** [02. Saída estruturada](02-prompt-e-contexto.md#saída-estruturada-e-schemas) · [HTTP e APIs](#http-e-apis)

### UX de latência e incerteza

O modelo demora e erra. A interface mostra progresso, fontes e erro, em vez de fingir certeza.

- ⭐ [Errors + Graceful Failure, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/errors-failing/) 🇺🇸
- [Response times: the 3 important limits, NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/) 🇺🇸
- [Explainability + Trust, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/explainability-trust/) 🇺🇸
- [The Shape of AI, padrões de UX para IA](https://www.shapeof.ai/) 🇺🇸

**Conecta com:** [04. Citação de fontes no RAG](04-rag.md#citação-e-grounding) · [08. Latência](08-llmops-e-serving.md#cache-latência-e-custo)

### Feedback e controle do usuário

Polegar, edição e aprovação de ação são controle para o usuário e dado para o time. O dataset de eval começa aqui.

- ⭐ [Feedback + Control, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/feedback-controls/) 🇺🇸
- [Guidelines for Human-AI Interaction, da Microsoft](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) 🇺🇸
- [Machine learning, Human Interface Guidelines da Apple](https://developer.apple.com/design/human-interface-guidelines/machine-learning) 🇺🇸

**Conecta com:** [05. Humano no loop](05-ferramentas-e-agentes.md#humano-no-loop) · [06. Datasets de teste](06-avaliacao.md#datasets-de-teste)

## No projeto

O [Radar de vagas](https://radar-vagas.fbossolani.workers.dev) é o projeto prático deste roadmap: coleta vagas de tecnologia das páginas de carreira de empresas brasileiras. Na etapa 00 ainda não tem IA, só a base que vai aguentar o modelo depois. Código na tag [`etapa-00`](https://github.com/felipebossolani/radar-vagas/tree/etapa-00).

| Tópico | No Radar |
|---|---|
| [HTTP e APIs](#http-e-apis) | API com validação de entrada e erros em JSON: [`src/api.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-00/src/api.ts) |
| [Bancos de dados](#bancos-de-dados) | D1 (SQLite) com migrações versionadas e índices para a busca: [`migrations/`](https://github.com/felipebossolani/radar-vagas/tree/etapa-00/migrations) |
| [Filas e processamento assíncrono](#filas-e-processamento-assíncrono) | Um agendamento põe uma mensagem por empresa na fila, e só vaga nova ou alterada é gravada: [`src/crawl.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-00/src/crawl.ts) |
| [Resiliência](#resiliência) | Timeout, retry com backoff e jitter, fila de mensagens mortas, e lista vazia não apaga vagas: [`src/http.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-00/src/http.ts) |
| [Cache](#cache) | `Cache-Control` nas respostas da API |
| [Observabilidade](#observabilidade) | Logs estruturados em JSON de cada coleta |

## Você domina quando

- [ ] Sua API devolve a resposta do modelo em streaming, e o cliente consegue cancelar no meio.
- [ ] Um job assíncrono sobrevive a 429 do provedor com retry, backoff e idempotência, sem duplicar efeito.
- [ ] Você encontra o passo lento de um request olhando o trace, não o log.
- [ ] Você sabe onde colocaria cache, e o que invalida cada um.
- [ ] A interface mostra progresso, erro e fonte, e guarda o feedback do usuário.

---

[Índice](../README.md) · [01. Fundamentos de LLM →](01-fundamentos-de-llm.md)
