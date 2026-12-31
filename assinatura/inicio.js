const vitrine = [...new Set([...config.maisVendidos, ...config.destaques])].slice(0, 4)
const extras = () =>
  shuffle(modelos.filter((m) => !vitrine.includes(m.num)))
    .slice(0, 4)
    .map((m) => card(m))
    .join('')
main.innerHTML = `
<section class="hero"><div class="wrap banner">
 <div class="intro"><small>MJ Flex Colchões</small><h1>O seu jeito<br>de <i>descansar.</i></h1><p>Do colchão à cabeceira, cada detalhe na medida do seu quarto.</p><a class="btn gold" href="colecoes.html">Folhear a coleção <span>→</span></a></div>
 <div class="show" role="region" aria-roledescription="carrossel" aria-label="Colchões da coleção">
   <a id="slide"></a>
   <div class="slidebar">
     <a id="nome"><span></span>${icone('M5 19 19 5M6 5h13v13')}</a>
     <button id="ant" aria-label="Colchão anterior">${icone('M15 5l-7 7 7 7')}</button>
     <button id="pausa">
       <svg aria-hidden="true" viewBox="0 0 40 40">
         <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" opacity=".2"/>
         <circle id="progresso" cx="20" cy="20" r="18" pathLength="100" fill="none" stroke="#976329" stroke-width="2" stroke-linecap="round" stroke-dasharray="100" transform="rotate(-90 20 20)"/>
         <path class="play" d="M16 13.5 26.5 20 16 26.5Z" fill="currentColor"/>
         <path class="pause" d="M17 15v10m6-10v10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
       </svg>
     </button>
     <button id="prox" aria-label="Próximo colchão">${icone('M9 5l7 7-7 7')}</button>
   </div>
 </div>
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
// A ordem é sorteada por visita. Voltar e avançar são inversos inclusive na última foto.
const lista = shuffle(modelos)
let pos = 0
const slide = $('#slide')
const nome = $('#nome')
const pausa = $('#pausa')
const movimento = matchMedia('(prefers-reduced-motion: reduce)')
let pausado = movimento.matches

// O próprio indicador marca o tempo, inclusive quando a pessoa pausa no meio de uma foto.
const relogio = $('#progresso').animate([{ strokeDashoffset: '100' }, { strokeDashoffset: '0' }], {
  duration: 4800,
  fill: 'both',
})
function sincronizar() {
  const lendo = [slide, nome].some(
    (link) =>
      link.matches(':focus-visible') || (matchMedia('(hover: hover)').matches && link.matches(':hover')),
  )
  if (pausado || document.hidden || lendo) relogio.pause()
  else relogio.play()
  const acao = pausado ? 'Iniciar carrossel' : 'Pausar carrossel'
  pausa.title = acao
  pausa.setAttribute('aria-label', acao)
  pausa.classList.toggle('parado', pausado)
  nome.setAttribute('aria-live', pausado ? 'polite' : 'off')
}
function mostrar(delta = 0) {
  pos = (pos + delta + lista.length) % lista.length
  const m = lista[pos]
  slide.innerHTML = foto(m)
  slide.href = nome.href = produto(m)
  $('#nome span').textContent = m.name
  relogio.currentTime = 0
  sincronizar()
}
relogio.onfinish = () => mostrar(1)
$('#ant').onclick = () => mostrar(-1)
$('#prox').onclick = () => mostrar(1)
pausa.onclick = () => {
  pausado = !pausado
  sincronizar()
}
for (const link of [slide, nome]) {
  for (const evento of ['mouseenter', 'mouseleave', 'focus', 'blur'])
    link.addEventListener(evento, sincronizar)
}
document.addEventListener('visibilitychange', sincronizar)
movimento.addEventListener('change', () => {
  if (movimento.matches) pausado = true
  sincronizar()
})
mostrar()
