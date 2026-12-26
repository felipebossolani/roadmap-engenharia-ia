# 01. Fundamentos de LLM

Entender o que acontece entre o texto que entra e o token que sai.

Visão geral para começar:

- [Curso de LLM da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter1/1) 🇧🇷
- [Deep Dive into LLMs like ChatGPT, de Andrej Karpathy](https://www.youtube.com/watch?v=7xTGNNLPyMI) 🇺🇸

**Trilha de leitura:** [Por dentro do modelo](../trilhas/por-dentro-do-modelo.md), para ir da rede neural ao GPT treinado do zero.

## Transformers e atenção

A arquitetura por trás de todo LLM atual. Atenção explica por que contexto custa caro e por que embeddings funcionam.

- ⭐ [The Illustrated Transformer, de Jay Alammar](https://jalammar.github.io/illustrated-transformer/) 🇺🇸
- [Attention in transformers, step-by-step, de 3Blue1Brown](https://www.3blue1brown.com/lessons/attention) 🇺🇸
- [Let's build GPT, de Andrej Karpathy](https://www.youtube.com/watch?v=kCc8FmEb1nY) 🇺🇸
- [Attention Is All You Need, o artigo original](https://arxiv.org/abs/1706.03762) 🇺🇸

**Conecta com:** [03. Embeddings](03-representacoes.md#embeddings) · [09. Fine-tuning](09-adaptacao.md#fine-tuning)

## Inferência e decodificação

O modelo gera um token por vez. Temperatura, amostragem e KV cache decidem qualidade, latência e custo.

- ⭐ [How to generate text: decoding methods, da Hugging Face](https://huggingface.co/blog/how-to-generate) 🇺🇸
- [KV cache from scratch, da Hugging Face](https://huggingface.co/blog/kv-cache) 🇺🇸
- [Large transformer model inference optimization, de Lilian Weng](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/) 🇺🇸
- [Estratégias de geração, documentação do Transformers (Hugging Face)](https://huggingface.co/docs/transformers/pt/generation_strategies) 🇧🇷

**Conecta com:** [02. Decodificação restrita](02-prompt-e-contexto.md#decodificação-restrita) · [08. Servidores de inferência](08-llmops-e-serving.md#servidores-de-inferência)

## Tokenização

O modelo não vê letras, vê tokens. Isso explica a cobrança por token, os erros com números e soletração, e o tamanho de chunk.

- ⭐ [Let's build the GPT Tokenizer, de Andrej Karpathy](https://www.youtube.com/watch?v=zduSFxRajkE) 🇺🇸
- [Tokenizers, capítulo 6 do curso da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter6/1) 🇧🇷
- [Tiktokenizer, para ver como o texto vira token](https://tiktokenizer.vercel.app/) 🇺🇸

**Conecta com:** [04. Chunking](04-rag.md#chunking) · [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo)

## Janela de contexto e limites

Caber na janela não quer dizer ser usado. A qualidade cai com contexto longo, e o meio da janela é o que o modelo mais ignora.

- ⭐ [Context Rot, da Chroma](https://www.trychroma.com/research/context-rot) 🇺🇸
- [Janelas de contexto, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/context-windows) 🇧🇷
- [Lost in the Middle: how language models use long contexts](https://arxiv.org/abs/2307.03172) 🇺🇸

**Conecta com:** [02. Engenharia de contexto](02-prompt-e-contexto.md#engenharia-de-contexto) · [04. RAG](04-rag.md)

## Modelos de raciocínio

Alguns modelos pensam antes de responder e gastam tokens nisso. Acertam mais em tarefas de várias etapas, mas custam mais e demoram mais.

- ⭐ [Understanding reasoning LLMs, de Sebastian Raschka](https://magazine.sebastianraschka.com/p/understanding-reasoning-llms) 🇺🇸
- [Pensamento estendido, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/extended-thinking) 🇧🇷
- [Reasoning models, documentação da OpenAI](https://developers.openai.com/api/docs/guides/reasoning) 🇺🇸
- [DeepSeek-R1, o artigo](https://arxiv.org/abs/2501.12948) 🇺🇸

**Conecta com:** [08. Escolha e roteamento de modelo](08-llmops-e-serving.md#escolha-e-roteamento-de-modelo) · [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## No projeto

No [Radar de vagas](https://radar-vagas.fbossolani.workers.dev), um modelo lê cada vaga e devolve área, senioridade, tecnologias, salário e modelo de trabalho. As etapas 01 e 02 saíram juntas, na tag [`etapa-02`](https://github.com/felipebossolani/radar-vagas/tree/etapa-02).

| Tópico | No Radar |
|---|---|
| [Tokenização](#tokenização) | Tokens de entrada e saída de cada chamada vão para o log: [`src/extract.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-02/src/extract.ts) |
| [Janela de contexto e limites](#janela-de-contexto-e-limites) | Uma vaga por chamada, com a descrição cortada em 8 mil caracteres: com quatro vagas, os modelos grátis estouravam o tempo |
| [Modelos de raciocínio](#modelos-de-raciocínio) | Raciocínio no nível baixo, porque extrair campos de um texto curto não pede mais que isso: [`src/llm/index.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-02/src/llm/index.ts) |

## Você domina quando

- [ ] Você explica, sem slide, como o prompt vira o próximo token.
- [ ] Você estima custo e latência de uma chamada pela contagem de tokens.
- [ ] Você sabe quando mexer em temperatura, e por que JSON quebra com amostragem.
- [ ] Você sabe por que colocar o documento inteiro na janela pode piorar a resposta.
- [ ] Você sabe quando um modelo de raciocínio vale o custo e a latência extras.

---

[← 00. Fundamentos de engenharia](00-fundamentos-de-engenharia.md) · [Índice](../README.md) · [02. Prompt e contexto →](02-prompt-e-contexto.md)
