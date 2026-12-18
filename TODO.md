# TODO — Duarte Barba Cabelo e Bigode

- [x] Página inicial com identidade visual própria em branco, preto e bege #F8EFDE, apresentando a Duarte Barba Cabelo e Bigode e o Anderson Duarte.
  - Critério: a página deve apresentar a barbearia e o Anderson Duarte usando a paleta branco, preto e bege #F8EFDE.
- [x] Logo enviado aplicado ao site sem o fundo externo de madeira.
  - Critério: usar o logotipo fornecido no cabeçalho e agendamento, removendo somente o fundo externo de madeira; no rodapé, usar a versão horizontal branca fornecida para “Duarte — Barba, Cabelo & Bigode”, sem fundo preto; manter o logo do cabeçalho menor (redução de aproximadamente 20% nesta atualização).
- [x] Destaque para mais de 20 anos de aprendizado e mais de 1.000 atendimentos.
  - Critério: exibir que Anderson Duarte tem mais de 20 anos de aprendizado e mais de 1.000 atendimentos.
- [x] Remoção da seção “O que fazemos” a pedido.
  - Critério: remover a seção de serviços e o link “Serviços” do menu, sem deixar âncora quebrada.
- [x] Seção sobre a trajetória profissional do Anderson Duarte com retrato real.
  - Critério: identificar claramente Anderson Duarte como barbeiro; usar como retrato a foto enviada pelo usuário, com texto alternativo apropriado; apresentar a trajetória e a abordagem profissional somente com informações compartilhadas, sem criar biografia factual não fornecida.
- [x] Apresentação dos diferenciais da barbearia.
  - Critério: comunicar diferenciais de forma compatível com as informações disponíveis, sem alegações factuais não fornecidas.
- [x] Chamada para agendamento pelo WhatsApp, sem integração com plataforma de reservas.
  - Critério: incluir chamada para agendamento que abra uma conversa com Anderson Duarte pelo número informado, sem presumir integração com plataforma de reservas.
- [x] WhatsApp visível e flutuante.
  - Critério: exibir o número +55 (54) 9915-2898 na seção de agendamento e um ícone flutuante clicável, reconhecível e nas cores do WhatsApp, que abra a conversa no WhatsApp.
- [x] Instagram da barbearia no rodapé.
  - Critério: exibir um ícone clicável no rodapé ligado a https://www.instagram.com/asduarte83oficial/.
- [x] Imagens conceituais e placeholders claramente distintos de fotos reais.
  - Critério: identificar as imagens conceituais como estudos visuais; usar as fotos do ambiente e da área de convivência fornecidas pelo usuário e manter placeholders apenas para cortes e detalhes; não apresentar ilustrações ou placeholders como fotos reais do Anderson ou da barbearia.
  - Inspiração visual: https://donmanera.com.br/.
- [x] Galeria de fotos com placeholders para cortes e ambiente da barbearia.
  - Critério: exibir as fotos fornecidas do ambiente da barbearia e da área com mesa de bilhar e bar rústico; manter placeholders para foto de corte, preparado para substituição posterior por imagens reais.
- [x] Endereço da barbearia clicável para abrir no Google Maps.
  - Critério: exibir R. Ramiro Barcelos, 2121 - Planalto, Vacaria - RS, 95210-052 como link para https://maps.app.goo.gl/b4kUWWuM8m6aTZyD6 e incluir os dados fornecidos na marcação estruturada da barbearia.
- [x] SEO técnico, local e social fortalecido no conteúdo e nos metadados.
  - Critério: manter o conteúdo principal no HTML inicial; usar título de 30–60 caracteres, descrição de 50–160 caracteres, 3–8 termos de palavras-chave e hierarquia clara de títulos; identificar a barbearia e Vacaria, RS no conteúdo visível; fornecer Open Graph e Twitter Card coerentes com imagem social pública e texto alternativo; usar dados estruturados BarberShop com apenas informações confirmadas (nome, barbeiro, telefone, endereço, mapa e Instagram); omitir canonical, og:url e sitemap absoluto até haver domínio público real configurado; não inventar horário, preço ou coordenadas.
- [x] Melhorias de desempenho sem dependência de fontes externas.
  - Critério: remover a importação de Google Fonts, usar pilhas de fontes locais, priorizar a imagem principal, carregar a imagem conceitual secundária de forma preguiçosa e aplicar cache curto a recursos estáticos, mantendo HTML e JSON sem cache.
- [x] Layout responsivo para celular e desktop.
  - Critério: manter conteúdo e chamadas utilizáveis em larguras móveis e desktop.
- [x] Rodapé acessível ao rolar até o fim, sem sobreposição em celular.
  - Critério: manter o rodapé no fluxo normal no final do conteúdo e evitar que o botão flutuante do WhatsApp cubra o rodapé; validar rolagem, menu e ausência de overflow horizontal em viewports de 360 px e 390 px.
- [x] Sincronização do código com o repositório GitHub autorizado, sem publicar o site.
  - Critério: manter a branch main de https://github.com/eduardo21-tech/Site-Barbearia-Anderson sincronizada quando houver pedido autorizado de commit e push; não publicar o site apenas por sincronizar o código.


## Solicitação atual — galeria e referências de marca

- [x] Preservar referências de marca em `references/brand/`, sem vinculá-las automaticamente ao site.
  - Registrar que o recorte do cabeçalho é uma referência visual, não um logotipo isolado.
- [x] Acrescentar as três novas fotos reais do ambiente à galeria, preservando o placeholder específico para fotos de cortes.
  - Originais obtidos da pasta `public/images` na branch `main` do GitHub: `FOTO BARBEARIA 2.jpeg`, `FOTO BARBEARIA 3.jpeg` e `FOTO BARBEARIA 4.jpeg`.
  - Os originais foram mantidos; variantes WebP responsivas foram criadas para servir imagens menores conforme o viewport.
  - Validação em 18/12/2026: prévia conferida em desktop e celular (390 px), seis cartões exibidos, sem overflow horizontal; originais e variantes referenciadas respondem HTTP 200.


## Validação final — SEO e desempenho (16/12/2026)

- [x] Conferência visual e de resposta da página otimizada na prévia desktop e em viewport móvel temporário (~382 px internos): uma única H1, conteúdo renderizado, sem overflow horizontal; galeria e rodapé permanecem utilizáveis ao rolar.
- [x] Imagens responsivas verificadas: variantes WebP servidas por `srcset` foram carregadas conforme o viewport; imagens lazy-loaded da galeria e logos carregaram após rolagem.
- [x] Mantida a decisão de não declarar canonical, `og:url` ou sitemap absoluto antes de haver domínio público real.
- Não houve publicação, commit ou push da inserção das fotos; as fotos adicionais foram concluídas em 18/12/2026.


## Ajustes tipográficos e do cabeçalho — 16–18/12/2026

- [x] Ampliar moderadamente textos auxiliares, navegação, parágrafos e legendas em desktop e celular; validar na prévia em 1280 px e em viewport móvel (~382 px internos), sem overflow horizontal.
- [x] Aplicar Bronco, fornecida pelo usuário, aos títulos maiores e carregar a fonte local `public/fonts/BroncoPersonalUse.ttf` com pré-carregamento e `font-display: swap`; a Kleader anterior foi substituída e removida do diretório público.
  - Observação técnica: a fonte Bronco não inclui alguns caracteres acentuados; nesses glifos o navegador usa a fonte serifada de fallback para preservar a leitura.
  - O nome do arquivo indica “Personal Use” e os metadados reservam todos os direitos; confirmar uma licença adequada para uso comercial antes de publicar ou distribuir o site com esse arquivo.
- [x] Reduzir em cerca de 20% a largura do logotipo do cabeçalho em desktop, tablet e celular.
- [x] Validação em 18/12/2026: Bronco carregada no navegador, prévia conferida em desktop e celular (390 px), sem overflow horizontal; logo mede 140 px em desktop e 101 px no celular.
- Não houve commit, push ou publicação para esta alteração; aguardar autorização específica do usuário.


## Alinhamento do cabeçalho e botão western — 18/12/2026

- [x] Alinhar a margem esquerda do logo do cabeçalho ao início do título principal em desktop, tablet e celular.
- [x] Substituir o contorno reto do botão “Agendar horário” por uma borda CSS trançada em tons de corda/couro, preservando o contraste no hover e o foco de teclado.
- [x] Validação visual e geométrica em 1440 px, 768 px e 390 px: margem do logo e do título alinhadas (diferença 0 px), sem overflow horizontal.
- Não houve commit, push ou publicação para esta alteração.


## Legibilidade da história e dos diferenciais — 18/12/2026

- [x] Aumentar o texto de apoio da história para 15 px (chamada: 21 px em telas maiores e 20 px no celular).
- [x] Aumentar as descrições dos diferenciais para 14 px em desktop, tablet e celular.
- [x] Conferir tamanhos calculados em 1280 px, 768 px e 390 px; nenhum overflow horizontal foi detectado.
- Esta alteração segue apenas na prévia: sem commit, push ou publicação.


## Galeria em carrossel — 18/12/2026

- [x] Trocar a grade de fotos por um carrossel ao lado do texto, mantendo as cinco fotos reais e o placeholder de corte.
- [x] Fazer o avanço automático a cada 5 segundos e incluir navegação anterior/próxima, pontos de seleção e controle de pausa/reprodução.
- [x] Pausar ao passar o cursor, focar os controles ou ocultar o navegador; respeitar a preferência de movimento reduzido e manter anúncio acessível na navegação manual.
- [x] Validar troca automática após 5,3 segundos, controles manuais em viewport móvel de 390 px e ausência de overflow horizontal.
- A implementação segue apenas na prévia: sem commit, push ou publicação.


## Destaque para experiência e atendimentos — 18/12/2026

- [x] Ampliar os números dos 20+ anos e 1.000+ atendimentos para 54 px em desktop, 50 px em tablet e 44 px em celular; aumentar os respectivos rótulos.
- [x] Validar desktop (1280 px), tablet (768 px) e celulares (390 e 360 px), sem overflow horizontal.
- A atualização segue apenas na prévia: sem commit, push ou publicação.


## Ordem das seções — 18/12/2026

- [x] Posicionar a galeria imediatamente depois de “A história” e antes dos diferenciais, preservando as âncoras e os seis slides.
- [x] Validar a ordem no HTML e conferir visualmente a sequência história → galeria na prévia.
- A alteração segue apenas na prévia: sem commit, push ou publicação.


## Tipografia sem itálico — 18/12/2026

- [x] Remover a inclinação itálica dos textos destacados e do índice decorativo, preservando cores e hierarquia visual.
- [x] Confirmar no navegador que todos os trechos destacados usam `font-style: normal`, sem overflow horizontal.
- A alteração segue apenas na prévia: sem commit, push ou publicação.
