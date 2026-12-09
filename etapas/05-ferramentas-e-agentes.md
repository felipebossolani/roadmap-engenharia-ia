# 05. Ferramentas e agentes

Do modelo que responde ao sistema que age.

**Base em 00:** [Filas e processamento assíncrono](00-fundamentos-de-engenharia.md#filas-e-processamento-assíncrono) · [Bancos de dados](00-fundamentos-de-engenharia.md#bancos-de-dados) · [Feedback e controle do usuário](00-fundamentos-de-engenharia.md#feedback-e-controle-do-usuário) · [HTTP e APIs](00-fundamentos-de-engenharia.md#http-e-apis) · [Resiliência](00-fundamentos-de-engenharia.md#resiliência)

**Base em 01:** [Janela de contexto e limites](01-fundamentos-de-llm.md#janela-de-contexto-e-limites) · [Modelos de raciocínio](01-fundamentos-de-llm.md#modelos-de-raciocínio)

Visão geral para começar:

- [AI Agents for Beginners, da Microsoft](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/README.md) 🇧🇷
- [Agents, de Chip Huyen](https://huyenchip.com/2025/01/07/agents.html) 🇺🇸

## Chamada de ferramentas

O modelo não executa nada. Ele devolve um pedido de chamada com argumentos, e o seu código executa. Nome, descrição e schema da ferramenta decidem se ele acerta.

- ⭐ [Uso de ferramentas com Claude, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/agents-and-tools/tool-use/overview) 🇧🇷
- [Function calling, documentação da OpenAI](https://developers.openai.com/api/docs/guides/function-calling) 🇺🇸
- [Writing effective tools for AI agents, da Anthropic](https://www.anthropic.com/research/writing-tools-for-agents) 🇺🇸
- [Uso de ferramentas, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/04-tool-use/README.md) 🇧🇷

**Conecta com:** [Protocolos (MCP e A2A)](#protocolos-mcp-e-a2a) · [07. Permissões e sandbox de agentes](07-seguranca.md#permissões-e-sandbox-de-agentes) · [06. Tracing e depuração](06-avaliacao.md#tracing-e-depuração)

## Workflows agênticos

Nem todo problema pede um agente autônomo. Encadeamento, roteamento e paralelização com passos fixos resolvem a maioria dos casos com menos custo e mais previsibilidade.

- ⭐ [Building effective agents, da Anthropic](https://www.anthropic.com/research/building-effective-agents) 🇺🇸
- [Padrões de design agêntico, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/03-agentic-design-patterns/README.md) 🇧🇷
- [How we built our multi-agent research system, da Anthropic](https://www.anthropic.com/research/multi-agent-research-system) 🇺🇸
- [Agent Engineer, de Addy Osmani](https://addyosmani.com/agents/) 🇺🇸

**Conecta com:** [06. Estratégia de evals](06-avaliacao.md#estratégia-de-evals) · [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Memória e estado do agente

O modelo não lembra de nada entre chamadas. Histórico, resumo, estado da tarefa e memória de longo prazo são dados que você guarda e decide o que volta para o contexto.

- ⭐ [Effective context engineering for AI agents, da Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) 🇺🇸
- [Memória de agentes, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/13-agent-memory/README.md) 🇧🇷
- [Persistence, documentação do LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence) 🇺🇸
- [Effective harnesses for long-running agents, da Anthropic](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) 🇺🇸

**Conecta com:** [07. Privacidade e dados sensíveis](07-seguranca.md#privacidade-e-dados-sensíveis) · [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo)

## Protocolos (MCP e A2A)

MCP padroniza como um app expõe ferramentas e dados para qualquer modelo. A2A padroniza como agentes de sistemas diferentes conversam. Você escreve a integração uma vez.

- ⭐ [What is the Model Context Protocol, documentação oficial](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) 🇺🇸
- [Protocolos agênticos, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/11-agentic-protocols/README.md) 🇧🇷
- [Agent2Agent Protocol, documentação oficial](https://a2a-protocol.org/latest/) 🇺🇸
- [A2A and MCP, documentação do A2A](https://a2a-protocol.org/latest/topics/a2a-and-mcp/) 🇺🇸

**Conecta com:** [07. Defesa contra prompt injection](07-seguranca.md#defesa-contra-prompt-injection) · [07. Permissões e sandbox de agentes](07-seguranca.md#permissões-e-sandbox-de-agentes)

## Humano no loop

Ação irreversível, cara ou externa passa por aprovação. O agente pausa, guarda o estado, espera a decisão e retoma de onde parou.

- ⭐ [Construindo agentes confiáveis, aula do AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners/blob/main/translations/pt-BR/06-building-trustworthy-agents/README.md) 🇧🇷
- [Interrupts, documentação do LangGraph](https://docs.langchain.com/oss/python/langgraph/interrupts) 🇺🇸
- [Human-in-the-loop, documentação do OpenAI Agents SDK](https://openai.github.io/openai-agents-python/human_in_the_loop/) 🇺🇸
- [12-Factor Agents, da HumanLayer](https://github.com/humanlayer/12-factor-agents) 🇺🇸

**Conecta com:** [07. Permissões e sandbox de agentes](07-seguranca.md#permissões-e-sandbox-de-agentes) · [06. Análise de erros](06-avaliacao.md#análise-de-erros) · [10. Integração com o produto](10-produto-e-arquitetura.md#integração-com-o-produto)

## Você domina quando

- [ ] Você implementa o loop de tool use na mão, sem framework, com validação de argumentos e tratamento de erro.
- [ ] Você escolhe entre workflow fixo e agente autônomo e justifica pelo custo e pela previsibilidade.
- [ ] Você decide o que o agente guarda, o que resume e o que descarta entre turnos e sessões.
- [ ] Você expõe uma ferramenta do seu sistema como servidor MCP e a usa a partir de um cliente.
- [ ] Você coloca aprovação humana numa ação crítica e o agente retoma depois de uma pausa longa.

---

[← 04. RAG](04-rag.md) · [Índice](../README.md) · [06. Avaliação →](06-avaliacao.md)
