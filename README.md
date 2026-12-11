# Texto na Foto — editor de Stories

Editor de texto em fotos para **Stories, Feed e Reels** do Instagram. Funciona direto no navegador (celular e computador), sem instalar nada e sem enviar fotos para servidor nenhum.

## Como usar

- **Online:** publique pelo GitHub Pages (abaixo) e abra o link no celular.
- **No computador:** baixe o repositório e abra o `index.html` no navegador.

## Versão mobile

Em telas de celular (até 760 px de largura) o editor muda de layout:

- **Barra de ferramentas inferior:** Foto, Texto, Estilos, Fundo, Roteiro e Mais (abre o painel de opções).
- **Painel de opções** em gaveta lateral (☰), com botões e controles maiores para o toque.
- **Janelas** (Estilos, Roteiro, Vídeo, Manual) abrem como folhas que sobem da parte de baixo.
- **Editor de texto** se ajusta ao teclado virtual: fontes e cores ficam visíveis acima do teclado.
- **Salvar** usa o compartilhamento do celular (salvar na galeria, enviar direto ao Instagram).
- Campos com fonte de 16 px para o iPhone não dar zoom sozinho; respeita o entalhe e a barra inferior (safe areas).
- Celular deitado: a barra inferior sai para sobrar espaço; tudo continua no ☰.

### Instalar como app (PWA)

Com o site publicado em `https`, dá para instalar na tela inicial:

- **Android (Chrome):** menu ⋮ → *Instalar app* / *Adicionar à tela inicial*.
- **iPhone (Safari):** botão Compartilhar → *Adicionar à Tela de Início*.

Depois da primeira visita, o editor abre mesmo sem internet (`sw.js`).

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages**.
2. Em *Build and deployment*, escolha **Deploy from a branch**, a branch desejada e a pasta **/ (root)**.
3. Salve. Em alguns minutos o site fica em `https://<usuario>.github.io/<repositorio>/`.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | Estrutura da página |
| `css/app.css` | Estilos |
| `js/app.js` | Toda a lógica do editor |
| `tests/e2e.js` | Testes automáticos (`node tests/e2e.js`, precisa do pacote `playwright`) |
| `manifest.webmanifest` | Dados do app instalável (nome, cores, ícones) |
| `sw.js` | Service worker: funcionamento offline |
| `icons/` | Ícones do app |
