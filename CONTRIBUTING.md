# Como contribuir

PR é bem-vindo, principalmente com fonte em português ou link quebrado consertado.

## O que entra como fonte

- **Estável**: documentação oficial, blog de quem pratica, paper, curso. Nada que deva sumir em seis meses.
- **Gratuita, de preferência.** Livro pago entra só como complemento, nunca como ⭐.
- **Sem venda.** Post de marketing de fornecedor, conteúdo patrocinado e "top 10 ferramentas" não entram.
- **Ensina o tópico.** A fonte precisa explicar o assunto do tópico onde está, e não só mencioná-lo.

Uma fonte em português que cubra o mesmo que uma em inglês ganha preferência.

## Formato

Cada etapa é um arquivo em [`etapas/`](etapas/). Para cada tópico:

```markdown
## Nome do tópico

Uma ou duas frases: por que isso importa para quem coloca IA em produção.

- ⭐ [Título, de Autor](url) 🇺🇸
- [Outra fonte](url) 🇧🇷

**Conecta com:** [NN. Tópico](arquivo.md#anchor)
```

- Cada tópico tem de 2 a 4 fontes e exatamente uma ⭐, sempre a primeira da lista.
- Toda fonte leva 🇧🇷 (tem versão em português, e o link aponta para ela) ou 🇺🇸 (só inglês).
- **Conecta com** só entra quando existe uma ligação real com outro tópico.
- Se você mudar um tópico, atualize também a árvore do [README](README.md) e a imagem. A imagem sai de [`roadmap/roadmap.html`](roadmap/roadmap.html): rode `./roadmap/render.sh` (precisa do Chrome) e confira o PNG.
- O site é gerado dos mesmos arquivos e publicado sozinho depois do merge. Não edite nada em `site/` para mudar conteúdo.

As trilhas de leitura ficam em [`trilhas/`](trilhas/). Lá as fontes são numeradas na ordem de estudo, sem ⭐, cada uma com uma frase sobre o que ela ensina.

## Links

Um GitHub Action checa links e âncoras em todo PR e toda segunda-feira. Se o link mudou de endereço, use a URL final.
