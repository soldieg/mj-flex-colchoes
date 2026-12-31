if (!atual) location.replace(home())
else {
  const m = atual
  document.title = m.name + ' | ' + propostas[n - 1][0] + ' · MJ Flex'
  if (n === 5) s.a = m.num
  if (s.par === m.num) s.par = m.outro
  const valor = () => m.prices[s.t]
  const name = `<div class="nome"><small>${m.brand || 'MJ Flex'} · ${numero(m.num)} / 24</small><h1>${m.name}</h1><p>${m.desc}</p></div>`
  const para = `<div class="para"><small>Para quem vale experimentar</small><p>${m.perfil}</p></div>`
  const explica = `<div class="explica"><h3>O que faz diferença</h3><p>${m.explica}</p></div>`
  const imagem = `<div class="photo">${foto(m)}</div>`
  const escolhas = `<div id="pedido"><small>Escolha o tamanho</small>${tamanhos()}<div id="preco" aria-live="polite"></div></div>`
  const ficha = `<div class="ficha"><h3>Ficha de referência</h3>${[['Estrutura', estrutura(m)], ['Conforto', m.toque || 'Confirmar na loja'], ...m.rows].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}${m.advice ? '<p>' + m.advice + '</p>' : ''}<p>Confirme a versão, o limite de peso, as medidas, a garantia e o estoque com a equipe.</p>${m.ref ? `<a href="${m.ref}" target="_blank" rel="noopener"><u>${m.source || 'Ver referência técnica'} ↗</u></a>` : ''}</div>`
  const material = () => {
    const items = materiais.filter((_, k) => k && possui(m, k))
    return (
      items.length
        ? items
        : [
            [
              'Composição a confirmar',
              'Solicite uma foto da etiqueta para identificar cada material e a ordem das camadas.',
            ],
          ]
    )
      .map(([a, b], i) => `<details ${i === 0 ? 'open' : ''}><summary>${a}</summary><p>${b}</p></details>`)
      .join('')
  }
  const bloco = (a, b) => `<div class="split"><div>${a}</div><div>${b}</div></div>`
  const dinamico = '<div id="contexto"></div>'
  const check = (items) =>
    items.map((x) => `<label class="check"><input type="checkbox">${x}</label>`).join('')
  const medida = () => {
    const h = altura(m)
    if (!s.base)
      return '<p>Informe a altura da base, incluindo os pés, para calcular a altura total da cama.</p>'
    if (h === 'Confirmar' || h.includes('família'))
      return '<p>A equipe precisa confirmar a espessura desta versão antes de calcular a altura final.</p>'
    const alturas = h.match(/\d+/g)
    return `<h3>${alturas.map((x) => Number(x) + s.base).join(' ou ')} cm</h3><p>Altura total estimada com a base de ${s.base} cm e colchão de ${h}. Confirme a versão antes de comprar.</p>`
  }
  const custo = () => {
    const p = valor()
    if (!p) return '<p>O preço está em aberto. Peça uma cotação à equipe.</p>'
    if (!s.teto) return '<p>Informe seu limite para ver a diferença.</p>'
    const dif = s.teto - p
    return `<h3>${dif === 0 ? 'No limite do orçamento' : preco(Math.abs(dif)) + (dif > 0 ? ' abaixo do limite' : ' acima do limite')}</h3><p>Considerando apenas o colchão. Consulte o frete e as condições com o atendente.</p>`
  }
  const versoes = [
    () =>
      `<div class="folio">${name}${imagem}<div>${para}${escolhas}</div></div>${bloco(explica, ficha)}${dinamico}`,
    () => bloco(imagem, name + escolhas + para) + bloco(ficha, explica + dinamico),
    () =>
      bloco(
        name + imagem,
        escolhas +
          '<div class="calc">' +
          campo('base', 'Altura da sua base com os pés (cm)', 150, 'Ex. 40') +
          dinamico +
          '</div>',
      ) + bloco(para + explica, ficha),
    () =>
      `<article class="materia"><small>Caderno do sono / Perguntas e respostas</small>${name}${imagem}<div><h3>Quando vale testar o ${m.name}?</h3><p>${m.perfil}</p><h3>O que observar ao deitar?</h3><p>${m.explica}</p></div></article>${bloco(escolhas + dinamico, ficha)}`,
    () =>
      `<div class="duelo">${name}${escolhas}${modeloSelect('par', 'Comparar com', s.par, m)}${dinamico}</div>${bloco(para + explica, ficha)}`,
    () =>
      bloco(
        name + imagem + escolhas,
        '<div class="material"><small>Materiais desta versão</small>' + material() + explica + '</div>',
      ) + bloco(para + dinamico, ficha),
    () =>
      bloco(
        name + imagem + escolhas,
        '<div class="visit">' +
          unidades() +
          dinamico +
          '<h3>Ao experimentar</h3>' +
          check([
            'Deitar na posição em que costumo dormir',
            'Conferir altura e apoio ao sentar',
            'Pedir a etiqueta e verificar a garantia',
          ]) +
          '</div>',
      ) + bloco(para + explica, ficha),
    () =>
      bloco(
        name + escolhas + imagem,
        '<div class="calc">' +
          campo('teto', 'Meu limite (R$)', 50000, 'Informe o valor') +
          dinamico +
          '</div>',
      ) + bloco(para + explica, ficha),
    () =>
      `<div class="night">${bloco('<div class="lua">' + foto(m) + '</div>', name + escolhas)}</div>${bloco(para + explica, '<div class="cenario"><small>Teste em dupla</small>' + tabs('cena', cenas) + dinamico + '</div>')}${ficha}`,
    () =>
      bloco(
        name + imagem + para,
        `<div class="chat"><small>Seu pedido à MJ Flex</small>${escolhas}<label>Quer acrescentar uma pergunta?<textarea maxlength="250" rows="2" placeholder="Ex. Qual o prazo para entrega?"></textarea></label><p>Prévia da mensagem</p><div id="previa"></div></div>`,
      ) + bloco(explica, ficha),
  ]
  const contexts = [
    () => '<h3>Experimente também</h3>' + faixa(porId(m.outro)),
    () => {
      const op = produtos.filter((x) => x !== m && m.tipo && x.tipo === m.tipo).sort(porPreco)
      return (
        '<h3>' +
        (op.length ? 'Mesma estrutura' : 'Outra opção') +
        '</h3>' +
        (op.length ? op.slice(0, 2) : [porId(m.outro)]).map((x) => faixa(x)).join('')
      )
    },
    medida,
    () => '<h3>Próxima leitura</h3>' + faixa(porId(m.outro)),
    () => {
      const b = porId(s.par),
        d = valor() - b.prices[s.t]
      return (
        comparar(m, b) +
        (valor() && b.prices[s.t]
          ? '<p>' +
            (d === 0
              ? 'Mesmo preço nesta medida.'
              : m.name + ' custa ' + preco(Math.abs(d)) + (d > 0 ? ' a mais.' : ' a menos.')) +
            '</p>'
          : '<p>Consulte os valores em aberto.</p>')
      )
    },
    () => '<h3>Compare a composição</h3>' + faixa(porId(m.outro)),
    () =>
      `<img src="../fotos/${mj.lojas[s.loja].foto}.png" alt="Loja ${s.loja + 1}">${roteiro()}<p>Confirme a exposição com a equipe antes de sair.</p>`,
    () => {
      const b = produtos
        .filter(
          (x) =>
            x !== m &&
            x.prices[s.t] &&
            (!valor() || x.prices[s.t] < valor()) &&
            (!s.teto || x.prices[s.t] <= s.teto),
        )
        .sort(porPreco)
        .pop()
      return custo() + (b ? faixa(b, valor() ? 'Alternativa mais barata' : 'Outra opção') : '')
    },
    () =>
      '<h3>' +
      ['Movimento na cama', 'Largura para cada um', 'Temperatura'][s.cena] +
      '</h3><p>' +
      [
        m.tipo === 'Molas'
          ? 'As molas ensacadas tendem a isolar o movimento. Testem juntos, alternando quem vira de lado.'
          : 'Deitem juntos. Enquanto uma pessoa troca de posição, a outra observa se o movimento incomoda.',
        (parseInt(mj.medidas[s.t]) / 2).toLocaleString('pt-BR') +
          ' cm para cada um ao dividir a largura igualmente. Se os braços ficarem sem apoio, compare com a próxima largura disponível.',
        m.num === 22
          ? 'A camada D50 leva gel. Compare o toque com o de um modelo sem gel na mesma loja.'
          : 'Pergunte sobre ventilação e tecido. Para testar uma opção com gel, veja o Doss.',
      ][s.cena] +
      '</p>' +
      faixa(porId(s.cena === 2 && m.num !== 22 ? 22 : m.outro)),
  ]
  const compra = `<div class="checkout"><div><b id="resumo"></b><span>Ao tocar no botão, você vai para o WhatsApp. Um atendente finaliza a compra com você.</span></div><a id="comprar" href="${wa()}">Comprar pelo WhatsApp ↗</a></div>`
  const volta = () => home() + '#catalogo'
  shell(
    `<div class="crumb"><a id="voltar" href="${volta()}">← ${propostas[n - 1][0]}</a><a href="../index.html">Ver as 10 propostas</a></div><section class="produto">${versoes[n - 1]()}</section>${compra}`,
  )
  function atualizar() {
    document.querySelector('#voltar').href = volta()
    document.querySelectorAll('header nav a').forEach((a) => (a.href = home() + a.hash))
    const p = valor()
    document.querySelector('#comprar').textContent = p
      ? 'Comprar pelo WhatsApp ↗'
      : 'Consultar e comprar pelo WhatsApp ↗'
    document.querySelector('#preco').innerHTML =
      `<b>${preco(p)}</b> · ${size()}<p>${p ? 'Preço de referência. Confirme o valor final com a loja.' : 'Peça o valor e confirme a disponibilidade pelo WhatsApp.'}</p>`
    if (n !== 10) document.querySelector('#contexto').innerHTML = contexts[n - 1]()
    const extra = []
    if (n === 3 && s.base) extra.push('Minha base tem ' + s.base + ' cm de altura.')
    if (n === 5) extra.push('Quero comparar com ' + porId(s.par).name + '.')
    if (n === 7)
      extra.push('Quero experimentar na loja da ' + mj.lojas[s.loja].endereco + '. Está em exposição?')
    if ((n === 8 || n === 10) && s.teto) extra.push('Meu orçamento é de até ' + preco(s.teto) + '.')
    if (n === 9) extra.push('Quero conversar sobre ' + cenas[s.cena].toLowerCase() + ' na cama.')
    if (n === 10 && s.pref) extra.push('Preferência de conforto: ' + toques[s.pref] + '.')
    if (n === 10)
      extra.push(
        document.querySelector('textarea').value.trim().toWellFormed?.() ||
          document.querySelector('textarea').value.trim(),
      )
    if (!m.tipo) extra.unshift('Podem enviar a composição e a firmeza?')
    const msg =
      `Quero comprar o modelo ${m.name}, tamanho ${size()}. ${p ? 'Vi o preço de referência de ' + preco(p) + '. ' : ''}Podem confirmar o valor final e a disponibilidade? ${extra.join(' ')}`.trim()
    document.querySelector('#comprar').href = wa(msg)
    document.querySelector('#resumo').textContent =
      m.name + ' · ' + mj.tamanhos[s.t] + ' · ' + (p ? preco(p) : 'Preço sob consulta')
    if (n === 10) document.querySelector('#previa').textContent = 'Olá, MJ Flex! ' + msg
  }
  atualizar()
  controles(atualizar)
  if (n === 10) document.querySelector('textarea').oninput = atualizar
}
