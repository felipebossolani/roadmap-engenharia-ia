# 03. Representações

Como texto vira número, e como achar o vizinho mais parecido.

**Base em 00:** [Bancos de dados](00-fundamentos-de-engenharia.md#bancos-de-dados) · [Cache](00-fundamentos-de-engenharia.md#cache)

**Base em 01:** [Transformers e atenção](01-fundamentos-de-llm.md#transformers-e-atenção) · [Tokenização](01-fundamentos-de-llm.md#tokenização)

## Embeddings

Embedding transforma texto em vetor, e textos de sentido parecido ficam perto. É a base de busca semântica, RAG, classificação e deduplicação.

- ⭐ [What are embeddings, de Vicki Boykis](https://vickiboykis.com/what_are_embeddings/) 🇺🇸
- [Embeddings, do curso intensivo de machine learning do Google](https://developers.google.com/machine-learning/crash-course/embeddings?hl=pt-br) 🇧🇷
- [Embeddings: what they are and why they matter, de Simon Willison](https://simonwillison.net/2023/Oct/23/embeddings/) 🇺🇸
- [The Illustrated Word2vec, de Jay Alammar](https://jalammar.github.io/illustrated-word2vec/) 🇺🇸

**Conecta com:** [04. Busca híbrida](04-rag.md#busca-híbrida) · [10. IA multimodal](10-produto-e-arquitetura.md#ia-multimodal)

## Escolha de modelo de embedding

O ranking público não é o seu dado. Idioma, dimensão, tamanho máximo de entrada e custo pesam tanto quanto a nota no benchmark, e trocar de modelo obriga a reindexar tudo.

- ⭐ [MTEB Leaderboard, da Hugging Face](https://huggingface.co/spaces/mteb/leaderboard) 🇺🇸
- [MTEB: Massive Text Embedding Benchmark, o artigo](https://arxiv.org/abs/2210.07316) 🇺🇸
- [Introduction to Matryoshka Embedding Models, da Hugging Face](https://huggingface.co/blog/matryoshka) 🇺🇸
- [Solução RAG no Azure: fase de geração de embeddings (como escolher o modelo), Microsoft Learn](https://learn.microsoft.com/pt-br/azure/architecture/ai-ml/guide/rag/rag-generate-embeddings) 🇧🇷

**Conecta com:** [06. Datasets de teste](06-avaliacao.md#datasets-de-teste) · [08. Modelos abertos e execução local](08-llmops-e-serving.md#modelos-abertos-e-execução-local)

## Busca por similaridade

Comparar a consulta com milhões de vetores um a um não escala. Índices aproximados como HNSW trocam um pouco de recall por ordens de grandeza de velocidade.

- ⭐ [Vector Similarity Explained, da Pinecone](https://www.pinecone.io/learn/vector-similarity/) 🇺🇸
- [Busca semântica com o FAISS, do curso da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter5/6) 🇧🇷
- [Hierarchical Navigable Small Worlds (HNSW), da Pinecone](https://www.pinecone.io/learn/series/faiss/hnsw/) 🇺🇸
- [FAISS, da Meta](https://github.com/facebookresearch/faiss) 🇺🇸

**Conecta com:** [04. Busca híbrida](04-rag.md#busca-híbrida) · [04. Reranking](04-rag.md#reranking)

## Bancos vetoriais

Você precisa guardar vetores com metadados, filtrar por permissão e atualizar sem reconstruir o índice. Antes de adotar um banco novo, veja se o Postgres que você já opera dá conta.

- ⭐ [pgvector: busca vetorial dentro do PostgreSQL](https://github.com/pgvector/pgvector) 🇺🇸
- [Visão geral da pesquisa de vetor, Microsoft Learn](https://learn.microsoft.com/pt-br/azure/search/vector-search-overview) 🇧🇷
- [Documentação do Qdrant](https://qdrant.tech/documentation/) 🇺🇸
- [Documentação do Chroma](https://docs.trychroma.com/docs/overview/introduction) 🇺🇸

**Conecta com:** [04. Busca híbrida](04-rag.md#busca-híbrida) · [07. Privacidade e dados sensíveis](07-seguranca.md#privacidade-e-dados-sensíveis)

## Você domina quando

- [ ] Você gera embeddings de um conjunto de textos e mostra, com exemplos, onde a similaridade acerta e onde erra.
- [ ] Você escolhe um modelo de embedding testando no seu próprio dado, não só pelo ranking.
- [ ] Você explica a diferença entre busca exata e aproximada, e ajusta o índice olhando recall e latência.
- [ ] Você monta busca vetorial com filtro por metadado, no Postgres com pgvector ou num banco vetorial dedicado.
- [ ] Você planeja a reindexação para quando o modelo de embedding mudar.

---

[← 02. Prompt e contexto](02-prompt-e-contexto.md) · [Índice](../README.md) · [04. RAG →](04-rag.md)
