# 04. RAG

Buscar o trecho certo antes de pedir a resposta.

**Base em 00:** [Bancos de dados](00-fundamentos-de-engenharia.md#bancos-de-dados) · [Filas e processamento assíncrono](00-fundamentos-de-engenharia.md#filas-e-processamento-assíncrono) · [UX de latência e incerteza](00-fundamentos-de-engenharia.md#ux-de-latência-e-incerteza)

**Base em 01:** [Tokenização](01-fundamentos-de-llm.md#tokenização) · [Janela de contexto e limites](01-fundamentos-de-llm.md#janela-de-contexto-e-limites)

**Base em 02:** [Engenharia de contexto](02-prompt-e-contexto.md#engenharia-de-contexto)

**Base em 03:** [Embeddings](03-representacoes.md#embeddings) · [Busca por similaridade](03-representacoes.md#busca-por-similaridade) · [Bancos vetoriais](03-representacoes.md#bancos-vetoriais)

Visão geral para começar:

- [RAG e IA generativa, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/retrieval-augmented-generation-overview) 🇧🇷
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, o artigo original](https://arxiv.org/abs/2005.11401) 🇺🇸

## Parsing e ingestão de documentos

PDF, planilha e HTML chegam bagunçados. Se a tabela vira sopa de texto na ingestão, nenhum retriever salva a resposta depois.

- ⭐ [Docling, conversão de documentos para IA](https://github.com/docling-project/docling) 🇺🇸
- [Marker, PDF para Markdown e JSON](https://github.com/datalab-to/marker) 🇺🇸
- [Unstructured, extração de documentos](https://github.com/Unstructured-IO/unstructured) 🇺🇸
- [Solução RAG no Azure: carregamento, análise de layout e estrutura de documentos, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/architecture/ai-ml/guide/rag/rag-chunking-phase) 🇧🇷

**Conecta com:** [07. Privacidade e dados sensíveis](07-seguranca.md#privacidade-e-dados-sensíveis) · [10. IA multimodal](10-produto-e-arquitetura.md#ia-multimodal)

## Chunking

O tamanho e o ponto de corte do trecho decidem o que pode ser recuperado. Chunk grande dilui o sinal, chunk pequeno perde o contexto.

- ⭐ [Evaluating Chunking Strategies for Retrieval, da Chroma](https://www.trychroma.com/research/evaluating-chunking) 🇺🇸
- [Documentos em partes, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/vector-search-how-to-chunk-documents) 🇧🇷
- [5 Levels of Text Splitting, de Greg Kamradt](https://github.com/FullStackRetrieval-com/RetrievalTutorials/blob/main/tutorials/LevelsOfTextSplitting/5_Levels_Of_Text_Splitting.ipynb) 🇺🇸
- [Contextual Retrieval, da Anthropic](https://www.anthropic.com/research/contextual-retrieval) 🇺🇸

**Conecta com:** [06. Datasets de teste](06-avaliacao.md#datasets-de-teste)

## Busca híbrida

Embedding erra em código de produto, sigla e nome próprio. Busca por palavra-chave acerta esses casos, e combinar as duas costuma superar cada uma sozinha.

- ⭐ [Search: Query Matching via Lexical, Graph, and Embedding Methods, de Eugene Yan](https://eugeneyan.com/writing/search-query-matching) 🇺🇸
- [Visão geral da pesquisa híbrida, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/hybrid-search-overview) 🇧🇷
- [Pontuação de pesquisa híbrida (RRF), Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/hybrid-search-ranking) 🇧🇷
- [What we learned from a year of building with LLMs](https://applied-llms.org/) 🇺🇸

**Conecta com:** [06. Métricas em produção](06-avaliacao.md#métricas-em-produção)

## Reranking

A busca rápida traz candidatos, e um modelo mais caro reordena os melhores antes de irem para o LLM. É um passo barato perto do custo da geração, e melhora a precisão do que entra na janela.

- ⭐ [Retrieve & Re-Rank, da Sentence Transformers](https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) 🇺🇸
- [Rerankers and Two-Stage Retrieval, da Pinecone](https://www.pinecone.io/learn/series/rag/rerankers/) 🇺🇸
- [Visão geral da classificação semântica, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/semantic-search-overview) 🇧🇷
- [ColBERT: busca por interação tardia, o artigo](https://arxiv.org/abs/2004.12832) 🇺🇸

**Conecta com:** [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo)

## Reescrita de consulta

O usuário pergunta com contexto implícito, erro de digitação e várias perguntas numa só. Reescrever, decompor ou expandir a consulta antes de buscar recupera o que a pergunta crua não acha.

- ⭐ [RAG is more than just embedding search, de Jason Liu](https://python.useinstructor.com/blog/2023/09/17/rag-is-more-than-just-embedding-search/) 🇺🇸
- [Query Transformations, da LangChain](https://www.langchain.com/blog/query-transformations) 🇺🇸
- [HyDE: Precise Zero-Shot Dense Retrieval without Relevance Labels, o artigo](https://arxiv.org/abs/2212.10496) 🇺🇸
- [Solução RAG no Azure: tradução de consulta (ampliação, decomposição, reescrita, HyDE), Microsoft Learn](https://learn.microsoft.com/pt-br/azure/architecture/ai-ml/guide/rag/rag-information-retrieval) 🇧🇷

**Conecta com:** [05. Workflows agênticos](05-ferramentas-e-agentes.md#workflows-agênticos)

## Citação e grounding

Resposta sem fonte não dá para conferir. Exigir citação do trecho usado e medir a fidelidade ao contexto é o que separa RAG de alucinação com referência.

- ⭐ [Citações, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/citations) 🇧🇷
- [Reduzir alucinações, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) 🇧🇷
- [Faithfulness, métrica do Ragas](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/) 🇺🇸

**Conecta com:** [06. LLM como juiz](06-avaliacao.md#llm-como-juiz) · [07. Guardrails](07-seguranca.md#guardrails)

## GraphRAG

Busca por trecho falha em perguntas sobre o acervo inteiro, como "quais os temas recorrentes nestes contratos?". GraphRAG extrai entidades e relações para um grafo e responde a partir dele, com custo de indexação bem maior.

- ⭐ [GraphRAG: Unlocking LLM discovery on narrative private data, da Microsoft Research](https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/) 🇺🇸
- [Documentação do GraphRAG, da Microsoft](https://microsoft.github.io/graphrag/) 🇺🇸
- [From Local to Global: A Graph RAG Approach, o artigo](https://arxiv.org/abs/2404.16130) 🇺🇸
- [LightRAG](https://github.com/HKUDS/LightRAG) 🇺🇸

**Conecta com:** [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Você domina quando

- [ ] Você ingere PDFs com tabelas e confere, olhando a saída, que a estrutura sobreviveu.
- [ ] Você compara duas estratégias de chunking com métricas de recuperação num conjunto de perguntas reais.
- [ ] Você combina busca lexical e vetorial, coloca um reranker no topo e mede o ganho de cada passo.
- [ ] Você reescreve consultas ambíguas antes da busca e sabe quanto isso custa em latência.
- [ ] A resposta cita o trecho de onde veio, você mede quantas afirmações não têm suporte e sabe dizer quando GraphRAG compensaria.

---

[← 03. Representações](03-representacoes.md) · [Índice](../README.md) · [05. Ferramentas e agentes →](05-ferramentas-e-agentes.md)
