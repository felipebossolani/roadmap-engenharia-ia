# Roadmap de Engenharia de IA

![Roadmap de Engenharia de IA](roadmap-engenharia-ia.png)

Um caminho para aprender a colocar sistemas de IA em produção, não só a escrever prompt.

São 11 etapas, da base de backend até arquitetura de produto. Cada etapa tem os tópicos e pelo menos três fontes para estudar.

Fontes marcadas com 🇧🇷 têm versão em português; com 🇺🇸, só em inglês.

Os tópicos das etapas 00 e 01 apontam para as etapas onde voltam a aparecer (**Conecta com**), e as etapas seguintes apontam de volta para eles (**Base em 00** e **Base em 01**).

```
Roadmap de Engenharia de IA
│
├── 00. Fundamentos de engenharia
│   ├── Backend
│   │   ├── HTTP e APIs
│   │   ├── Bancos de dados
│   │   ├── Filas e processamento assíncrono
│   │   ├── Resiliência
│   │   ├── Cache
│   │   ├── Observabilidade
│   │   └── Design de sistemas
│   └── Frontend
│       ├── Streaming na interface
│       ├── UX de latência e incerteza
│       └── Feedback e controle do usuário
│
├── 01. Fundamentos de LLM
│   ├── Transformers e atenção
│   ├── Inferência e decodificação
│   ├── Tokenização
│   └── Janela de contexto e limites
│
├── 02. Prompt e contexto
│   ├── Prompt e aprendizado em contexto
│   ├── Engenharia de contexto
│   ├── Saída estruturada e schemas
│   └── Decodificação restrita
│
├── 03. Representações
│   ├── Embeddings
│   ├── Busca por similaridade
│   ├── Bancos vetoriais
│   └── Recuperação híbrida
│
├── 04. RAG
│   ├── Chunking
│   ├── Busca híbrida
│   ├── Reranking
│   ├── Reescrita de consulta
│   └── GraphRAG
│
├── 05. Ferramentas e agentes
│   ├── Chamada de ferramentas
│   ├── Workflows agênticos
│   ├── Memória e estado do agente
│   ├── MCP
│   ├── A2A e interoperabilidade
│   └── Humano no loop
│
├── 06. Avaliação
│   ├── Evals
│   ├── Datasets de teste
│   ├── Métricas em produção
│   └── Tracing e depuração
│
├── 07. Segurança
│   ├── Guardrails
│   ├── Segurança de IA
│   └── Defesa contra prompt injection
│
├── 08. LLMOps e serving
│   ├── Escolha e roteamento de modelo
│   ├── Cache, latência e custo
│   ├── vLLM e TGI
│   ├── Quantização e batching
│   └── Ciclo de vida em produção
│
├── 09. Adaptação
│   ├── Fine-tuning
│   ├── PEFT
│   ├── LoRA e QLoRA
│   └── Distilação
│
└── 10. Avançado
    ├── IA multimodal
    ├── Grafos de conhecimento
    ├── Arquitetura de apps de IA
    └── Integração com o produto
```

---

## 00. Fundamentos de engenharia

Feature de IA cai em produção pelos mesmos motivos que qualquer outra: timeout, fila entupida, banco lento. E o usuário desiste pelos mesmos motivos: tela parada, erro mudo. Antes do modelo, a base.

No frontend, só o que muda por causa de IA. Framework de UI é outro roadmap.

### Backend

#### HTTP e APIs

Toda chamada de modelo é uma chamada HTTP, e resposta de LLM chega em streaming. Retry sem idempotência duplica cobrança e ação.

- [MDN: Visão geral do HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP) 🇧🇷
- [Usando eventos enviados pelo servidor (SSE), MDN](https://developer.mozilla.org/pt-BR/docs/Web/API/Server-sent_events/Using_server-sent_events) 🇧🇷
- [Designing robust and predictable APIs with idempotency, da Stripe](https://stripe.com/blog/idempotency) 🇺🇸
- [Microsoft REST API Guidelines](https://github.com/microsoft/api-guidelines) 🇺🇸

**Conecta com:** [02. Saída estruturada](#02-prompt-e-contexto) · [05. Chamada de ferramentas](#05-ferramentas-e-agentes)

#### Bancos de dados

Histórico de conversa, memória de agente e vetores moram em banco. Índice errado aparece como latência do "modelo".

- [Use The Index, Luke, de Markus Winand](https://use-the-index-luke.com/) 🇺🇸
- [PostgreSQL Exercises](https://pgexercises.com/) 🇺🇸
- [Intro to Database Systems, CMU 15-445](https://15445.courses.cs.cmu.edu/) 🇺🇸

**Conecta com:** [03. Bancos vetoriais](#03-representações) · [05. Memória e estado do agente](#05-ferramentas-e-agentes)

#### Filas e processamento assíncrono

Chamada de LLM leva segundos e falha com frequência. Ingestão de documentos e agentes longos não cabem num request síncrono.

- [Avoiding insurmountable queue backlogs, AWS Builders' Library](https://builder.aws.com/content/3EuRcgkTP1MI0c7zM8W6HL3WIqA/avoiding-insurmountable-queue-backlogs) 🇺🇸
- [Understanding Temporal: durable execution](https://docs.temporal.io/evaluate/understanding-temporal) 🇺🇸
- [Tutoriais do RabbitMQ](https://www.rabbitmq.com/tutorials) 🇺🇸
- [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/) 🇺🇸

**Conecta com:** [04. Ingestão para RAG](#04-rag) · [05. Workflows agênticos](#05-ferramentas-e-agentes) · [08. Batching](#08-llmops-e-serving)

#### Resiliência

Provedor de modelo devolve 429 e 529 com frequência. Timeout, retry com jitter e circuit breaker decidem se a feature degrada ou cai.

- [Timeouts, retries, and backoff with jitter, AWS Builders' Library](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) 🇺🇸
- [Exponential backoff and jitter, AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/) 🇺🇸
- [Addressing cascading failures, Google SRE Book](https://sre.google/sre-book/addressing-cascading-failures/) 🇺🇸
- [Circuit Breaker, de Martin Fowler](https://martinfowler.com/bliki/CircuitBreaker.html) 🇺🇸

**Conecta com:** [08. Escolha e roteamento de modelo](#08-llmops-e-serving)

#### Cache

Token é o custo que mais cresce. Cache certo corta custo e latência; cache errado serve resposta velha.

- [Caching challenges and strategies, AWS Builders' Library](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) 🇺🇸
- [Caching best practices, da AWS](https://aws.amazon.com/caching/best-practices/) 🇺🇸
- [Documentação do Redis](https://redis.io/docs/latest/) 🇺🇸

**Conecta com:** [08. Cache, latência e custo](#08-llmops-e-serving)

#### Observabilidade

Log, métrica e trace são a base de tracing de LLM. Sem isso, não dá para saber qual passo do agente errou.

- [Introdução à observabilidade, OpenTelemetry](https://opentelemetry.io/pt/docs/concepts/observability-primer/) 🇧🇷
- [Monitoring distributed systems, Google SRE Book](https://sre.google/sre-book/monitoring-distributed-systems/) 🇺🇸
- [Handling overload, Google SRE Book](https://sre.google/sre-book/handling-overload/) 🇺🇸

**Conecta com:** [06. Tracing e depuração](#06-avaliação) · [06. Métricas em produção](#06-avaliação)

#### Design de sistemas

O modelo é um componente lento, caro e não determinístico. O resto do sistema precisa ser desenhado em volta disso.

- [The System Design Primer](https://github.com/donnemartin/system-design-primer) 🇺🇸
- [Designing Data-Intensive Applications, de Martin Kleppmann](https://dataintensive.net/) 🇺🇸
- [The System Design Newsletter, de Neo Kim](https://newsletter.systemdesign.one/) 🇺🇸
- [The Architecture of Open Source Applications](https://aosabook.org/en/) 🇺🇸

**Conecta com:** [10. Arquitetura de apps de IA](#10-avançado)

### Frontend

#### Streaming na interface

Resposta de LLM chega aos pedaços. A interface precisa renderizar token a token, aceitar cancelamento e lidar com JSON incompleto.

- [Best practices to render streamed LLM responses, do Chrome](https://developer.chrome.com/docs/ai/render-llm-responses) 🇺🇸
- [Using readable streams, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Using_readable_streams) 🇺🇸
- [AbortController, MDN](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) 🇺🇸
- [AI SDK UI, da Vercel](https://ai-sdk.dev/docs/ai-sdk-ui/overview) 🇺🇸

**Conecta com:** [02. Saída estruturada](#02-prompt-e-contexto) · [HTTP e APIs](#http-e-apis)

#### UX de latência e incerteza

O modelo demora e erra. A interface mostra progresso, fontes e erro, em vez de fingir certeza.

- [Response times: the 3 important limits, NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/) 🇺🇸
- [Errors + Graceful Failure, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/errors-failing/) 🇺🇸
- [Explainability + Trust, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/explainability-trust/) 🇺🇸
- [The Shape of AI, padrões de UX para IA](https://www.shapeof.ai/) 🇺🇸

**Conecta com:** [04. Citação de fontes no RAG](#04-rag) · [08. Latência](#08-llmops-e-serving)

#### Feedback e controle do usuário

Polegar, edição e aprovação de ação são controle para o usuário e dado para o time. O dataset de eval começa aqui.

- [Feedback + Control, People + AI Guidebook (Google PAIR)](https://pair.withgoogle.com/chapter/feedback-controls/) 🇺🇸
- [Guidelines for Human-AI Interaction, da Microsoft](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) 🇺🇸

**Conecta com:** [05. Humano no loop](#05-ferramentas-e-agentes) · [06. Datasets de teste](#06-avaliação)

## 01. Fundamentos de LLM

Entender o que acontece entre o texto que entra e o token que sai.

Visão geral para começar:

- [Curso de LLM da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter1/1) 🇧🇷
- [Deep Dive into LLMs like ChatGPT, de Andrej Karpathy](https://www.youtube.com/watch?v=7xTGNNLPyMI) 🇺🇸

#### Transformers e atenção

A arquitetura por trás de todo LLM atual. Atenção explica por que contexto custa caro e por que embeddings funcionam.

- [The Illustrated Transformer, de Jay Alammar](https://jalammar.github.io/illustrated-transformer/) 🇺🇸
- [Attention in transformers, step-by-step, de 3Blue1Brown](https://www.3blue1brown.com/lessons/attention) 🇺🇸
- [Transformer Explainer, visualização interativa](https://poloclub.github.io/transformer-explainer/) 🇺🇸
- [Let's build GPT, de Andrej Karpathy](https://www.youtube.com/watch?v=kCc8FmEb1nY) 🇺🇸
- [Attention Is All You Need, o artigo original](https://arxiv.org/abs/1706.03762) 🇺🇸

**Conecta com:** [03. Embeddings](#03-representações) · [09. Fine-tuning](#09-adaptação)

#### Inferência e decodificação

O modelo gera um token por vez. Temperatura, amostragem e KV cache decidem qualidade, latência e custo.

- [How to generate text: decoding methods, da Hugging Face](https://huggingface.co/blog/how-to-generate) 🇺🇸
- [KV cache from scratch, da Hugging Face](https://huggingface.co/blog/kv-cache) 🇺🇸
- [Large transformer model inference optimization, de Lilian Weng](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/) 🇺🇸

**Conecta com:** [02. Decodificação restrita](#02-prompt-e-contexto) · [08. vLLM, quantização e batching](#08-llmops-e-serving)

#### Tokenização

O modelo não vê letras, vê tokens. Isso explica a cobrança por token, os erros com números e soletração, e o tamanho de chunk.

- [Tokenizers, capítulo 6 do curso da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter6/1) 🇧🇷
- [Let's build the GPT Tokenizer, de Andrej Karpathy](https://www.youtube.com/watch?v=zduSFxRajkE) 🇺🇸
- [Tiktokenizer, para ver como o texto vira token](https://tiktokenizer.vercel.app/) 🇺🇸

**Conecta com:** [04. Chunking](#04-rag) · [08. Cache, latência e custo](#08-llmops-e-serving)

#### Janela de contexto e limites

Caber na janela não quer dizer ser usado. A qualidade cai com contexto longo, e o meio da janela é o que o modelo mais ignora.

- [Context windows, documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/context-windows) 🇺🇸
- [Lost in the Middle: how language models use long contexts](https://arxiv.org/abs/2307.03172) 🇺🇸
- [Context Rot, da Chroma](https://www.trychroma.com/research/context-rot) 🇺🇸

**Conecta com:** [02. Engenharia de contexto](#02-prompt-e-contexto) · [04. RAG](#04-rag)

## 02. Prompt e contexto

O que você coloca na janela decide o que sai dela.

- [Engenharia de prompt, documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) 🇺🇸
- [Effective context engineering for AI agents, da Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) 🇺🇸
- [Structured Outputs, documentação da OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs) 🇺🇸
- [Outlines, biblioteca de decodificação restrita](https://github.com/dottxt-ai/outlines) 🇺🇸

**Base em 00:** [HTTP e APIs](#http-e-apis) · [Streaming na interface](#streaming-na-interface)

**Base em 01:** [Inferência e decodificação](#inferência-e-decodificação) · [Janela de contexto e limites](#janela-de-contexto-e-limites)

## 03. Representações

Como texto vira número, e como achar o vizinho mais parecido.

- [What are embeddings, de Vicki Boykis](https://vickiboykis.com/what_are_embeddings/) 🇺🇸
- [Sentence Transformers](https://sbert.net/) 🇺🇸
- [pgvector: busca vetorial dentro do PostgreSQL](https://github.com/pgvector/pgvector) 🇺🇸
- [FAISS, da Meta](https://github.com/facebookresearch/faiss) 🇺🇸

**Base em 00:** [Bancos de dados](#bancos-de-dados)

**Base em 01:** [Transformers e atenção](#transformers-e-atenção)

## 04. RAG

Buscar o trecho certo antes de pedir a resposta.

- [Contextual Retrieval, da Anthropic](https://www.anthropic.com/news/contextual-retrieval) 🇺🇸
- [GraphRAG, da Microsoft](https://microsoft.github.io/graphrag/) 🇺🇸
- [Documentação do LlamaIndex](https://developers.llamaindex.ai/python/framework/) 🇺🇸
- [What we learned from a year of building with LLMs](https://applied-llms.org/) 🇺🇸

**Base em 00:** [Filas e processamento assíncrono](#filas-e-processamento-assíncrono) · [UX de latência e incerteza](#ux-de-latência-e-incerteza)

**Base em 01:** [Tokenização](#tokenização) · [Janela de contexto e limites](#janela-de-contexto-e-limites)

## 05. Ferramentas e agentes

Do modelo que responde ao sistema que age.

- [Building effective agents, da Anthropic](https://www.anthropic.com/engineering/building-effective-agents) 🇺🇸
- [Model Context Protocol](https://modelcontextprotocol.io/) 🇺🇸
- [Agent2Agent Protocol](https://a2a-protocol.org/) 🇺🇸
- [AI Agents for Beginners, da Microsoft](https://github.com/microsoft/ai-agents-for-beginners) 🇧🇷
- [Agent Engineer, de Addy Osmani](https://addyosmani.com/agents/) 🇺🇸

**Base em 00:** [Filas e processamento assíncrono](#filas-e-processamento-assíncrono) · [Bancos de dados](#bancos-de-dados) · [Feedback e controle do usuário](#feedback-e-controle-do-usuário)

## 06. Avaliação

Sem eval, toda mudança é chute.

- [Your AI product needs evals, de Hamel Husain](https://hamel.dev/blog/posts/evals/) 🇺🇸
- [Task-specific LLM evals, de Eugene Yan](https://eugeneyan.com/writing/evals/) 🇺🇸
- [Convenções de GenAI do OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/gen-ai/) 🇺🇸

**Base em 00:** [Observabilidade](#observabilidade) · [Feedback e controle do usuário](#feedback-e-controle-do-usuário)

## 07. Segurança

Todo texto que entra no modelo pode ser uma instrução de quem ataca.

- [OWASP Top 10 para aplicações com LLM](https://genai.owasp.org/llm-top-10/) 🇺🇸
- [Prompt injection, por Simon Willison](https://simonwillison.net/tags/prompt-injection/) 🇺🇸
- [NeMo Guardrails, da NVIDIA](https://github.com/NVIDIA/NeMo-Guardrails) 🇺🇸

## 08. LLMOps e serving

Rodar barato, rápido e sem cair.

- [Documentação do vLLM](https://docs.vllm.ai/) 🇺🇸
- [Text Generation Inference, da Hugging Face](https://huggingface.co/docs/text-generation-inference) 🇺🇸
- [Patterns for building LLM-based systems, de Eugene Yan](https://eugeneyan.com/writing/llm-patterns/) 🇺🇸
- [Prompt caching, documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) 🇺🇸

**Base em 00:** [Resiliência](#resiliência) · [Cache](#cache) · [Filas e processamento assíncrono](#filas-e-processamento-assíncrono)

**Base em 01:** [Inferência e decodificação](#inferência-e-decodificação) · [Tokenização](#tokenização)

## 09. Adaptação

Quando o prompt não basta, mexer no modelo.

- [Documentação do PEFT, da Hugging Face](https://huggingface.co/docs/peft) 🇺🇸
- [LoRA, o artigo original](https://arxiv.org/abs/2106.09685) 🇺🇸
- [QLoRA, o artigo original](https://arxiv.org/abs/2305.14314) 🇺🇸
- [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531) 🇺🇸
- [Documentação do Unsloth](https://unsloth.ai/docs) 🇺🇸

**Base em 01:** [Transformers e atenção](#transformers-e-atenção)

## 10. Avançado

Juntar tudo em um produto.

- [Building a generative AI platform, de Chip Huyen](https://huyenchip.com/2024/07/25/genai-platform.html) 🇺🇸
- [AI Engineering, livro de Chip Huyen](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) 🇺🇸
- [Visão, documentação da Anthropic](https://platform.claude.com/docs/en/build-with-claude/vision) 🇺🇸
- [GraphAcademy, cursos gratuitos de grafos da Neo4j](https://graphacademy.neo4j.com/) 🇺🇸

**Base em 00:** [Design de sistemas](#design-de-sistemas)

---

## Créditos

Estrutura baseada no roadmap de [Neo Kim](https://x.com/systemdesignone). A etapa 00 veio de um comentário no post original.

A imagem é gerada a partir de [`roadmap/roadmap.html`](roadmap/roadmap.html). Para regerar: `./roadmap/render.sh`.

Achou uma fonte melhor ou em português? Abra um PR.

Conteúdo sob licença CC BY 4.0.
