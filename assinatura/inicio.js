const vitrine = [...new Set([...config.maisVendidos, ...config.destaques])].slice(0, 4)
const extras = () =>
  shuffle(modelos.filter((m) => !vitrine.includes(m.num)))
    .slice(0, 4)
    .map((m) => card(m))
    .join('')
main.innerHTML = `
<section class="hero"><div class="wrap banner">
 <div class="intro"><small>MJ Flex Colchões</small><h1>O seu jeito<br>de <i>descansar.</i></h1><p>Do colchão à cabeceira, cada detalhe na medida do seu quarto.</p><a class="btn gold" href="colecoes.html">Folhear a coleção <span>→</span></a></div>
 <div class="show"><div class="arch"><a id="slide"></a></div>
 <div class="slidebar"><button id="ant" aria-label="Colchão anterior">←</button><a id="nome"></a><button id="prox" aria-label="Próximo colchão">→</button><button id="pausa"></button></div></div>
</div></section>
<section class="wrap block"><div class="head"><h2>${vitrine.every((id) => config.maisVendidos.includes(id)) ? 'Mais vendidos' : 'Mais vendidos e destaques'}</h2><a class="textlink" href="colecoes.html">Ver coleção completa ↗</a></div>
<div class="cards best">${vitrine.map((id) => card(porId(id), config.maisVendidos.includes(id) ? 'Mais vendido' : 'Destaque')).join('')}</div></section>
<section class="sand"><div class="wrap block"><small>Encontre o seu colchão</small><h2>Como podemos ajudar?</h2>
<form action="colecoes.html" class="finder">
<label>Sua altura<input name="pessoa" inputmode="decimal" placeholder="Ex. 1,88 m"></label>
<label>Tamanho<select name="tam"><option value="">Todos</option>${opcoes(mj.tamanhos)}</select></label>
<label>Marca<select name="marca"><option value="">Todas</option>${listaMarcas.map((x) => `<option>${x}</option>`).join('')}</select></label>
<label>Investimento mínimo<input name="min" inputmode="decimal" placeholder="R$ 1.000"></label>
<label>Até quanto?<input name="max" inputmode="decimal" placeholder="R$ 1.500"></label>
<button class="btn">Buscar →</button>
</form>
<div class="actions"><a href="guia.html#biotipo">Qual densidade escolher? ↗</a><a href="colecoes.html#medidas">Medir a minha cama ↗</a><a href="lojas.html">Quero experimentar na loja ↗</a></div></div></section>
<section class="wrap family block"><div class="room"></div><div><small>Uma empresa familiar</small><h2>Da nossa família para o seu <i>descanso.</i></h2><p>Há muitos anos, nossa família ajuda outras famílias a escolher onde descansar. Nas três lojas da MJ Flex em São Paulo, você pode experimentar os colchões e conversar com a gente sobre o seu quarto.</p><p>Também fazemos camas box, bases com baú e cabeceiras sob medida. Conte como é o seu espaço e peça um orçamento.</p><a href="${wa('Quero um orçamento de cama box, baú ou cabeceira sob medida.')}" class="textlink">Pedir orçamento sob medida ↗</a></div></section>
<section class="wrap block extras"><div class="head"><h2>Outros modelos para conhecer</h2><button id="trocar">Mostrar outros ↻</button></div><div id="extras" class="cards">${extras()}</div></section>`
$('#trocar').onclick = () => ($('#extras').innerHTML = extras())
let lista = shuffle(modelos),
  pos = 0,
  paused = matchMedia('(prefers-reduced-motion: reduce)').matches
function mostrar(delta = 0) {
  pos += delta
  if (pos === lista.length) {
    const last = lista.at(-1)
    lista = shuffle(modelos)
    if (lista[0] === last) [lista[0], lista[1]] = [lista[1], lista[0]]
    pos = 0
  }
  if (pos < 0) pos = lista.length - 1
  const m = lista[pos]
  $('#slide').innerHTML = foto(m)
  $('#slide').href = $('#nome').href = produto(m)
  $('#nome').textContent = m.name + ' ↗'
  $('#pausa').textContent = paused ? '▶' : 'Ⅱ'
  $('#pausa').setAttribute('aria-label', paused ? 'Iniciar carrossel' : 'Pausar carrossel')
}
mostrar()
$('#ant').onclick = () => mostrar(-1)
$('#prox').onclick = () => mostrar(1)
$('#pausa').onclick = () => {
  paused = !paused
  mostrar()
}
setInterval(() => {
  if (
    !paused &&
    !document.hidden &&
    !$('.show').matches(':hover') &&
    !$('#slide').matches(':focus') &&
    !$('#nome').matches(':focus')
  )
    mostrar(1)
}, 4800)
