const campo = (key, label, ex) =>
  `<label>${label}<input name="${key}" inputmode="decimal" placeholder="${ex}"></label>`
main.innerHTML = `<section class="wrap page"><small>MJ Flex · 24 modelos</small><div class="head"><h1>Coleções</h1><a class="textlink" href="guia.html">Como escolher? ↗</a></div>
<form id="filtros">
<div id="tabs" class="tabs">${['Todos', ...mj.tamanhos].map((x, i) => `<button type="button" value="${i === 0 ? '' : i - 1}">${x}</button>`).join('')}</div><input type="hidden" name="tam">
<details id="medidas" class="box"><summary>Filtros de medidas, preço e conforto</summary>
<div class="fields">
<label>Modelo<input type="search" name="busca" placeholder="Nome ou material"></label>
<label>Marca<select name="marca"><option value="">Todas</option>${listaMarcas.map((x) => `<option>${x}</option>`).join('')}</select></label>
<label>Conforto<select name="toque"><option value="">Todos</option>${['Macio', 'Intermediário', 'Firme', 'Extrafirme'].map((x) => `<option>${x}</option>`).join('')}</select></label>
${campo('min', 'Preço mínimo', 'R$ 1.000')}${campo('max', 'Preço máximo', 'R$ 1.500')}

${campo('pessoa', 'Sua altura', '1,88 m')}${campo('largura', 'Largura da base', '1,38 m')}${campo('comprimento', 'Comprimento', '1,88 m')}${campo('base', 'Base com pés', '40 cm')}${campo('total', 'Altura total máxima', '70 cm')}
</div>
<p class="note">Use metros ou centímetros, como 1,88 ou 188. Sua altura define o comprimento mínimo. A altura da cama soma a base com os pés e a espessura do colchão.</p>
<div class="tools"><button class="btn">Buscar colchões</button><button type="reset">Limpar filtros</button></div></details>
<div class="head listhead"><div role="status" id="contagem"></div>
<label>Ordenar por<select name="ord"><option value="padrao">Ordem da coleção</option><option value="min">Menor preço</option><option value="max">Maior preço</option><option value="vendas">Mais vendidos</option><option value="click">Mais clicados neste navegador</option><option value="nome">Nome de A a Z</option></select></label></div>
</form><div id="resultados"></div></section>`
const form = $('#filtros'),
  tam = form.elements.tam
for (const el of form.elements) if (el.name && query.has(el.name)) el.value = query.get(el.name)
if (!['0', '1', '2', '3'].includes(tam.value)) tam.value = ''
const painel = $('#medidas')
painel.open = location.hash === '#medidas' || matchMedia('(min-width:781px)').matches
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
const erro = (msg) => {
  $('#contagem').innerHTML = '<strong>' + msg + '</strong>'
  $('#resultados').innerHTML = ''
}
function busca() {
  const p = new URLSearchParams(new FormData(form))
  for (const [k, v] of [...p]) if (!v || (v === 'padrao' && k === 'ord')) p.delete(k)
  history.replaceState(null, '', location.pathname + (p.size ? '?' + p : '') + location.hash)
  const state = Object.fromEntries(p)
  const ativos = [...p.keys()].filter((x) => !['ord', 'tam'].includes(x)).length
  $('#medidas summary').textContent =
    'Filtros de medidas, preço e conforto' + (ativos ? ' (' + ativos + ')' : '')
  const [altura, w, l, b, total] = ['pessoa', 'largura', 'comprimento', 'base', 'total'].map((key) =>
    cm(state[key]),
  )
  const [min, max] = ['min', 'max'].map((key) => money(state[key] || ''))
  document
    .querySelectorAll('#tabs button')
    .forEach((el) => el.setAttribute('aria-pressed', el.value === tam.value))
  if ([altura, w, l, b, total, min, max].some(Number.isNaN))
    return erro('Revise os campos. Use medidas positivas e preços em reais.')
  if (min != null && max != null && min > max) return erro('O mínimo precisa ser menor ou igual ao máximo.')
  if (total && !b) return erro('Para calcular a altura total, informe também a altura da base com os pés.')
  if (total && total <= b) return erro('A altura total precisa ser maior que a altura da base.')
  const ts = indices.filter((t) => {
    const [x, y] = medidas[t]
    return (!tam.value || t === +tam.value) && (!w || x === w) && (!l || y === l) && (!altura || y >= altura)
  })
  if (!ts.length)
    return erro(
      'Nenhum tamanho padrão combina com essas medidas. Selecione “Todos”, revise as medidas ou <a href="#contato"><u>fale com a equipe</u></a>.',
    )
  let semAltura = 0,
    semPreco = 0
  const lista = []
  for (const m of modelos) {
    if ((state.marca && !m.marcas.includes(state.marca)) || (state.toque && state.toque !== m.toque)) continue
    if (
      !norm([m.name, m.brand, m.tipo, m.desc, ...m.rows.flat()].join(' ')).includes(
        norm((state.busca || '').trim()),
      )
    )
      continue
    const options = []
    for (const t of ts) {
      const v = m.prices[t]
      if (min != null || max != null) {
        if (v == null) {
          semPreco++
          continue
        }
        if ((min != null && v < min) || (max != null && v > max)) continue
      }
      const hs = alturas(m, t)
      if (total && !hs.length) {
        semAltura++
        continue
      }
      const h = hs.filter((x) => !total || x + b <= total)
      if (total && !h.length) continue
      options.push({ v, t, h })
    }
    if (!options.length) continue
    const ordered = options
      .slice()
      .sort((a, b) => (a.v == null ? 1 : b.v == null ? -1 : state.ord === 'max' ? b.v - a.v : a.v - b.v))
    lista.push({ m, options, first: ordered[0] })
  }
  const clicks = (m) => Number(cliques[m.num]) || 0
  const rank = (m) => (vendidos(m) ? config.maisVendidos.indexOf(m.num) : 99)
  lista.sort((a, b) => {
    if (state.ord === 'vendas') return rank(a.m) - rank(b.m)
    if (state.ord === 'click') return clicks(b.m) - clicks(a.m)
    if (state.ord === 'nome') return a.m.name.localeCompare(b.m.name, 'pt-BR')
    if (!['min', 'max'].includes(state.ord)) return 0
    const x = a.first.v,
      y = b.first.v
    return x == null && y == null ? 0 : x == null ? 1 : y == null ? -1 : state.ord === 'min' ? x - y : y - x
  })
  const faltas = [semPreco ? 'sem preço' : '', semAltura ? 'sem espessura confirmada' : ''].filter(Boolean)
  $('#contagem').innerHTML = `<strong>${lista.length} ${lista.length === 1 ? 'modelo' : 'modelos'}</strong>
 <p class="note">${ts.map((i) => mj.tamanhos[i] + (altura ? ' (' + num(medidas[i][1] - altura) + ' cm de folga)' : '')).join(' · ')}
 ${altura ? ' · Considere uma folga adicional para o travesseiro e os pés.' : ''}
 ${faltas.length ? '<br>O filtro exclui versões ' + faltas.join(' ou ') + '.' : ''}
 ${state.ord === 'click' ? '<br>Contagem local de visitas às fichas neste navegador.' : ''}
 ${state.ord === 'vendas' ? '<br>Os mais vendidos identificados pela loja aparecem primeiro.' : ''}</p>`
  const back = encodeURIComponent(p.toString())
  $('#resultados').innerHTML =
    lista
      .map(({ m, options, first }) => {
        const href = (t) => produto(m, t) + '&f=' + back
        const tag = state.ord === 'click' ? clicks(m) + (clicks(m) === 1 ? ' visita' : ' visitas') : rotulo(m)
        const hs = first.h
        return `<article class="linha">
 <a href="${href(first.t)}" class="frame">${foto(m)}</a>
 <div class="det"><small>${tag}</small><h3><a href="${href(first.t)}">${m.name}</a></h3><p>${[m.brand, m.tipo, m.toque !== tag ? m.toque : ''].filter(Boolean).join(' · ') || m.desc}</p>
 <p>${hs.length ? (b ? 'Cama com base' : 'Colchão') + ' · ' + hs.map((x) => num(x + (b || 0))).join(' ou ') + ' cm (' + mj.tamanhos[first.t] + ')' : b ? 'Altura total a confirmar' : ''}</p></div>
 <div class="prices">${options.map(({ v, t }) => `<a href="${href(t)}" class="${t === first.t ? 'selected' : ''}"><span>${mj.tamanhos[t]} · ${mj.medidas[t]} cm</span><b>${preco(v)}</b></a>`).join('')}</div>
 <a class="textlink" href="${href(first.t)}">Ver detalhes ↗</a></article>`
      })
      .join('') || '<p>Nenhum modelo encontrado. Amplie a faixa de preço ou remova um filtro.</p>'
}
form.oninput = busca
form.onsubmit = (e) => {
  e.preventDefault()
  busca()
  $('#contagem').scrollIntoView({ block: 'start' })
}
form.onreset = () =>
  setTimeout(() => {
    tam.value = ''
    busca()
  })
document.querySelectorAll('#tabs button').forEach(
  (el) =>
    (el.onclick = () => {
      tam.value = el.value
      busca()
    }),
)
window.addEventListener('pageshow', () => {
  try {
    cliques = JSON.parse(localStorage.cliquesMJ || '{}')
  } catch {}
  busca()
})
busca()
