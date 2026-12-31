const guia = `<section id="guia"><small>Guia do sono</small><h2>Como escolher seu colchão</h2><div class="trio"><article><h3>Espuma</h3>D28 indica 28 kg de espuma por metro cúbico. A firmeza também depende das camadas. Confira o limite de peso na etiqueta.</article><article><h3>Molas</h3>As ensacadas trabalham de forma independente e ajudam a reduzir o movimento entre os lados. As Bonnell são interligadas.</article><article><h3>Conforto e uso</h3>Deite-se na posição em que dorme. Veja se o colchão tem uma ou duas faces de uso e confira a altura total com a base.</article></div>${n === 3 ? '' : '<div class="sizes">' + medidas + '</div>'}<a href="https://proespuma.org.br/tabela-biotipo/"><u>Consultar a tabela de densidades do INER ↗</u></a></section>`
const hero = (html, extra = '') => `<div class="hero v${n}" ${extra}>${html}</div>`
const capitulo = () => produtos.slice(s.cap * 2, s.cap * 2 + 2)
const formBusca = () =>
  `<label>Buscar colchão<input id="busca" type="search" placeholder="Modelo ou fabricante"></label>${mkSelect('est', 'Estrutura', tipos)}${mkSelect('ord', 'Ordenar por', ['Destaques', 'Menor preço', 'Maior preço'])}`
const historias = [
  [
    'Divido a cama. Vou sentir o outro se mexer?',
    'Em molas ensacadas, cada mola é envolvida individualmente. Experimente deitar enquanto a outra pessoa vira de lado e observe quanto o movimento chega até você.',
    [2, 22, 17],
  ],
  [
    'D45 é sempre melhor que D33?',
    'A densidade mede a massa da espuma por volume. Mais densidade não garante conforto. Compare a firmeza declarada e o limite indicado na etiqueta para cada pessoa.',
    [6, 18, 21],
  ],
  [
    'Posso virar o colchão?',
    'Nos modelos de dupla face, o fabricante orienta como alternar os lados. Em um colchão de face única, use sempre o tampo superior e siga o manual para girar a peça.',
    [13, 20, 18],
  ],
]
const itinerarios = [
  [
    'Acorda quando alguém se vira?',
    'Comece pelas molas ensacadas. Ao experimentar em dupla, observe como a superfície reage quando um dos dois muda de posição.',
    [22, 2, 17, 10, 16, 19, 4, 11],
  ],
  [
    'Quanto espaço sobra para cada um?',
    'Compare a largura da cama antes de pensar na firmeza. Meça também a circulação ao redor da base.',
    [17, 13, 6, 22, 18],
  ],
  [
    'Sente calor durante a noite?',
    'Experimente uma camada com gel. A ventilação do quarto, a roupa de cama e o tecido também influenciam o conforto térmico.',
    [22],
  ],
]
const pages = [
  () =>
    hero(
      titulo(
        'MJ Flex Colchões • 12 capítulos',
        'O seu jeito<br>de <i>descansar.</i>',
        'Folheie a coleção, dois colchões por vez. Cada dupla traz um detalhe para observar na loja.',
        'Folhear a coleção',
      ),
    ),
  () =>
    hero(
      `<div>${titulo('Mais vendido • Sankonfort', 'Le Griff', 'Molas ensacadas, 33 cm de altura e conforto firme.')}<div id="oferta"></div></div><a id="destaque" href="${url(porId(2))}">${foto(porId(2))}</a>`,
    ),
  () =>
    hero(
      titulo(
        'Guia de medidas',
        'Qual é o tamanho <i>da sua cama?</i>',
        'Escolha uma medida ou informe as dimensões da sua base.',
      ) +
        '<div class="sizes">' +
        medidas +
        '</div>',
    ),
  () =>
    hero(
      '<div class="revista"></div>' +
        titulo(
          'Caderno do sono &nbsp; / &nbsp; Nº 01',
          'Espuma<br>ou <i>molas?</i>',
          'Três perguntas de quem está trocando de colchão, com sugestões para experimentar.',
          'Ler as matérias',
        ),
    ),
  () =>
    hero(
      titulo(
        'Comparador • 24 modelos',
        'Qual toque você prefere?',
        'Escolha dois colchões. Compare os materiais e abra a ficha do seu favorito.',
      ) +
        `<div class="filters">${modeloSelect('a', 'Primeiro modelo', number('a', 1, 24, 22))}${modeloSelect('par', 'Segundo modelo', s.par)}${mkSelect('t', 'Tamanho', mj.tamanhos)}</div>` +
        '<div id="versus"></div>',
      'id="catalogo"',
    ),
  () =>
    hero(
      titulo(
        'Anatomia do colchão',
        'Camada por <i>camada.</i>',
        'Do tampo à sustentação, descubra a função de cada material e em quais colchões ele aparece.',
        'Explorar materiais',
      ) +
        '<figure>' +
        layers +
        '<figcaption>Ilustração de um colchão de molas</figcaption></figure>',
    ),
  () =>
    hero(
      titulo(
        'São Paulo • 3 endereços',
        'Experimente <i>na loja.</i>',
        'Escolha a unidade para preparar sua visita. Confirme com a equipe quais modelos estão em exposição.',
      ) +
        '<div class="trio">' +
        mj.lojas
          .map(
            (x, i) =>
              `<a class="store" href="#catalogo" data-unit="${i}"><img src="../fotos/${x.foto}.png" alt="Loja ${i + 1}"><small>Loja 0${i + 1}</small><strong>${x.endereco}</strong><u>Escolher esta loja →</u></a>`,
          )
          .join('') +
        '</div>',
      'id="lojas"',
    ),
  () =>
    hero(
      titulo(
        'Preços de referência',
        'Quanto quer investir?',
        'Escolha o tamanho para aplicar seu limite. Toque em qualquer valor para abrir a ficha naquela medida.',
      ) +
        `<div class="filters">${mkSelect('t', 'Tamanho de referência', mj.tamanhos)}${campo('teto', 'Orçamento (R$)', 50000, 'Sem limite')}<button id="limpar">Limpar limite</button></div><div id="valores"></div>`,
      'id="catalogo"',
    ),
  () =>
    hero(
      '<div>' +
        titulo('Noite a dois', 'Dormir <i>em dupla.</i>', 'O que mais faz diferença na sua noite?') +
        tabs('cena', cenas) +
        botao('Ver sugestões') +
        '</div><a class="lua" id="lua" href="' +
        url(porId(22)) +
        '">' +
        foto(porId(22)) +
        '</a>',
    ),
  () =>
    hero(
      '<div>' +
        titulo(
          'Atendimento MJ Flex',
          'Vamos escolher <i>juntos?</i>',
          'Responda três perguntas para montar uma seleção. Só você decide quando falar com a equipe.',
        ) +
        botao('Falar agora pelo WhatsApp', wa()) +
        '</div><aside>' +
        quiz() +
        botao('Ver minha seleção') +
        '</aside>',
    ),
]
const headings = [
  '',
  'Folheie a coleção',
  'Encontre seu colchão',
  'Confira o encaixe',
  'Perguntas de leitores',
  '',
  'Explore os materiais',
  'Prepare sua visita',
  '',
  'Sua noite',
  'Sua seleção',
]
const actions = [
  '',
  mkSelect(
    'cap',
    'Capítulo',
    Array.from({ length: 12 }, (_, i) => numero(i + 1) + ' · ' + produtos[2 * i].section),
  ),
  formBusca(),
  '<form id="medir" class="filters"><label>Largura (cm)<input name="largura" type="number" min="1" max="500" required placeholder="138"></label><label>Comprimento (cm)<input name="comprimento" type="number" min="1" max="500" required placeholder="188"></label><button>Conferir medida</button></form><p id="aviso" role="status"></p>' +
    campo('base', 'Altura da base com os pés (cm)', 150, 'Ex. 40'),
  '',
  '',
  tabs(
    'mat',
    materiais.map((x) => x[0]),
  ),
  unidades(),
  '',
  '',
  '',
]
const principal = [5, 8].includes(n)
  ? ''
  : `<section id="catalogo"><small>MJ Flex / ${propostas[n - 1][0]}</small><h2>${headings[n]}</h2><div class="filters">${actions[n]}</div>${tamanhos()}<div id="resultado"></div></section>`
const aviso =
  '<p class="nota">Valores e medidas de referência. Confirme versão, estoque e garantia com a equipe.</p>'
const indice = () =>
  `<details class="indice"><summary>Todos os 24 colchões · ${size()}</summary><div>${produtos.map((m) => `<a href="${url(m)}">${m.name} <b>${preco(m.prices[s.t])} ↗</b></a>`).join('')}</div></details>`
const cards = (ms) => '<div class="cards">' + ms.map((m) => card(m)).join('') + '</div>'
const vazio =
  '<p>Nenhum modelo com dados confirmados para essa combinação. Ajuste os filtros ou abra a lista completa.</p>'
const mesa = () => {
  const lista = filtrar().sort(porPreco)
  return `<p>${lista.length} opções para ${mj.tamanhos[s.t]}${s.teto ? ' até ' + preco(s.teto) : ''}</p><div class="table"><table><thead><tr><th>Modelo</th>${mj.tamanhos.map((x) => '<th>' + x + '</th>').join('')}</tr></thead><tbody>${lista.map((m) => `<tr><th><a href="${url(m)}">${m.name} ↗</a></th>${m.prices.map((p, i) => `<td class="${s.t === i ? 'col' : ''}"><a href="${url(m, { t: i })}">${preco(p)}</a></td>`).join('')}</tr>`).join('')}</tbody></table></div>${!lista.length ? vazio : ''}`
}
const results = [
  () => {},
  () =>
    `<div class="spread">${capitulo()
      .map(
        (m) =>
          `<a href="${url(m)}">${foto(m)}<h3>${m.name}</h3><p>${m.perfil}</p><b>${preco(m.prices[s.t])} · Ver detalhes ↗</b></a>`,
      )
      .join(
        '',
      )}</div><div class="tabs"><button data-key="cap" value="${(s.cap + 11) % 12}">← Anterior</button>${s.cap + 1} / 12<button data-key="cap" value="${(s.cap + 1) % 12}">Próxima dupla →</button></div>`,
  () => {
    const m = porId(2)
    document.querySelector('#destaque').href = url(m)
    document.querySelector('#oferta').innerHTML =
      `<strong>${preco(m.prices[s.t])} <span>/ ${mj.tamanhos[s.t]}</span></strong>${botao('Ver Le Griff', url(m))}`
    const norm = (str) =>
      str
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
    const lista = filtrar().filter((m) =>
      norm(m.name + ' ' + m.brand).includes(norm(document.querySelector('#busca').value.trim())),
    )
    if (s.ord)
      lista.sort((a, b) =>
        !a.prices[s.t] ? 1 : !b.prices[s.t] ? -1 : (s.ord === 1 ? 1 : -1) * porPreco(a, b),
      )
    return lista.length ? cards(lista) : vazio
  },
  () => `<h3>${size()}</h3>${produtos.map((m) => faixa(m, 'Altura · ' + altura(m))).join('')}`,
  () =>
    historias
      .map(
        ([title, body, ids], i) =>
          `<div class="story"><div><small>Matéria 0${i + 1}</small><h3>${title}</h3><p>${body}</p></div><div>${ids.map((id) => faixa(porId(id))).join('')}</div></div>`,
      )
      .join(''),
  () => {
    const a = porId(s.a),
      b = porId(s.par)
    return a === b ? '<p>Escolha dois modelos diferentes para comparar.</p>' : comparar(a, b)
  },
  () =>
    `<div class="lab"><div><h3>${materiais[s.mat][0]}</h3><p>${materiais[s.mat][1]}</p></div><div>${produtos
      .filter((m) => possui(m, s.mat))
      .map((m) => faixa(m, estrutura(m)))
      .join('')}</div></div>`,
  () =>
    roteiro() +
    '<p>Abra um colchão para montar o roteiro de teste. Consulte a disponibilidade na unidade escolhida.</p>' +
    cards(produtos),
  mesa,
  () => {
    const [h, p, ids] = itinerarios[s.cena]
    const lua = document.querySelector('#lua')
    lua.href = url(porId(ids[0]))
    lua.innerHTML = foto(porId(ids[0]))
    return `<h3>${h}</h3><p>${p}</p>${s.cena === 1 ? '<h3>' + [44, 69, 79, 96.5][s.t].toLocaleString('pt-BR') + ' cm por pessoa se dividirem a largura ao meio</h3>' : ''}<div class="rail">${ids.map((id) => card(porId(id))).join('')}</div>`
  },
  () => {
    const l = filtrar().sort(porPreco)
    return `<p>${size()} · ${toques[s.pref]} · ${s.teto ? 'Até ' + preco(s.teto) : 'Sem limite de preço'}</p>${l.length ? '<h3>' + l.length + ' opções por ordem de preço</h3>' + l.map((m, i) => faixa(m, 'Opção ' + numero(i + 1))).join('') : vazio}`
  },
]
function render() {
  const r = document.querySelector('#resultado,#versus,#valores')
  r.innerHTML = results[n]() + aviso + indice()
}
if (n === 5) s.a = number('a', 1, 24, 22)
shell(
  pages[n - 1]() +
    principal +
    guia +
    (n === 7
      ? ''
      : '<section id="lojas"><small>São Paulo</small><h2>Visite nossas lojas</h2><div class="trio">' +
        lojas +
        '</div></section>'),
)
render()
controles(render)
function escolher(i) {
  document.querySelector('[data-key=t][value="' + i + '"]')?.click()
  const sel = document.querySelector('select[data-key=t]')
  if (sel) {
    sel.value = i
    sel.dispatchEvent(new Event('change', { bubbles: true }))
  }
}
document.querySelectorAll('[data-size]').forEach((a) => (a.onclick = () => escolher(+a.dataset.size)))
document.querySelectorAll('[data-unit]').forEach(
  (a) =>
    (a.onclick = () => {
      const el = document.querySelector('[data-key=loja]')
      el.value = a.dataset.unit
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }),
)
if (n === 2) document.querySelector('#busca').oninput = render
if (n === 8)
  document.querySelector('#limpar').onclick = () => {
    const input = document.querySelector('[data-key=teto]')
    input.value = ''
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }
if (n === 3)
  document.querySelector('#medir').onsubmit = (e) => {
    e.preventDefault()
    const d = new FormData(e.target)
    const i = mj.medidas.indexOf(d.get('largura') + ' × ' + d.get('comprimento'))
    document.querySelector('#aviso').textContent =
      i < 0
        ? 'Essa medida não corresponde aos quatro padrões. Confirme com a loja antes de escolher. A lista abaixo continua na medida anterior.'
        : 'A base corresponde ao padrão ' + mj.tamanhos[i] + '. Confira a altura final na ficha.'
    if (i >= 0) escolher(i)
  }
if (/^#produto-\d+$/.test(location.hash) && porId(location.hash.slice(9)))
  location.replace(url(porId(location.hash.slice(9))))
