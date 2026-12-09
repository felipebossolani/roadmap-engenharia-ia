# 07. Segurança

Todo texto que entra no modelo pode ser uma instrução de quem ataca.

**Base em 00:** [HTTP e APIs](00-fundamentos-de-engenharia.md#http-e-apis) · [Observabilidade](00-fundamentos-de-engenharia.md#observabilidade) · [Bancos de dados](00-fundamentos-de-engenharia.md#bancos-de-dados)

Visão geral para começar:

- [OWASP Top 10 para aplicações com LLM](https://genai.owasp.org/llm-top-10/) 🇺🇸

## Guardrails

Checagens na entrada e na saída do modelo: tema fora de escopo, conteúdo tóxico, vazamento de dado, formato inválido. São código ou modelos menores em volta do principal, não uma frase no prompt.

- ⭐ [How to implement LLM guardrails, cookbook da OpenAI](https://developers.openai.com/cookbook/examples/how_to_use_guardrails) 🇺🇸
- [Mitigar jailbreaks e injeções de prompt, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) 🇧🇷
- [NeMo Guardrails, da NVIDIA](https://github.com/NVIDIA-NeMo/Guardrails) 🇺🇸
- [Llama Guard, o artigo](https://arxiv.org/abs/2312.06674) 🇺🇸

**Conecta com:** [08. Cache, latência e custo](08-llmops-e-serving.md#cache-latência-e-custo) · [10. Integração com o produto](10-produto-e-arquitetura.md#integração-com-o-produto)

## Defesa contra prompt injection

Documento, e-mail, página web e resultado de ferramenta podem carregar instruções. Não existe filtro que resolva. A defesa é de arquitetura: limitar o que o modelo pode fazer depois de ler conteúdo não confiável.

- ⭐ [The lethal trifecta for AI agents, de Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) 🇺🇸
- [Design patterns for securing LLM agents against prompt injections, o artigo](https://arxiv.org/abs/2506.08837) 🇺🇸
- [LLM01: Prompt injection, da OWASP](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) 🇺🇸
- [Projetando agentes de IA para resistir à injeção de prompt, da OpenAI](https://openai.com/pt-BR/index/designing-agents-to-resist-prompt-injection/) 🇧🇷

**Conecta com:** [Permissões e sandbox de agentes](#permissões-e-sandbox-de-agentes) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Permissões e sandbox de agentes

Agente com acesso amplo transforma uma injeção em incidente. Dê o mínimo de ferramentas e escopo, isole a execução de código e trate cada servidor MCP como dependência de terceiro.

- ⭐ [LLM06: Excessive agency, da OWASP](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) 🇺🇸
- [Making Claude Code safer with sandboxing, da Anthropic](https://www.anthropic.com/research/claude-code-sandboxing) 🇺🇸
- [Security best practices, documentação do MCP](https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices) 🇺🇸
- [Configurar a ferramenta Bash em sandbox, documentação do Claude Code](https://code.claude.com/docs/pt/sandboxing) 🇧🇷

**Conecta com:** [08. Ciclo de vida em produção](08-llmops-e-serving.md#ciclo-de-vida-em-produção) · [10. Arquitetura de apps de IA](10-produto-e-arquitetura.md#arquitetura-de-apps-de-ia)

## Privacidade e dados sensíveis

Tudo que entra no prompt vai para o provedor e costuma parar em log, trace e dataset de eval. Mascare PII antes de enviar, saiba a política de retenção do provedor e trate logs como dado pessoal. A LGPD vale aqui como para qualquer sistema.

- ⭐ [LLM02: Sensitive information disclosure, da OWASP](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/) 🇺🇸
- [Presidio, para detectar e mascarar PII](https://presidio.dataprivacystack.org/) 🇺🇸
- [API e retenção de dados, documentação da Anthropic](https://platform.claude.com/docs/pt-BR/manage-claude/api-and-data-retention) 🇧🇷
- [Data controls, documentação da OpenAI](https://developers.openai.com/api/docs/guides/your-data) 🇺🇸

**Conecta com:** [08. Modelos abertos e execução local](08-llmops-e-serving.md#modelos-abertos-e-execução-local) · [09. Dados sintéticos](09-adaptacao.md#dados-sintéticos)

## Você domina quando

- [ ] Você coloca validação de entrada e saída em volta do modelo e mede quanto ela adiciona de latência.
- [ ] Você aponta, no diagrama do seu sistema, onde conteúdo não confiável encontra dado privado e um canal de saída, e corta uma das três pontas.
- [ ] Você roda um agente com o mínimo de permissões, com execução isolada e sem credencial exposta ao modelo.
- [ ] Você mascara PII antes da chamada ao provedor e nos logs, e sabe por quanto tempo o provedor guarda o que recebe.
- [ ] Você tenta quebrar o próprio sistema com injeção indireta antes de publicar.

---

[← 06. Avaliação](06-avaliacao.md) · [Índice](../README.md) · [08. LLMOps e serving →](08-llmops-e-serving.md)
