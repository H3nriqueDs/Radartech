# Validação da RADAR TECH

## Entrega

- Abertura com radar, partículas, pausa e redução de movimento. Smartphone existente com tela inicial, atalhos, painéis, gaveta e navegação por toque e teclado.
- Catálogo com 12 categorias, sete coleções, busca por termos ou marca, filtros, favoritos locais e links de compartilhamento.
- Dados do catálogo centralizados em `catalog-data.js`. Os três links de afiliado existentes foram preservados sem alterar seu endereço. Os preços e avaliações sem verificação vigente não aparecem.
- Navegação responsiva, redes sociais, aviso de afiliados, páginas de privacidade e termos, metadados e sitemap. Sem checkout próprio ou ferramenta externa de analytics ativada.
- Implementação estática em HTML, CSS e módulos JavaScript, mantendo a estrutura de publicação existente do GitHub Pages, sem acrescentar um processo de compilação ao site.

## Testes antes da publicação

| Teste | Resultado |
| --- | --- |
| Chromium, sete perfis de 320 a 2560 px | Sem transbordamento horizontal, sobreposição entre título e aparelho ou corte no menu inferior do aparelho. Android e iPhone foram simulados no Chromium, não testados em aparelhos físicos ou no Safari. |
| Controles | Menu móvel, Escape, busca, filtros de marca e categoria, coleções, gaveta, atalhos do telefone, favoritos persistentes, compartilhamento e retorno à coleção verificados. |
| Links de afiliado | Os três endereços renderizados correspondem aos originais. A verificação HTTP do destino recebeu 403 do serviço; a página final dos anúncios e a atribuição de comissão não foram confirmadas. |
| Acessibilidade | A auditoria axe-core não apontou violações nas regras WCAG A/AA executadas na home, privacidade e termos. Isso não substitui uma auditoria completa. |
| Lighthouse móvel em servidor local | Performance **98**, acessibilidade **100**, boas práticas **100**, SEO **100**. LCP **1,4 s**, CLS **0**, TBT **160 ms**, carga total medida **125 KiB**. Uma execução de laboratório, não números de usuários reais. |
| INP e taxa de quadros | Não medidos em produção; TBT não é INP. |
| SEO | Sitemap válido; o arquivo `robots.txt` fica no subdiretório do projeto e não substitui o `/robots.txt` na raiz do domínio. |

## Restauração

A branch `backup/antes-reformulacao-2026-12-03` preserva o commit `0c8dfb381c15b27a912d6a49402dbc0043b49d6f`. O HTML do site público e o arquivo do smartphone recuperados antes da reforma correspondiam a esse ponto. Consulte o README para manutenção e reversão sem reescrever o histórico.
