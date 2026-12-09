# 06. Avaliação

Sem eval, toda mudança é chute.

**Base em 00:** [Observabilidade](00-fundamentos-de-engenharia.md#observabilidade) · [Feedback e controle do usuário](00-fundamentos-de-engenharia.md#feedback-e-controle-do-usuário) · [Bancos de dados](00-fundamentos-de-engenharia.md#bancos-de-dados)

**Base em 01:** [Inferência e decodificação](01-fundamentos-de-llm.md#inferência-e-decodificação)

## Estratégia de evals

A mesma entrada pode dar saídas diferentes, então teste unitário não basta. Você precisa de checagens em camadas: asserções baratas no CI, avaliação por humano ou modelo, e teste A/B em produção.

- ⭐ [Your AI product needs evals, de Hamel Husain](https://hamel.dev/blog/posts/evals/) 🇺🇸
- [Defina critérios de sucesso e crie avaliações, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/test-and-evaluate/develop-tests) 🇧🇷
- [Demystifying evals for AI agents, da Anthropic](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) 🇺🇸
- [What we've learned from a year of building with LLMs, de Eugene Yan, Hamel Husain e outros](https://applied-llms.org/) 🇺🇸

**Conecta com:** [09. Quando adaptar o modelo](09-adaptacao.md#quando-adaptar-o-modelo) · [08. Ciclo de vida em produção](08-llmops-e-serving.md#ciclo-de-vida-em-produção)

## Análise de erros

Antes de escolher métrica, leia as saídas. Anote falhas em traces reais, agrupe por tipo e ataque as mais frequentes. É o passo que mais gente pula e o que mais rende.

- ⭐ [A field guide to rapidly improving AI products, de Hamel Husain](https://hamel.dev/blog/posts/field-guide/) 🇺🇸
- [AI evals: everything you need to know, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/) 🇺🇸
- [An LLM-as-judge won't save the product, fixing your process will, de Eugene Yan](https://eugeneyan.com/writing/eval-process) 🇺🇸

**Conecta com:** [LLM como juiz](#llm-como-juiz) · [Datasets de teste](#datasets-de-teste)

## LLM como juiz

Um modelo avaliando outro escala a revisão humana. Só vale depois de você medir quanto ele concorda com um humano no seu próprio caso.

- ⭐ [Using LLM-as-a-judge for evaluation, de Hamel Husain](https://hamel.dev/blog/posts/llm-judge/) 🇺🇸
- [Evaluating the effectiveness of LLM-evaluators, de Eugene Yan](https://eugeneyan.com/writing/llm-evaluators) 🇺🇸
- [Who validates the validators?, de Shreya Shankar e outros](https://arxiv.org/abs/2404.12272) 🇺🇸
- [Configurar um modelo de avaliação básico, de Maud Nalpas (Chrome for Developers)](https://developer.chrome.com/docs/ai/evals/judge-basic?hl=pt-br) 🇧🇷

**Conecta com:** [07. Guardrails](07-seguranca.md#guardrails) · [08. Escolha e roteamento de modelo](08-llmops-e-serving.md#escolha-e-roteamento-de-modelo)

## Datasets de teste

O conjunto de casos é o ativo que sobrevive à troca de modelo e de prompt. Comece com exemplos reais, cubra casos de borda com dados sintéticos e renove quando o uso mudar.

- ⭐ [How many examples do I need for an eval?, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/how-many-examples-do-i-need-for-an-eval.html) 🇺🇸
- [What is the best approach for generating synthetic data?, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/what-is-the-best-approach-for-generating-synthetic-data.html) 🇺🇸
- [What should I do when my gold eval dataset becomes stale?, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/what-should-i-do-when-my-gold-eval-dataset-becomes-stale.html) 🇺🇸
- [Executar avaliações, de Maud Nalpas (Chrome for Developers)](https://developer.chrome.com/docs/ai/evals/run?hl=pt-br) 🇧🇷

**Conecta com:** [09. Dados sintéticos](09-adaptacao.md#dados-sintéticos) · [09. Fine-tuning](09-adaptacao.md#fine-tuning)

## Métricas em produção

Eval offline não pega tudo. Em produção você mede o que o usuário faz: aceitou, editou, refez a pergunta, abandonou. E acompanha custo, latência e taxa de erro por versão.

- ⭐ [Agentes de IA em produção: observabilidade e avaliação, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/10-ai-agents-production/README.md) 🇧🇷
- [Task-specific LLM evals that do and don't work, de Eugene Yan](https://eugeneyan.com/writing/evals) 🇺🇸
- [Building a generative AI platform, de Chip Huyen](https://huyenchip.com/2024/07/25/genai-platform.html) 🇺🇸
- [How are evaluations used differently in CI/CD vs. monitoring production?, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/how-are-evaluations-used-differently-in-cicd-vs-monitoring-production.html) 🇺🇸

**Conecta com:** [08. Ciclo de vida em produção](08-llmops-e-serving.md#ciclo-de-vida-em-produção) · [10. Economia de IA](10-produto-e-arquitetura.md#economia-de-ia)

## Tracing e depuração

Uma resposta errada de agente nasce em algum passo: o retrieval, a ferramenta, o prompt montado. Sem trace com cada chamada, entrada e saída, você não acha qual.

- ⭐ [OpenTelemetry for generative AI, do OpenTelemetry](https://opentelemetry.io/blog/2024/otel-generative-ai/) 🇺🇸
- [Convenções semânticas de GenAI do OpenTelemetry](https://github.com/open-telemetry/semantic-conventions-genai) 🇺🇸
- [Get started with LLM tracing, documentação do Langfuse](https://langfuse.com/docs/observability/get-started) 🇺🇸
- [How do I debug multi-turn conversation traces?, de Hamel Husain e Shreya Shankar](https://hamel.dev/blog/posts/evals-faq/how-do-i-debug-multi-turn-conversation-traces.html) 🇺🇸

**Conecta com:** [Análise de erros](#análise-de-erros) · [07. Privacidade e dados sensíveis](07-seguranca.md#privacidade-e-dados-sensíveis)

## Você domina quando

- [ ] Você leu e anotou ao menos 100 traces reais e sabe quais são os três modos de falha mais comuns do seu sistema.
- [ ] Você roda uma suíte de evals no CI e bloqueia o deploy quando uma mudança de prompt ou modelo piora o resultado.
- [ ] Você calibra um LLM juiz contra rótulos humanos e reporta a concordância.
- [ ] Você mantém um dataset de teste versionado, com casos reais e sintéticos, e sabe quando renová-lo.
- [ ] Você abre o trace de uma resposta ruim em produção e aponta o passo que falhou.

---

[← 05. Ferramentas e agentes](05-ferramentas-e-agentes.md) · [Índice](../README.md) · [07. Segurança →](07-seguranca.md)
