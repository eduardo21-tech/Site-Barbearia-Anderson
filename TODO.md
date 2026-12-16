# TODO — Duarte Barba Cabelo e Bigode

- [x] Página inicial com identidade visual própria em branco, preto e bege #F8EFDE, apresentando a Duarte Barba Cabelo e Bigode e o Anderson Duarte.
  - Critério: a página deve apresentar a barbearia e o Anderson Duarte usando a paleta branco, preto e bege #F8EFDE.
- [x] Logo enviado aplicado ao site sem o fundo externo de madeira.
  - Critério: usar o logotipo fornecido no cabeçalho e agendamento, removendo somente o fundo externo de madeira; no rodapé, usar a versão horizontal branca fornecida para “Duarte — Barba, Cabelo & Bigode”, sem fundo preto; manter o logo do cabeçalho menor.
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
  - Critério: exibir as fotos fornecidas do ambiente da barbearia e da área com mesa de bilhar e bar rústico; manter placeholders para fotos de corte e detalhe, preparados para substituição posterior por imagens reais.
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
- [ ] Acrescentar as novas fotos reais do ambiente à galeria.
  - Bloqueio atual: o usuário esclareceu que se refere a `public/images/`; a pasta existe, mas no workspace consultado contém apenas `barbearia.webp`, `barbearia-bilhar.webp` e `duarte-footer-logo.webp`. As duas fotos de ambiente já estão na galeria; nenhuma foto adicional está disponível aqui. Aguardando a sincronização dos uploads adicionais ou que sejam anexados à conversa.


## Validação final — SEO e desempenho (16/12/2026)

- [x] Conferência visual e de resposta da página otimizada na prévia desktop e em viewport móvel temporário (~382 px internos): uma única H1, conteúdo renderizado, sem overflow horizontal; galeria e rodapé permanecem utilizáveis ao rolar.
- [x] Imagens responsivas verificadas: variantes WebP servidas por `srcset` foram carregadas conforme o viewport; imagens lazy-loaded da galeria e logos carregaram após rolagem.
- [x] Mantida a decisão de não declarar canonical, `og:url` ou sitemap absoluto antes de existir domínio público real.
- Nenhuma publicação, commit ou push foi feito. A inclusão de novas fotos reais permanece pendente conforme o bloqueio registrado acima.


## Ajustes tipográficos — 16/12/2026

- [x] Ampliar moderadamente textos auxiliares, navegação, parágrafos e legendas em desktop e celular; validar na prévia em 1280 px e em viewport móvel (~382 px internos), sem overflow horizontal.
- [ ] Aplicar a fonte Kleader aos títulos grandes. Pendente: receber a variação desejada e os arquivos webfont licenciados (`.woff2`/`.woff`) para uso no site; ainda não há fonte Kleader no workspace.
