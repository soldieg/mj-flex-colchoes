main.innerHTML = `<section class="wrap page">
<small>MJ Flex · São Paulo</small><h1>Visite nossas lojas</h1>
<p>Escolha o colchão e o tamanho para consultar o estoque antes da visita. A mensagem vai para a central com o endereço da loja escolhida.</p>
<div class="box tools"><label>Colchão<select id="modelo"><option value="">Quero ajuda para escolher</option>${modelos.map((m) => `<option value="${m.num}">${m.name}</option>`).join('')}</select></label>
<label>Tamanho<select id="tamanho"><option value="">A definir</option>${opcoes(indices.map((i) => tamanho(i)))}</select></label></div>
<div class="unidades">${mj.lojas.map((x, i) => `<article class="box"><img class="fachada" src="../fotos/${x.foto}.png" alt="Fachada da loja ${i + 1}"><small>Loja 0${i + 1}</small><h3>${x.endereco}</h3><a href="${x.mapa}" class="textlink">Abrir no mapa ↗</a><a class="btn green"><img src="../fotos/whatsapp.png" alt="">Consultar loja 0${i + 1} ↗</a></article>`).join('')}</div></section>`
const modelo = $('#modelo'),
  medida = $('#tamanho')
modelo.value = porId(query.get('id'))?.num || ''
if (query.has('t') && indices.includes(+query.get('t'))) medida.value = query.get('t')
function atualizar() {
  const m = porId(modelo.value)
  document.querySelectorAll('.unidades .btn').forEach((a, i) => {
    a.href = wa(
      `Gostaria de atendimento pela loja da ${mj.lojas[i].endereco}. ${m ? 'Quero saber se o modelo ' + m.name + ' está disponível para experimentar e comprar' : 'Preciso de ajuda para escolher um colchão'}${medida.value ? ' no tamanho ' + tamanho(+medida.value) : ''}. Podem me ajudar?`,
      i,
    )
  })
}
modelo.onchange = medida.onchange = atualizar
atualizar()
