# 08. LLMOps e serving

Rodar barato, rápido e sem cair.

**Base em 00:** [Resiliência](00-fundamentos-de-engenharia.md#resiliência) · [Cache](00-fundamentos-de-engenharia.md#cache) · [Filas e processamento assíncrono](00-fundamentos-de-engenharia.md#filas-e-processamento-assíncrono) · [Observabilidade](00-fundamentos-de-engenharia.md#observabilidade)

**Base em 01:** [Inferência e decodificação](01-fundamentos-de-llm.md#inferência-e-decodificação) · [Tokenização](01-fundamentos-de-llm.md#tokenização) · [Modelos de raciocínio](01-fundamentos-de-llm.md#modelos-de-raciocínio)

## Escolha e roteamento de modelo

Nem toda chamada precisa do modelo mais caro. Mandar o fácil para o modelo pequeno e o difícil para o grande corta custo sem perder qualidade, desde que você meça.

- ⭐ [Escolhendo o modelo certo, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/about-claude/models/choosing-a-model) 🇧🇷
- [RouteLLM: roteamento de LLM com custo menor, da LMSYS](https://www.lmsys.org/blog/2024-07-01-routellm/) 🇺🇸
- [FrugalGPT: how to use LLMs while reducing cost and improving performance](https://arxiv.org/abs/2305.05176) 🇺🇸
- [Artificial Analysis, comparativo de qualidade, preço e velocidade](https://artificialanalysis.ai/) 🇺🇸

**Conecta com:** [09. Distilação](09-adaptacao.md#distilação) · [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Cache, latência e custo

Prefixo repetido no prompt pode sair mais barato e mais rápido com cache. O que não precisa de resposta na hora vai para batch, com desconto.

- ⭐ [Cache de prompt, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-caching) 🇧🇷
- [Latency optimization, documentação da OpenAI](https://developers.openai.com/api/docs/guides/latency-optimization) 🇺🇸
- [Processamento em lote, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/batch-processing) 🇧🇷
- [Patterns for building LLM-based systems, de Eugene Yan](https://eugeneyan.com/writing/llm-patterns/) 🇺🇸

**Conecta com:** [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Servidores de inferência

Quem hospeda o próprio modelo precisa de um servidor que aguente muitas requisições ao mesmo tempo. PagedAttention e batching contínuo são o que separa um demo de um serviço.

- ⭐ [vLLM: easy, fast, and cheap LLM serving with PagedAttention, do time do vLLM](https://vllm.ai/blog/2023-06-20-vllm) 🇺🇸
- [Documentação do vLLM](https://docs.vllm.ai/en/latest/) 🇺🇸
- [Documentação do SGLang](https://docs.sglang.io/) 🇺🇸
- [LLM inference performance engineering: best practices, da Databricks](https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices) 🇺🇸

**Conecta com:** [Quantização e batching](#quantização-e-batching) · [09. PEFT, LoRA e QLoRA](09-adaptacao.md#peft-lora-e-qlora)

## Quantização e batching

Quantizar troca um pouco de precisão por memória e velocidade. Batching junta requisições para ocupar a GPU. Os dois definem quantos usuários cabem por máquina.

- ⭐ [A visual guide to quantization, de Maarten Grootendorst](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization) 🇺🇸
- [Continuous batching from first principles, da Hugging Face](https://huggingface.co/blog/continuous_batching) 🇺🇸
- [Achieve 23x LLM inference throughput with continuous batching, da Anyscale](https://www.anyscale.com/blog/continuous-batching-llm-inference) 🇺🇸
- [Quantização, documentação do Transformers](https://huggingface.co/docs/transformers/main/quantization/overview) 🇺🇸

**Conecta com:** [09. PEFT, LoRA e QLoRA](09-adaptacao.md#peft-lora-e-qlora) · [Modelos abertos e execução local](#modelos-abertos-e-execução-local)

## Modelos abertos e execução local

Modelo aberto rodando na sua máquina ou na sua nuvem resolve dado sensível, custo previsível e trabalho offline. Em troca, você opera a infraestrutura.

- ⭐ [Documentação do Ollama](https://docs.ollama.com/) 🇺🇸
- [llama.cpp, inferência em C/C++](https://github.com/ggml-org/llama.cpp) 🇺🇸
- [GGUF, documentação do Hugging Face Hub](https://huggingface.co/docs/hub/gguf) 🇺🇸
- [Simon Willison sobre LLMs locais](https://simonwillison.net/tags/local-llms/) 🇺🇸

**Conecta com:** [09. Fine-tuning](09-adaptacao.md#fine-tuning) · [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Ciclo de vida em produção

Modelo é dependência externa que muda e é aposentada. Fixar versão, versionar prompt e rodar evals antes de trocar evitam regressão silenciosa.

- ⭐ [What we learned from a year of building with LLMs: operacional, de Eugene Yan, Hamel Husain e outros](https://applied-llms.org/#operational-day-to-day-and-org-concerns) 🇺🇸
- [Building LLM applications for production, de Chip Huyen](https://huyenchip.com/2023/04/11/llm-engineering.html) 🇺🇸
- [Model deprecations, documentação da Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) 🇺🇸
- [MLOps: pipelines de entrega contínua e automação, do Google Cloud](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning?hl=pt-br) 🇧🇷

**Conecta com:** [09. Quando adaptar o modelo](09-adaptacao.md#quando-adaptar-o-modelo) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Você domina quando

- [ ] Você roteia chamadas entre um modelo barato e um caro e mostra, com eval, que a qualidade se manteve.
- [ ] Você estrutura o prompt para aproveitar cache e mede a economia em custo e tempo até o primeiro token.
- [ ] Você sobe um modelo aberto em vLLM ou Ollama e mede throughput e latência sob carga.
- [ ] Você escolhe o nível de quantização de um modelo pelo impacto medido na qualidade, não pelo palpite.
- [ ] Você troca a versão do modelo em produção com versão fixa, eval de regressão e rollback pronto.

---

[← 07. Segurança](07-seguranca.md) · [Índice](../README.md) · [09. Adaptação →](09-adaptacao.md)
