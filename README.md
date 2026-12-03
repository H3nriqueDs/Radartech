# RADAR TECH

Vitrine brasileira de tecnologia e ofertas de afiliados. O visitante escolhe um produto e segue para a plataforma parceira. Não há carrinho, checkout próprio ou recebimento de pagamentos.

## Prévia local

Na pasta do repositório, sirva os arquivos por HTTP (não abra o HTML com `file://`, pois o navegador pode bloquear os módulos):

```sh
python3 -m http.server 8000
```

Acesse `http://localhost:8000/`. Para testar o mesmo subdiretório usado pelo GitHub Pages, sirva a pasta acima deste repositório com a pasta do projeto nomeada `Radartech` e use `http://localhost:8000/Radartech/`. Use caminhos relativos para imagens, CSS, scripts e páginas internas.

## Atualização da vitrine

1. Edite `catalog-data.js`, mantendo o formato dos produtos e das categorias existentes. Ao copiar um item, altere seu identificador para um novo valor único e estável.
2. Informe o nome, a descrição, a marca, a categoria, a imagem e a plataforma. Otimize imagens, prefira WebP ou AVIF e garanta que a marca tenha direito de uso.
3. Cole a URL HTTPS de afiliado confirmada pelo titular, exatamente como foi gerada. Não remova parâmetros nem transforme URLs curtas. Confirme que o destino é o produto e a variante corretos antes da publicação.
4. Só inclua valor, desconto, avaliações, estoque ou data quando confirmados. Deixe campos sem informação ausentes ou nulos conforme o formato dos registros. Não reutilize como promoção atual um preço já vencido.
5. Revise as coleções e retire o item de vistas promocionais quando a campanha terminar. Abra a prévia e teste busca, categoria, favoritos, compartilhamento e o texto de comissão.
6. Ajuste os links sociais nas áreas de navegação em caso de mudança e mantenha a mesma URL oficial no rodapé e nas páginas informativas.

As categorias usam fragmentos da URL para funcionar sem roteamento de servidor no GitHub Pages. Não inclua esses fragmentos no sitemap como se fossem páginas independentes.

## Publicação e reversão

O endereço público esperado é <https://h3nriqueds.github.io/Radartech/>. Antes de publicar, confirme em **Settings → Pages** a origem configurada (branch e pasta). Valide a prévia, integre a versão revisada à origem do Pages e confirme a versão servida no endereço público.

O ponto de restauração registrado antes da reformulação é a branch `backup/antes-reformulacao-2026-12-03`. Para desfazer uma publicação, prefira reverter o commit de lançamento numa nova branch e integrar essa reversão sem reescrever o histórico. Compare o conteúdo restaurado com o ponto de restauração e teste o endereço público novamente.

### Verificações recomendadas

- Teste teclado, foco visível, redução de movimento, contraste e leitor de tela.
- Teste a abertura e o fechamento do menu e da gaveta do telefone em telas estreitas e largas. Confira se não há rolagem horizontal involuntária.
- Recarregue páginas e links compartilhados (categoria e produto). Confirme favoritos após recarregar e o redirecionamento correto de cada loja. Abrir uma URL não confirma a atribuição da comissão; a confirmação da atribuição exige dados do programa de afiliados.
- Execute Lighthouse na versão servida e registre data, URL, dispositivo, configuração e resultado. Não confunda coleta de laboratório com métricas de campo como INP. Só declare pontuações medidas.
- Revise os avisos de privacidade antes de ativar qualquer ferramenta de medição. Não carregue rastreadores opcionais antes da definição de finalidade e base legal; comunique as mudanças e implemente controles adequados ao tratamento.

### Rastreamento e indexação

`sitemap.xml` lista as páginas públicas da vitrine. Envie o sitemap do projeto diretamente pelo Search Console. O arquivo `robots.txt` deste repositório serve como modelo: [rastreadores consultam o arquivo na raiz do host](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt?hl=pt-BR), não em `/Radartech/robots.txt`. Se a raiz do domínio estiver sob sua administração, integre o apontamento para o sitemap ao arquivo existente ali, sem sobrescrever regras de outros projetos.
