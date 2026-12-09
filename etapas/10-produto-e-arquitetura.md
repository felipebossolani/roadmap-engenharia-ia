# 10. Produto e arquitetura

Juntar tudo em um produto.

**Base em 00:** [Design de sistemas](00-fundamentos-de-engenharia.md#design-de-sistemas) · [UX de latência e incerteza](00-fundamentos-de-engenharia.md#ux-de-latência-e-incerteza) · [Feedback e controle do usuário](00-fundamentos-de-engenharia.md#feedback-e-controle-do-usuário)

## Arquitetura de apps de IA

Modelo é um componente, não o sistema. Gateway, contexto, guardrails, cache, roteamento e observabilidade entram aos poucos, conforme o problema pede.

- ⭐ [Building a generative AI platform, de Chip Huyen](https://huyenchip.com/2024/07/25/genai-platform.html) 🇺🇸
- [Emerging patterns in building GenAI products, de Martin Fowler e Bharani Subramaniam](https://martinfowler.com/articles/gen-ai-patterns/) 🇺🇸
- [Building effective agents, da Anthropic](https://www.anthropic.com/research/building-effective-agents) 🇺🇸
- [AI Engineering, livro de Chip Huyen (pago)](https://huyenchip.com/books/) 🇺🇸

**Conecta com:** [Economia de IA](#economia-de-ia) · [Integração com o produto](#integração-com-o-produto)

## IA multimodal

Imagem, PDF escaneado e áudio entram no mesmo modelo que texto. Cada imagem vira tokens e custo, e a precisão em detalhe fino ainda varia muito.

- ⭐ [Multimodality and large multimodal models, de Chip Huyen](https://huyenchip.com/2023/10/10/multimodal.html) 🇺🇸
- [Visão, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/vision) 🇧🇷
- [Vision language models explained, da Hugging Face](https://huggingface.co/blog/vlms) 🇺🇸
- [Speech to text, documentação da OpenAI](https://developers.openai.com/api/docs/guides/speech-to-text) 🇺🇸

**Conecta com:** [Arquitetura de apps de IA](#arquitetura-de-apps-de-ia) · [Economia de IA](#economia-de-ia)

## Economia de IA

A unidade que importa é o custo por tarefa resolvida, não o preço por token. Preço de modelo cai rápido, então comprar costuma ganhar de construir no que não é o seu diferencial.

- ⭐ [Strategy: building with LLMs without getting out-maneuvered, de Eugene Yan, Hamel Husain e outros](https://applied-llms.org/#strategy-building-with-llms-without-getting-out-maneuvered) 🇺🇸
- [Welcome to LLMflation: o custo de inferência caindo, da a16z](https://a16z.com/llmflation-llm-inference-cost/) 🇺🇸
- [Preços, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/about-claude/pricing) 🇧🇷
- [Artificial Analysis, comparativo de qualidade, preço e velocidade](https://artificialanalysis.ai/) 🇺🇸

**Conecta com:** [Quando não usar IA](#quando-não-usar-ia) · [Arquitetura de apps de IA](#arquitetura-de-apps-de-ia)

## Quando não usar IA

Regra, regex, busca ou SQL resolvem muito problema com custo zero e resultado previsível. IA entra quando a tarefa tolera erro e a alternativa determinística não dá conta.

- ⭐ [User needs and defining success, do People + AI Guidebook do Google](https://pair.withgoogle.com/chapter/user-needs/) 🇺🇸
- [Regras do machine learning, do Google](https://developers.google.com/machine-learning/guides/rules-of-ml?hl=pt-br) 🇧🇷
- [Introdução à abordagem de problemas de machine learning, do Google](https://developers.google.com/machine-learning/problem-framing?hl=pt-br) 🇧🇷

**Conecta com:** [Economia de IA](#economia-de-ia) · [Integração com o produto](#integração-com-o-produto)

## Integração com o produto

IA erra, e o produto precisa deixar isso claro, permitir correção e aprender com o uso. A interface decide se o usuário confia ou abandona.

- ⭐ [Guidelines for human-AI interaction, da Microsoft](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/) 🇺🇸
- [People + AI Guidebook, do Google](https://pair.withgoogle.com/guidebook/) 🇺🇸
- [The Shape of AI, padrões de UX para IA](https://www.shapeof.ai/) 🇺🇸
- [The model isn't the product, the system around it is, de Eugene Yan, Hamel Husain e outros](https://applied-llms.org/#the-model-isnt-the-product-the-system-around-it-is) 🇺🇸

**Conecta com:** [Arquitetura de apps de IA](#arquitetura-de-apps-de-ia) · [Quando não usar IA](#quando-não-usar-ia)

## Você domina quando

- [ ] Você desenha a arquitetura de uma feature de IA e justifica cada componente pelo problema que ele resolve.
- [ ] Você calcula o custo por tarefa resolvida e compara com o valor que a feature gera.
- [ ] Você decide entre construir e comprar com base no que é diferencial do produto.
- [ ] Você recusa IA quando uma regra ou busca resolve, e explica a decisão para o time de produto.
- [ ] Você projeta a interface para o erro do modelo: mostrar incerteza, permitir correção e coletar feedback.

---

[← 09. Adaptação](09-adaptacao.md) · [Índice](../README.md)
