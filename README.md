# MJ Flex Colchões

[Abrir as dez propostas](https://soldieg.github.io/mj-flex-colchoes/)

Na galeria, alterne entre a loja e a ficha de produto. Clique em qualquer imagem para abrir a página correspondente. Use “Próxima” para trocar de versão e “Galeria” para voltar. O botão “Escolher” salva a favorita no navegador. Para compartilhar a escolha, envie o número ou copie o endereço da proposta.

## Edição pelo GitHub

Abra um dos arquivos abaixo, clique no lápis e salve em **Commit changes** na branch main. O GitHub Pages republica a pasta raiz. Para trabalhar localmente, abra index.html ou execute `python3 -m http.server 3000` na raiz do projeto.

- [dados.js](dados.js) reúne contatos, lojas e fichas. Em prices a ordem é Solteiro, Casal, Queen e King, em reais inteiros. Use null para exibir “Consultar”. O campo img aponta para o número da foto em [fotos](fotos). Os destaques e a compra no site consultam a mesma tabela. Os PDFs e as miniaturas são estáticos e precisam ser atualizados separadamente.
- [propostas.js](propostas.js) contém os textos da galeria. Em [site.js](site.js), as listas pages, actions e results definem a entrada, os controles e os resultados das dez lojas.
- [perfis.js](perfis.js) contém o perfil de uso de cada colchão e os pontos para conferir na loja. Os registros usam o número do modelo em dados.js.
- [produto.js](produto.js) define dez páginas de detalhe e prepara a mensagem do WhatsApp. [base.js](base.js) reúne os links, campos e opções comuns. Nunca coloque tokens ou dados de clientes no código.
- [estilo.css](estilo.css) contém a identidade comum e as regras .v1 a .v10. [loja.css](loja.css) controla as fichas e os componentes específicos de cada versão. Cada página em [sites](sites) escolhe uma versão com data-site. As miniaturas em [previews](previews) são capturas de 1340 × 780 pixels. Atualize-as após alterar o visual.
- [Catálogos](catalogos) e fotografias de produtos e lojas são da base MJ Flex. A ambientação do quarto foi gerada para a capa. Tipografia DM Sans e Newsreader com licenças em fontes.

## Critérios de comparação

Para manter as propostas comparáveis, todas usam as mesmas 24 fichas e quatro tamanhos. Há 88 preços de referência e oito lacunas. Os modelos Essentiel, Dueto, Marfim, Lyon Biflex e Viena Biflex precisam de confirmação para King. A versão de cada produto, preços, disponibilidade e garantias devem ser confirmados com a loja. A venda começa no WhatsApp. Sem carrinho, pagamentos ou envio automático de mensagens.

## Experiências de compra

Cada colchão tem um endereço próprio que pode ser compartilhado. Em [Le Griff Casal na versão 05](https://soldieg.github.io/mj-flex-colchoes/sites/produto.html?v=5&id=2&t=1&par=22), v é a proposta, id é o número do colchão, t é o tamanho (0 a 3) e par é o segundo colchão.

| Versão | Experiência | O que chega ao atendimento além do modelo, tamanho, medida e preço disponível |
| --- | --- | --- |
| 01 | Duplas com indicação de uso | Pedido de confirmação |
| 02 | Busca, estrutura e ordenação | Pedido de confirmação |
| 03 | Medidas da cama e cálculo de altura | Altura informada da base |
| 04 | Perguntas de leitores e fichas editoriais | Pedido de confirmação |
| 05 | Comparação direta | Segundo colchão |
| 06 | Materiais e respectivas funções | Consulta sobre a composição se estiver em aberto |
| 07 | Loja de preferência e roteiro de teste | Endereço e pergunta sobre exposição |
| 08 | Preço por tamanho e diferença para o orçamento | Limite informado |
| 09 | Escolha para duas pessoas | Interesse em movimento, largura ou calor |
| 10 | Questionário e prévia do atendimento | Limite, conforto e pergunta opcional |

O botão abre wa.me com o texto preparado. O cliente decide se quer enviar a mensagem. A pergunta opcional permanece no navegador até o cliente clicar no botão e não compõe o endereço compartilhável da ficha.

Referências consultadas depois dos PDFs da MJ Flex

- [Ortobom](https://www.ortobom.com.br/3-passos-escolher-colchao-ideal) organiza a escolha por tamanho e conforto. Nas propostas 03 e 05, a escolha leva diretamente a preços e fichas.
- [Castor](https://www.colchoescastor.com.br/categoria_produto/colchoes/) agrupa os modelos por linhas. A vitrine da MJ Flex destaca as características de cada produto e permite comparar o mesmo tamanho.
- [INER e Pró-Espuma](https://proespuma.org.br/tabela-biotipo/) orientam a leitura da densidade.
