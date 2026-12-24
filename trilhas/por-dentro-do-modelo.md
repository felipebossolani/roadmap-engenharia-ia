# Por dentro do modelo

Como um LLM é construído, das redes neurais ao agente que corrige bug em repositório. São 27 fontes, para estudar na ordem.

As etapas do roadmap ensinam a colocar IA em produção. Esta trilha explica a peça que você está operando. Cada bloco termina com as etapas onde aquele conhecimento é usado.

**Antes de começar:** Python e a [etapa 01](../etapas/01-fundamentos-de-llm.md) bastam para os blocos 1 e 2. Os blocos 3 e 4 pedem PyTorch e alguma noção de GPU.

## 1. Base

O que é uma rede neural, o que a atenção faz e como as duas viram um GPT.

1. [Neural Networks: Zero to Hero, de Andrej Karpathy](https://karpathy.ai/zero-to-hero.html) 🇺🇸: do backpropagation a um GPT, tudo escrito em código na sua frente.
2. [Neural networks, série de 3Blue1Brown](https://www.3blue1brown.com/topics/neural-networks) 🇺🇸: a mesma matéria em imagem, com os capítulos sobre transformers e atenção.
3. [The Illustrated Transformer, de Jay Alammar](https://jalammar.github.io/illustrated-transformer/) 🇺🇸: a arquitetura desenhada passo a passo. Leia antes do artigo.
4. [Attention Is All You Need](https://arxiv.org/abs/1706.03762) 🇺🇸: o artigo de 2017 que apresentou o Transformer.

**Conecta com:** [01. Transformers e atenção](../etapas/01-fundamentos-de-llm.md#transformers-e-atenção) · [01. Tokenização](../etapas/01-fundamentos-de-llm.md#tokenização) · [03. Embeddings](../etapas/03-representacoes.md#embeddings)

## 2. Escala

Por que os modelos cresceram tanto, e por que tamanho sozinho não resolve.

5. [The Bitter Lesson, de Rich Sutton](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) 🇺🇸: métodos gerais que aproveitam mais computação acabam vencendo os que embutem conhecimento humano. Duas páginas.
6. [Scaling Laws for Neural Language Models, de Kaplan e outros](https://arxiv.org/abs/2001.08361) 🇺🇸: o erro cai de forma previsível com mais parâmetros, dados e computação.
7. [Chinchilla: Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556) 🇺🇸: corrige a conta anterior. Dobrou o modelo, dobre também os tokens de treino.
8. [GPT-3: Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) 🇺🇸: com escala, o modelo aprende uma tarefa pelos exemplos do prompt.

**Conecta com:** [02. Prompt e aprendizado em contexto](../etapas/02-prompt-e-contexto.md#prompt-e-aprendizado-em-contexto) · [08. Escolha e roteamento de modelo](../etapas/08-llmops-e-serving.md#escolha-e-roteamento-de-modelo) · [10. Economia de IA](../etapas/10-produto-e-arquitetura.md#economia-de-ia)

## 3. Do zero

Ler e rodar o código de treino.

9. [nanochat, de Andrej Karpathy](https://github.com/karpathy/nanochat) 🇺🇸: treina um chat pequeno de ponta a ponta. Substitui o [nanoGPT](https://github.com/karpathy/nanoGPT), que o próprio autor marcou como obsoleto, mas que continua bom para ler: cerca de 300 linhas de modelo e 300 de treino.
10. [llm.c, de Andrej Karpathy](https://github.com/karpathy/llm.c) 🇺🇸: GPT-2 em C e CUDA, sem PyTorch escondendo o que acontece.
11. [Stanford CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) 🇺🇸: o curso completo, de tokenização a alinhamento. É o item mais longo da trilha.

**Conecta com:** [01. Tokenização](../etapas/01-fundamentos-de-llm.md#tokenização) · [09. Fine-tuning](../etapas/09-adaptacao.md#fine-tuning)

## 4. Eficiência

O gargalo costuma ser memória. Estes três artigos atacam esse limite no treino, na inferência e na adaptação.

12. [FlashAttention](https://arxiv.org/abs/2205.14135) 🇺🇸: a mesma atenção exata, mais rápida por ler e escrever menos na memória da GPU.
13. [PagedAttention, o artigo do vLLM](https://arxiv.org/abs/2309.06180) 🇺🇸: guarda o KV cache em páginas, como a memória virtual de um sistema operacional.
14. [LoRA](https://arxiv.org/abs/2106.09685) 🇺🇸: congela o modelo e treina só um adaptador pequeno.

**Conecta com:** [08. Servidores de inferência](../etapas/08-llmops-e-serving.md#servidores-de-inferência) · [08. Quantização e batching](../etapas/08-llmops-e-serving.md#quantização-e-batching) · [09. PEFT, LoRA e QLoRA](../etapas/09-adaptacao.md#peft-lora-e-qlora)

## 5. Alinhamento

O modelo pré-treinado completa texto. Esta é a parte que o ensina a seguir instruções e a raciocinar.

15. [InstructGPT: Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155) 🇺🇸: avaliadores preferiram um modelo de 1,3 bilhão de parâmetros treinado com feedback humano ao GPT-3 de 175 bilhões.
16. [DPO: Direct Preference Optimization](https://arxiv.org/abs/2305.18290) 🇺🇸: aprende com as mesmas preferências, sem modelo de recompensa separado nem aprendizado por reforço.
17. [DeepSeek-R1](https://arxiv.org/abs/2501.12948) 🇺🇸: usa aprendizado por reforço para melhorar o raciocínio.

**Conecta com:** [01. Modelos de raciocínio](../etapas/01-fundamentos-de-llm.md#modelos-de-raciocínio) · [09. Alinhamento por preferência](../etapas/09-adaptacao.md#alinhamento-por-preferência)

## 6. Agentes

O modelo ganha ferramentas, memória e um ambiente onde agir.

18. [LLM Powered Autonomous Agents, de Lilian Weng](https://lilianweng.github.io/posts/2023-06-23-agent/) 🇺🇸: o mapa do assunto, dividido em planejamento, memória e ferramentas.
19. [ReAct](https://arxiv.org/abs/2210.03629) 🇺🇸: alternar raciocínio e ação, o ciclo que está por trás de muitos agentes.
20. [Building effective agents, da Anthropic](https://www.anthropic.com/research/building-effective-agents) 🇺🇸: quando basta um workflow e quando vale um agente.
21. [Effective context engineering for AI agents, da Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) 🇺🇸: o que manter na janela quando a tarefa é longa.
22. [Especificação do MCP](https://modelcontextprotocol.io/specification/latest) 🇺🇸: o protocolo que liga modelos a ferramentas e dados. Use como consulta.
23. [SWE-bench](https://arxiv.org/abs/2310.06770) 🇺🇸: 2.294 problemas tirados de issues reais do GitHub para medir se o modelo resolve.
24. [SWE-agent](https://arxiv.org/abs/2405.15793) 🇺🇸: mostra o quanto a interface dada ao agente muda o resultado.

**Conecta com:** [05. Workflows agênticos](../etapas/05-ferramentas-e-agentes.md#workflows-agênticos) · [05. Protocolos (MCP e A2A)](../etapas/05-ferramentas-e-agentes.md#protocolos-mcp-e-a2a) · [06. Estratégia de evals](../etapas/06-avaliacao.md#estratégia-de-evals)

## 7. Produto

A volta para o roadmap: medir, escolher padrões e montar o sistema em torno do modelo.

25. [Your AI product needs evals, de Hamel Husain](https://hamel.dev/blog/posts/evals/) 🇺🇸: como sair do "parece bom" para uma medida.
26. [Patterns for building LLM-based systems, de Eugene Yan](https://eugeneyan.com/writing/llm-patterns/) 🇺🇸: evals, RAG, cache, guardrails e outros padrões, com os custos de cada um.
27. [AI Engineering, livro de Chip Huyen (pago)](https://huyenchip.com/books/) 🇺🇸: junta tudo. Os [materiais de apoio](https://github.com/chiphuyen/aie-book) são gratuitos.

**Conecta com:** [06. Avaliação](../etapas/06-avaliacao.md) · [08. LLMOps e serving](../etapas/08-llmops-e-serving.md) · [10. Arquitetura de apps de IA](../etapas/10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Você domina quando

- [ ] Você escreve uma camada de atenção sem copiar e explica cada matriz.
- [ ] Você explica o que o Chinchilla mudou na conta de Kaplan.
- [ ] Você treina um GPT pequeno e sabe dizer por que a loss parou de cair.
- [ ] Você explica por que o KV cache limita quantos usuários cabem em uma GPU.
- [ ] Você descreve o caminho do modelo pré-treinado até o que segue instruções.
- [ ] Você implementa um ciclo ReAct sem framework e mede se ele resolve a tarefa.

---

[Índice](../README.md) · [Começar pela etapa 00](../etapas/00-fundamentos-de-engenharia.md)
