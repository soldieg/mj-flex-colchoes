const m = porId(query.get('id')) || porId(2)
let t = indices.includes(+query.get('t')) ? +query.get('t') : 0
const filtros = new URLSearchParams(query.get('f') || '')
const alturaBase = cm(filtros.get('base')),
  limite = cm(filtros.get('total'))
cliques[m.num] = (Number(cliques[m.num]) || 0) + 1
try {
  localStorage.cliquesMJ = JSON.stringify(cliques)
} catch {}
document.title = m.name + ' | MJ Flex Colchões'
main.innerHTML = `<section class="wrap page">
<a class="textlink" href="colecoes.html?${filtros}">← Voltar às coleções</a>
<div class="duo detail"><div class="frame">${foto(m)}</div><div>
<small>${marca(m)}</small><h1>${m.name}</h1><p>${m.desc}</p>
<div class="tabs">${mj.tamanhos.map((x, i) => `<button value="${i}">${x}</button>`).join('')}</div>
<div id="valor" aria-live="polite"></div>
${selectLoja()}
<p class="note">Vamos abrir o WhatsApp para você finalizar a compra com um atendente. Confirme a versão, o valor, o estoque e a garantia.</p>
<a id="comprar" class="btn green"><img src="../fotos/whatsapp.png" alt="">Comprar pelo WhatsApp ↗</a>
<a class="textlink stock" id="estoque">Consultar nas lojas ↗</a></div></div>
<div class="duo about"><div><h2>Para quem vale experimentar?</h2><p>${m.perfil}</p><h3>O que faz diferença</h3><p>${m.explica}</p><a href="guia.html" class="textlink">Entenda os materiais ↗</a></div>
<div class="box specs"><h3>Ficha de referência</h3>${[['Estrutura', m.tipo === 'Molas' ? 'Molas ensacadas' : m.tipo || 'Consultar'], ['Conforto', m.toque || 'Consultar'], ...m.rows].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}<p class="note">${m.advice || 'Confira o limite de peso na etiqueta da versão disponível.'}</p>${m.ref ? `<a class="textlink" href="${m.ref}">${m.source || 'Referência técnica'} ↗</a>` : ''}</div></div>
<div class="block"><h2>Compare com outro modelo</h2><div id="comparar"></div></div>
</section>`
const opt = $('#unidade')
const outro = porId(m.outro)
function atualizar() {
  const un = opt.value,
    loja = mj.lojas[un]
  const v = m.prices[t],
    hs = alturas(m, t)
  const boas = hs.filter((h) => !limite || !alturaBase || h + alturaBase <= limite)
  document
    .querySelectorAll('.tabs button')
    .forEach((btn) => btn.setAttribute('aria-pressed', Number(btn.value) === t))
  const info = alturaBase
    ? boas.length
      ? 'Altura total com a base de ' +
        num(alturaBase) +
        ' cm → ' +
        boas.map((h) => num(h + alturaBase)).join(' ou ') +
        ' cm.'
      : hs.length
        ? 'As alturas superam o limite informado.'
        : 'Confirme a altura com a loja.'
    : ''
  $('#valor').innerHTML = `<strong>${preco(v)}</strong> · ${tamanho(t)}<p class="note">${info}</p>`
  const msg = `Quero comprar o colchão ${m.name}, ${tamanho(t)}. ${v ? 'Vi o preço de referência de ' + preco(v) + '. ' : ''}${loja ? 'Gostaria de atendimento pela loja da ' + loja.endereco + '. ' : ''}${info && boas.length ? info + ' ' : ''}Podem confirmar o valor final e a disponibilidade?`
  $('#comprar').href = wa(msg, un)
  $('#estoque').href = `lojas.html?id=${m.num}&t=${t}`
  $('#comparar').innerHTML =
    `<a href="${produto(outro, t)}" class="linha"><div class="frame">${foto(outro)}</div><div><h3>${outro.name}</h3><p>${outro.desc}</p></div><b>${mj.tamanhos[t]} · ${preco(outro.prices[t])}</b><span class="textlink">Ver detalhes ↗</span></a>`
  query.set('id', m.num)
  query.set('t', t)
  history.replaceState(null, '', '?' + query)
}
document.querySelectorAll('.tabs button').forEach(
  (btn) =>
    (btn.onclick = () => {
      t = +btn.value
      atualizar()
    }),
)
opt.onchange = atualizar
atualizar()
