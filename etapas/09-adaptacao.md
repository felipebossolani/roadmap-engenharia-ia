# 09. Adaptação

Quando o prompt não basta, mexer no modelo.

**Base em 01:** [Transformers e atenção](01-fundamentos-de-llm.md#transformers-e-atenção) · [Tokenização](01-fundamentos-de-llm.md#tokenização)

**Trilha de leitura:** [Por dentro do modelo](../trilhas/por-dentro-do-modelo.md), com os artigos de escala, eficiência e alinhamento.

## Quando adaptar o modelo

Fine-tuning ensina forma e comportamento, não fatos novos. Antes dele, esgote prompt, contexto e RAG, e tenha evals para provar o ganho.

- ⭐ [Optimizing LLM accuracy, documentação da OpenAI](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy) 🇺🇸
- [Is fine-tuning still valuable?, de Hamel Husain](https://hamel.dev/blog/posts/fine_tuning_valuable.html) 🇺🇸
- [Fine tuning is for form, not facts, da Anyscale](https://www.anyscale.com/blog/fine-tuning-is-for-form-not-facts) 🇺🇸
- [Ajustando seu LLM, aula do Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners/blob/main/translations/pt-BR/18-fine-tuning/README.md) 🇧🇷

**Conecta com:** [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia) · [10. Quando não usar IA](10-produto-e-arquitetura.md#quando-não-usar-ia)

## Fine-tuning

Treinar o modelo com exemplos seus para fixar formato, tom ou uma tarefa estreita. A qualidade do dataset decide mais que o hiperparâmetro.

- ⭐ [Ajustando um modelo pré-treinado, capítulo 3 do curso da Hugging Face](https://huggingface.co/learn/llm-course/pt/chapter3/1) 🇧🇷
- [Supervised fine-tuning, capítulo 11 do curso da Hugging Face](https://huggingface.co/learn/llm-course/chapter11/1) 🇺🇸
- [Supervised fine-tuning, documentação da OpenAI](https://developers.openai.com/api/docs/guides/supervised-fine-tuning) 🇺🇸
- [Documentação do Unsloth](https://unsloth.ai/docs) 🇺🇸

**Conecta com:** [PEFT, LoRA e QLoRA](#peft-lora-e-qlora) · [Dados sintéticos](#dados-sintéticos)

## PEFT, LoRA e QLoRA

Em vez de treinar todos os pesos, você treina um adaptador pequeno. Cabe em uma GPU só, e vários adaptadores podem dividir o mesmo modelo base.

- ⭐ [Practical tips for finetuning LLMs using LoRA, de Sebastian Raschka](https://magazine.sebastianraschka.com/p/practical-tips-for-finetuning-llms) 🇺🇸
- [Documentação do PEFT, da Hugging Face](https://huggingface.co/docs/peft/index) 🇺🇸
- [LoRA, o artigo original](https://arxiv.org/abs/2106.09685) 🇺🇸
- [QLoRA, o artigo original](https://arxiv.org/abs/2305.14314) 🇺🇸

**Conecta com:** [Alinhamento por preferência](#alinhamento-por-preferência) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Alinhamento por preferência

Quando "certo" é difícil de escrever mas fácil de comparar, você treina com pares de resposta boa e ruim. RLHF e DPO são as duas famílias principais.

- ⭐ [Illustrating RLHF, da Hugging Face](https://huggingface.co/blog/rlhf) 🇺🇸
- [Direct Preference Optimization (DPO), o artigo](https://arxiv.org/abs/2305.18290) 🇺🇸
- [RLHF Book, de Nathan Lambert](https://rlhfbook.com/) 🇺🇸
- [Documentação do TRL, da Hugging Face](https://huggingface.co/docs/trl/index) 🇺🇸

**Conecta com:** [Dados sintéticos](#dados-sintéticos) · [10. Integração com o produto](10-produto-e-arquitetura.md#integração-com-o-produto)

## Dados sintéticos

Falta dado rotulado em quase todo projeto. Um modelo forte pode gerar e filtrar exemplos, mas sem filtro você treina no erro dele.

- ⭐ [How to generate and use synthetic data for finetuning, de Eugene Yan](https://eugeneyan.com/writing/synthetic/) 🇺🇸
- [Synthetic data: save money, time and carbon with open source, da Hugging Face](https://huggingface.co/blog/synthetic-data-save-costs) 🇺🇸
- [Self-Instruct, o artigo](https://arxiv.org/abs/2212.10560) 🇺🇸

**Conecta com:** [Distilação](#distilação) · [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Distilação

Um modelo grande ensina um pequeno uma tarefa específica. Você paga o treino uma vez e serve um modelo mais barato e rápido.

- ⭐ [Distilling step-by-step, do Google Research](https://research.google/blog/distilling-step-by-step-outperforming-larger-language-models-with-less-training-data-and-smaller-model-sizes/) 🇺🇸
- [Distilling the knowledge in a neural network, de Hinton, Vinyals e Dean](https://arxiv.org/abs/1503.02531) 🇺🇸
- [Model distillation in the API, da OpenAI](https://openai.com/index/api-model-distillation/) 🇺🇸
- [LLMs: ajuste fino, destilação e engenharia de comando, do curso de machine learning do Google](https://developers.google.com/machine-learning/crash-course/llm/tuning?hl=pt-br) 🇧🇷

**Conecta com:** [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Você domina quando

- [ ] Você justifica com evals por que prompt e RAG não bastaram antes de propor fine-tuning.
- [ ] Você monta e limpa um dataset de instruções e treina um adaptador LoRA em uma GPU só.
- [ ] Você compara o modelo adaptado com o base no mesmo eval e decide se o ganho paga o custo de manter.
- [ ] Você gera dados sintéticos com um modelo forte e filtra o que não presta antes de treinar.
- [ ] Você distila uma tarefa de um modelo grande para um pequeno e mede a perda de qualidade.

---

[← 08. LLMOps e serving](08-llmops-e-serving.md) · [Índice](../README.md) · [10. Produto e arquitetura →](10-produto-e-arquitetura.md)
