const config = {
  maisVendidos: [1, 2],
  destaques: [],
  whatsPorLoja: ['', '', ''],
}
const $ = (s) => document.querySelector(s)
const main = $('main'),
  pagina = document.body.dataset.pagina
const query = new URLSearchParams(location.search)
const modelos = mj.modelos.map((m) => {
  const [tipo, toque, perfil, explica, outro] = perfis[m.num]
  const marcas = m.brand ? m.brand.replace(' (ref.)', '').split(' / ') : ['A confirmar']
  return { ...m, tipo, toque, perfil, explica, outro, marcas }
})
const porId = (id) => modelos.find((x) => x.num === Number(id))
const indices = [0, 1, 2, 3]
const medidas = mj.medidas.map((x) => x.split(' × ').map(Number))
const tamanho = (i) => mj.tamanhos[i] + ' · ' + mj.medidas[i] + ' cm'
const foto = (m) => `<img src="../fotos/${m.img}.jpeg" alt="Colchão ${m.name}" width="1500" height="1198">`
const preco = (v) =>
  v == null
    ? 'Sob consulta'
    : v.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
const produto = (m, i = 0) => `colchao.html?id=${m.num}&t=${i}`
const wa = (texto, loja) =>
  (config.whatsPorLoja[loja] ? 'https://wa.me/' + config.whatsPorLoja[loja] : mj.whatsapp) +
  '?text=' +
  encodeURIComponent('Olá, MJ Flex! ' + texto)
const marca = (m) => m.brand || 'MJ Flex Colchões'
const opcoes = (lista) => lista.map((v, i) => `<option value="${i}">${v}</option>`).join('')
const selectLoja = () =>
  `<label>Loja de preferência<select id="unidade"><option value="">Atendimento geral</option>${opcoes(mj.lojas.map((x) => x.endereco))}</select></label>`
const vendidos = (m) => config.maisVendidos.includes(m.num)
const rotulo = (m) => (vendidos(m) ? 'Mais vendido' : m.toque || m.tipo || 'Coleção MJ Flex')
function shuffle(lista) {
  const copia = lista.slice()
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}
function cm(raw) {
  let s = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/\s/g, '')
    .replace(',', '.')
  if (!s) return null
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:cm|m)?$/.test(s)) return NaN
  const v = parseFloat(s)
  if (!Number.isFinite(v) || v <= 0) return NaN
  return Math.round(v * (s.endsWith('cm') ? 1 : s.endsWith('m') || v < 4 ? 100 : 1) * 100) / 100
}
const num = (x) => x.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
function alturas(m, t) {
  // Dubai Portobel informa a altura na descrição. Mercure D33 varia por tamanho.
  if (m.num === 12) return [34]
  const linha = m.num === 18 ? m.rows[Math.max(0, t - 1)] : m.rows.find((x) => x[0] === 'Altura')
  return linha ? linha[1].match(/\d+/g).map(Number) : []
}
const money = (s) => {
  if (!s.trim()) return null
  const val = s
    .replace(/R\$|\s/gi, '')
    .replace(/\.(?=\d{3}(?:\D|$))/g, '')
    .replace(',', '.')
  return /^\d+(\.\d{1,2})?$/.test(val) ? Number(val) : NaN
}
const listaMarcas = [...new Set(modelos.flatMap((m) => m.marcas))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
function card(m, tag = rotulo(m)) {
  return `<a class="card" href="${produto(m)}"><div class="frame">${foto(m)}</div><small>${tag}</small><h3>${m.name}</h3><p>Solteiro · ${preco(m.prices[0])}</p><b>Ver detalhes ↗</b></a>`
}
let cliques = {}
try {
  cliques = JSON.parse(localStorage.cliquesMJ || '{}')
} catch {}
const nav = [
  ['11', 'Início'],
  ['colecoes', 'Coleções'],
  ['guia', 'Guia do sono'],
  ['lojas', 'Lojas'],
]
$('header').innerHTML =
  `<div class="wrap top"><a href="11.html" class="logo"><img src="../fotos/3.png" alt="MJ Flex Colchões · Início"></a><nav>${nav.map(([href, label]) => `<a href="${href}.html" ${href === pagina || (pagina === 'colchao' && href === 'colecoes') ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav><button id="tema"></button></div>`
function tema() {
  const escuro = document.documentElement.dataset.tema === 'escuro'
  $('#tema').innerHTML = escuro ? '☀ <span>Modo claro</span>' : '☾ <span>Modo escuro</span>'
  $('#tema').setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro')
}
tema()
$('#tema').onclick = () => {
  const root = document.documentElement
  root.dataset.tema = root.dataset.tema === 'escuro' ? 'claro' : 'escuro'
  try {
    localStorage.temaMJ = root.dataset.tema
  } catch {}
  tema()
}
window.addEventListener('pageshow', () => {
  try {
    document.documentElement.dataset.tema = localStorage.temaMJ || 'claro'
    tema()
  } catch {}
})
$('footer').innerHTML =
  `<div class="wrap"><div><a class="logo" href="11.html"><img src="../fotos/3.png" alt="MJ Flex Colchões"></a><p>Da nossa família para o seu descanso.</p></div><div><small>Contato</small><a href="${wa('Quero ajuda para escolher meu colchão.')}"><img src="../fotos/whatsapp.png" alt=""> Chamar no WhatsApp</a><a href="${mj.instagram}"><img src="../fotos/instagram.png" alt=""> @mjflex.colchao</a></div><div><small>Catálogos em PDF</small><a href="../catalogos/MJ_Flex_Catalogo_Celular.pdf">Para celular ↓</a><a href="../catalogos/MJ_Flex_Catalogo_A4.pdf">Para impressão ↓</a></div></div><div class="wrap end"><span>MJ Flex Colchões · São Paulo</span><a href="../index.html">Galeria de propostas · 11 ↗</a></div>`
