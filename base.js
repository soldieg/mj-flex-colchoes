const q = new URLSearchParams(location.search)
function number(key, min, max, def) {
  const x = Number(q.get(key))
  return q.has(key) && Number.isInteger(x) && x >= min && x <= max ? x : def
}
const n = Number(document.body.dataset.site) || number('v', 1, 10, 1)
document.body.className = 'tema' + n
const produtos = mj.modelos.map((m) => {
  const [tipo, toque, perfil, explica, outro] = perfis[m.num]
  return { ...m, tipo, toque, perfil, explica, outro }
})
const porId = (id) => produtos.find((m) => m.num === Number(id))
const atual = porId(q.get('id'))
const s = {
  t: number('t', 0, 3, [3, 5, 9, 10].includes(n) ? 1 : 0),
  loja: number('loja', 0, 2, 0),
  teto: number('teto', 0, 50000, 0),
  base: number('base', 0, 150, 0),
  par: number('par', 1, 24, 2),
  pref: number('pref', 0, 4, 0),
  est: number('est', 0, 3, 0),
  cena: number('cena', 0, 2, 0),
  mat: number('mat', 0, 6, 0),
  cap: number('cap', 0, 11, 0),
  ord: number('ord', 0, 2, 0),
}
const toques = ['Qualquer toque', 'Macio', 'Intermediário', 'Firme', 'Extrafirme']
const tipos = ['Todas as estruturas', 'Molas', 'Espuma', 'Placa']
const cenas = ['Movimento', 'Espaço', 'Calor']
const materiais = [
  ['Todos', 'Confira os materiais de cada versão.'],
  [
    'Molas ensacadas',
    'As molas respondem de forma independente. Isso pode reduzir o movimento percebido por quem divide a cama.',
  ],
  [
    'Espuma AG',
    'Fragmentos de espuma unidos formam um bloco aglomerado. O toque também depende das camadas que ficam acima dele.',
  ],
  [
    'Gel',
    'O gel pode ajudar a dissipar o calor na camada de conforto. O tecido e a roupa de cama também influenciam a sensação térmica.',
  ],
  ['Viscoelástica', 'A espuma acompanha o contorno do corpo e leva mais tempo para recuperar a forma.'],
  ['EPS', 'O poliestireno expandido é rígido e leve. Faz parte da estrutura de apoio.'],
  ['D33', 'D33 equivale a 33 kg de espuma por metro cúbico. Esse número não indica o peso máximo da pessoa.'],
]
const possui = (m, k) =>
  k === 0 ||
  [
    [],
    [2, 4, 10, 11, 16, 17, 19, 22],
    [2, 4, 5, 11, 13, 19, 20, 21, 22],
    [22],
    [10],
    [16, 19],
    [5, 10, 18, 21],
  ][k].includes(m.num)
const preco = (p) =>
  p == null
    ? 'Consultar'
    : p.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
        minimumFractionDigits: 0,
      })
const foto = (m) => `<img src="../fotos/${m.img}.jpeg" alt="Colchão ${m.name}">`
const wa = (txt = 'Gostaria de ajuda para escolher meu colchão.') =>
  mj.whatsapp + '?text=' + encodeURIComponent('Olá, MJ Flex! ' + txt)
const botao = (txt, url = '#catalogo') => `<a class="btn" href="${url}">${txt} <span>↗</span></a>`
const titulo = (tag, h, p = '', cta = '', url) =>
  `<div class="copy"><small>${tag}</small><h1>${h}</h1>${p ? '<p>' + p + '</p>' : ''}${cta ? botao(cta, url) : ''}</div>`
const stateKeys = [
  '',
  ['cap'],
  ['ord', 'est'],
  ['base'],
  [],
  ['a', 'par'],
  ['mat'],
  ['loja'],
  ['teto'],
  ['cena'],
  ['pref', 'teto'],
]
function params(fields = {}) {
  const picked = { v: n, t: s.t }
  for (const key of stateKeys[n]) if (s[key] != null) picked[key] = s[key]
  return new URLSearchParams({ ...picked, ...fields })
}
const url = (m, opts = {}) => 'produto.html?' + params({ id: m.num, ...opts })
const home = () => numero(n) + '.html?' + params()
const size = (i = s.t) => mj.tamanhos[i] + ' · ' + mj.medidas[i] + ' cm'
const metric = (m, key) => m.rows.find((x) => x[0].startsWith(key))?.[1]
const altura = (m) =>
  m.num === 18
    ? m.rows[Math.max(0, s.t - 1)][1]
    : m.num === 12
      ? '34 cm (ref.)'
      : metric(m, 'Altura') || 'Confirmar'
const estrutura = (m) =>
  m.tipo === 'Molas'
    ? 'Molas ensacadas'
    : m.tipo === 'Placa'
      ? 'Placa rígida T3'
      : m.tipo || 'Confirmar na loja'
const mkSelect = (key, label, options, val = s[key]) =>
  `<label>${label}<select data-key="${key}">${options.map((op, i) => `<option value="${i}" ${i === val ? 'selected' : ''}>${op}</option>`).join('')}</select></label>`
const modeloSelect = (key, label, val, omit) =>
  `<label>${label}<select data-key="${key}">${produtos
    .filter((x) => x !== omit)
    .map((m) => `<option value="${m.num}" ${val === m.num ? 'selected' : ''}>${m.name}</option>`)
    .join('')}</select></label>`
const campo = (key, label, max, placeholder) =>
  `<label>${label}<input type="number" inputmode="numeric" min="0" max="${max}" value="${s[key] || ''}" placeholder="${placeholder}" data-key="${key}"></label>`
function tabs(key, items) {
  return `<div class="tabs">${items.map((x, i) => `<button data-key="${key}" value="${i}" aria-pressed="${s[key] === i}">${x}</button>`).join('')}</div>`
}
const tamanhos = () => tabs('t', mj.tamanhos)
const medidas = mj.tamanhos
  .map(
    (x, i) =>
      `<a class="size" data-size="${i}" href="#catalogo"><div class="bed b${i}"></div><strong>${x}</strong>${mj.medidas[i]} cm <b>→</b></a>`,
  )
  .join('')
const lojas = mj.lojas
  .map(
    (x, i) =>
      `<a class="store" href="${x.mapa}"><img src="../fotos/${x.foto}.png" alt="Fachada da loja ${i + 1}"><small>Loja 0${i + 1}</small><strong>${x.endereco}</strong><u>Abrir mapa ↗</u></a>`,
  )
  .join('')
function shell(content) {
  const base = atual ? home() : ''
  document.body.innerHTML = `<header><a href="${atual ? base : '../index.html'}"><img src="../fotos/3.png" alt="MJ Flex"></a><nav><a href="${base}#catalogo">Colchões</a><a href="${base}#guia">Guia do sono</a><a href="${base}#lojas">Lojas</a></nav><a href="${atual ? '#pedido' : wa()}">${atual ? 'Tamanho' : 'WhatsApp'} ↗</a></header><main>${content}</main><footer><a href="${wa()}">(11) 96370-0634</a><a href="${mj.instagram}">@mjflex.colchao</a><a href="../catalogos/MJ_Flex_Catalogo_Celular.pdf">PDF celular ↓</a><a href="../catalogos/MJ_Flex_Catalogo_A4.pdf">PDF A4 ↓</a></footer>${atual ? '' : `<div class="back"><a href="../index.html">← Galeria</a> ${numero(n)} / 11 <a href="${numero((n % 11) + 1)}.html">Próxima →</a></div>`}`
  const nav = document.querySelector('.back')
  if (nav) document.body.prepend(nav)
}
function card(m, extra = '', opts = {}) {
  const i = opts.t ?? s.t
  return `<a class="card" href="${url(m, opts)}">${extra ? '<small>' + extra + '</small>' : ''}${foto(m)}<strong>${m.name}</strong><span>${size(i)}</span><b>${preco(m.prices[i])} <em>↗</em></b></a>`
}
function faixa(m, label = '') {
  return `<a class="faixa" href="${url(m)}">${foto(m)}<div><small>${label || m.toque || m.brand || 'MJ Flex'}</small><strong>${m.name}</strong>${m.desc}</div><b>${preco(m.prices[s.t])} →</b></a>`
}
const porPreco = (a, b) => (a.prices[s.t] ?? Infinity) - (b.prices[s.t] ?? Infinity)
function comparar(a, b) {
  const rows = [
    ['Estrutura', estrutura],
    ['Toque', (m) => m.toque || 'Confirmar'],
    ['Altura', altura],
    ['Espuma', (m) => metric(m, 'Espuma') || { 6: 'D45', 18: 'D33' }[m.num] || 'Confirmar'],
    ['Uso', (m) => metric(m, 'Uso') || (m.num === 18 ? 'Dupla face' : 'Confirmar')],
  ]
  return `<div class="dupla">${[a, b].map((m, i) => `<div>${card(m, '', { par: i ? a.num : b.num })}${rows.map(([t, f]) => `<div><small>${t}</small>${f(m)}</div>`).join('')}</div>`).join('')}</div>`
}
const quiz = () =>
  mkSelect('t', '1. Tamanho', mj.tamanhos) +
  mkSelect('pref', '2. Sensação preferida', toques) +
  campo('teto', '3. Até quanto quer investir (R$)?', 50000, 'Sem limite')
const filtrar = () =>
  produtos.filter(
    (m) =>
      (!s.est || m.tipo === tipos[s.est]) &&
      (!s.pref || m.toque === toques[s.pref]) &&
      (!s.teto || (m.prices[s.t] && m.prices[s.t] <= s.teto)),
  )
const unidades = () =>
  mkSelect(
    'loja',
    'Loja de preferência',
    mj.lojas.map((x) => x.endereco),
  )
const roteiro = () =>
  `<p>${mj.lojas[s.loja].endereco} · <a href="${mj.lojas[s.loja].mapa}"><u>Abrir mapa ↗</u></a></p>`
function controles(update) {
  function mudar(el) {
    const key = el.dataset.key
    s[key] = Math.min(+el.max || 50000, Math.max(0, Math.floor(+el.value) || 0))
    document
      .querySelectorAll('button[data-key="' + key + '"]')
      .forEach((b) => b.setAttribute('aria-pressed', +b.value === s[key]))
    document.querySelectorAll('select[data-key="' + key + '"]').forEach((b) => (b.value = s[key]))
    history.replaceState(null, '', '?' + params(atual ? { id: atual.num } : {}) + location.hash)
    update(key)
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-key]')
    if (btn) mudar(btn)
  })
  document.addEventListener('input', (e) => {
    if (e.target.matches('input[data-key]')) mudar(e.target)
  })
  document.addEventListener('change', (e) => {
    if (e.target.matches('select[data-key]')) mudar(e.target)
  })
}
