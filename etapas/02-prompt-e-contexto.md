# 02. Prompt e contexto

O que você coloca na janela decide o que sai dela.

**Base em 00:** [HTTP e APIs](00-fundamentos-de-engenharia.md#http-e-apis) · [Resiliência](00-fundamentos-de-engenharia.md#resiliência) · [Cache](00-fundamentos-de-engenharia.md#cache) · [Streaming na interface](00-fundamentos-de-engenharia.md#streaming-na-interface)

**Base em 01:** [Inferência e decodificação](01-fundamentos-de-llm.md#inferência-e-decodificação) · [Tokenização](01-fundamentos-de-llm.md#tokenização) · [Janela de contexto e limites](01-fundamentos-de-llm.md#janela-de-contexto-e-limites)

## Prompt e aprendizado em contexto

Instrução clara, papel definido e bons exemplos ainda são a alavanca mais barata de qualidade. Esgote o prompt antes de trocar de modelo ou partir para fine-tuning.

- ⭐ [Engenharia de prompt, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-engineering/overview) 🇧🇷
- [Prompt Engineering Guide, da DAIR.AI](https://www.promptingguide.ai/pt) 🇧🇷
- [Prompt engineering, de Lilian Weng](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/) 🇺🇸
- [Language Models are Few-Shot Learners, o artigo do GPT-3](https://arxiv.org/abs/2005.14165) 🇺🇸

**Conecta com:** [06. Estratégia de evals](06-avaliacao.md#estratégia-de-evals) · [07. Defesa contra prompt injection](07-seguranca.md#defesa-contra-prompt-injection) · [09. Quando adaptar o modelo](09-adaptacao.md#quando-adaptar-o-modelo)

## Engenharia de contexto

Em produção, o prompt é montado em tempo de execução: instruções, histórico, documentos, resultado de ferramenta. O trabalho é decidir o que entra, em que ordem e o que fica de fora.

- ⭐ [Effective context engineering for AI agents, da Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) 🇺🇸
- [How Long Contexts Fail, de Drew Breunig](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html) 🇺🇸
- [Context engineering, de Simon Willison](https://simonwillison.net/2025/Jun/27/context-engineering/) 🇺🇸
- [Cache de prompt, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/prompt-caching) 🇧🇷

**Conecta com:** [04. RAG](04-rag.md) · [05. Memória e estado do agente](05-ferramentas-e-agentes.md#memória-e-estado-do-agente) · [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo)

## Saída estruturada e schemas

O código que consome a resposta precisa de JSON válido, não de texto bonito. O schema é o contrato entre o modelo e o resto do sistema, e a validação acontece antes de seguir.

- ⭐ [Structured Outputs, documentação da OpenAI](https://developers.openai.com/api/docs/guides/structured-outputs) 🇺🇸
- [Saídas estruturadas, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/build-with-claude/structured-outputs) 🇧🇷
- [Instructor, saída estruturada com Pydantic](https://python.useinstructor.com/) 🇺🇸
- [Creating your first schema, do JSON Schema](https://json-schema.org/learn/getting-started-step-by-step) 🇺🇸

**Conecta com:** [05. Chamada de ferramentas](05-ferramentas-e-agentes.md#chamada-de-ferramentas) · [07. Guardrails](07-seguranca.md#guardrails)

## Decodificação restrita

Em vez de pedir JSON e torcer, o servidor bloqueia a cada passo os tokens que violariam a gramática. É o mecanismo por baixo da saída estruturada, e é o que você liga ao servir modelo aberto.

- ⭐ [A Guide to Structured Outputs Using Constrained Decoding, de Aidan Cooper](https://www.aidancooper.co.uk/constrained-decoding/) 🇺🇸
- [Efficient Guided Generation for Large Language Models, o artigo do Outlines](https://arxiv.org/abs/2307.09702) 🇺🇸
- [Outlines, biblioteca de decodificação restrita](https://github.com/dottxt-ai/outlines) 🇺🇸
- [Structured Outputs, documentação do vLLM](https://docs.vllm.ai/en/latest/features/structured_outputs/) 🇺🇸

**Conecta com:** [08. Servidores de inferência](08-llmops-e-serving.md#servidores-de-inferência) · [08. Modelos abertos e execução local](08-llmops-e-serving.md#modelos-abertos-e-execução-local)

## No projeto

A extração do [Radar de vagas](https://radar-vagas.fbossolani.workers.dev) está quase toda em um arquivo: [`src/extract.ts`](https://github.com/felipebossolani/radar-vagas/blob/etapa-02/src/extract.ts). Código na tag [`etapa-02`](https://github.com/felipebossolani/radar-vagas/tree/etapa-02).

| Tópico | No Radar |
|---|---|
| [Prompt e aprendizado em contexto](#prompt-e-aprendizado-em-contexto) | Uma regra por campo, e `unknown` como resposta quando a vaga não diz |
| [Engenharia de contexto](#engenharia-de-contexto) | Entram só cargo, departamento, local e descrição. O texto da vaga vai entre tags e é tratado como dado, não como instrução |
| [Saída estruturada e schemas](#saída-estruturada-e-schemas) | JSON Schema no pedido e conferência na volta: tecnologia ou salário que não está no texto da vaga é descartado |

## Você domina quando

- [ ] Você escreve um prompt com instrução, exemplos e formato de saída, e prova a melhora contra um conjunto fixo de casos.
- [ ] Você monta o contexto de uma chamada sabendo o que entra, em que ordem e o que sai por orçamento de tokens.
- [ ] Você organiza o prompt para aproveitar cache de prefixo e calcula quanto isso economiza.
- [ ] Você define um schema para a saída, valida a resposta e trata recusa, truncamento e JSON inválido.
- [ ] Você explica a diferença entre pedir JSON no prompt e decodificação restrita, e liga a segunda num servidor de modelo aberto.

---

[← 01. Fundamentos de LLM](01-fundamentos-de-llm.md) · [Índice](../README.md) · [03. Representações →](03-representacoes.md)
