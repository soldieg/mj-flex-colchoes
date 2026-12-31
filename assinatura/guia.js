const tabela = [
  ['Peso (kg)', 'Até 1,50', '1,51 a 1,60', '1,61 a 1,70', '1,71 a 1,80', '1,81 a 1,90', 'Acima de 1,91'],
  ['Até 50', 'D23', 'D23*/D20', 'D23*/D20', 'D20', '-', '-'],
  ['51 a 60', 'D26', 'D26*/D23', 'D26/D23', 'D23', '-', '-'],
  ['61 a 70', 'D28', 'D26/D28*', 'D26/D28*', 'D26/D28*', 'D26', '-'],
  ['71 a 80', '-', 'D33', 'D28/D33*', 'D28/D33*', 'D28', '-'],
  ['81 a 90', '-', '-', 'D33', 'D33*/D28', 'D33*/D28', 'D28'],
  ['91 a 100', '-', '-', 'D40', 'D40/D33*', 'D33', 'D33'],
  ['101 a 120', '-', '-', 'D45', 'D40', 'D40', 'D40/D33*'],
  ['121 a 150', '-', '-', '-', 'D45', 'D45/D40*', 'D40'],
]
main.innerHTML = `<div class="wrap page guia">
<div class="duo"><div><small>Guia do sono</small><h1>O que tem dentro do seu <i>colchão?</i></h1><p>Ao deitar, você sente primeiro o tecido e as camadas de conforto. Mais abaixo, o núcleo de espuma ou as molas sustentam o corpo. Duas camas da mesma altura podem ter toques bem diferentes.</p><div class="actions"><a href="#estruturas">Estruturas ↓</a><a href="#camadas">Camadas ↓</a><a href="#biotipo">Peso e altura ↓</a></div></div>
<figure>${layers}<figcaption>Exemplo de construção com molas, espuma e tampo acolchoado.</figcaption></figure></div>
<section id="estruturas"><h2>Espuma ou molas?</h2><div class="duo">
<article><h3>Espuma</h3><p>O núcleo pode ser uma peça de espuma ou uma composição de lâminas. D28 significa que um metro cúbico dessa espuma pesa 28 kg. É uma medida de densidade. A sensação de firmeza também depende da formulação, da espessura e das outras camadas.</p><p>O Mercure D33 tem toque firme. O Bordeaux usa D45 e é classificado como extrafirme. Teste ambos na sua posição de dormir.</p><a class="textlink" href="colecoes.html?busca=espuma">Explorar espumas ↗</a></article>
<article><h3>Molas</h3><p>As molas Bonnell são interligadas e distribuem a carga em conjunto. As ensacadas respondem de forma independente, o que ajuda a reduzir o movimento que chega ao outro lado da cama.</p><p>Compare o Le Griff e o Exclusif. Os dois usam molas ensacadas, mas as camadas de conforto dão ao primeiro um toque firme e ao segundo, macio.</p><a class="textlink" href="colecoes.html?busca=molas">Explorar molas ↗</a></article>
</div></section>
<section id="camadas"><h2>Camadas e acabamentos</h2>
${[
  [
    'Convencional, soft e hipersoft',
    'O poliuretano convencional pode ter várias densidades. Soft e hipersoft identificam espumas mais macias, usadas para dar acolhimento perto da superfície.',
  ],
  [
    'Viscoelástica e gel',
    'A viscoelástica se molda ao corpo e recupera a forma lentamente. O gel pode ajudar a dissipar o calor. O tecido, os lençóis e o ambiente também influenciam a sensação térmica.',
  ],
  [
    'Alta resiliência (HR)',
    'Depois de comprimida, a espuma HR volta rapidamente à forma. Vale experimentar se você prefere uma resposta elástica ao mudar de posição.',
  ],
  [
    'Aglomerada (AG), EPS e placa rígida',
    'A AG reúne fragmentos de espuma. O EPS é poliestireno expandido, leve e rígido. Em modelos mistos, uma placa pode reforçar o suporte. A expressão “ortopédico” é comercial e não representa indicação médica.',
  ],
  [
    'Pillow top e euro pillow',
    'Acrescentam acolchoamento sobre o colchão. Pillow Inn e Pillow Touch são nomes comerciais. Pergunte a espessura e o material dessa camada.',
  ],
  [
    'Tecidos e tratamentos',
    'A malha costuma ser flexível. O tecido plano tem trama mais estruturada. O tratamento antiácaro do revestimento não elimina todos os alérgenos.',
  ],
  [
    'Uma ou duas faces',
    'One side e one face indicam uma superfície de uso. Modelos de dupla face admitem alternar os lados. Verifique no manual como e quando girar ou virar a peça.',
  ],
]
  .map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`)
  .join('')}
<p><a href="https://proespuma.org.br/camadas-de-conforto/" class="textlink">Guia de camadas do Pró-Espuma ↗</a></p></section>
<section id="biotipo"><small>Espuma convencional</small><h2>Densidade por peso e altura</h2>
<p>Cruze sua altura em metros com o peso em quilos. Para casais, o INER orienta considerar a pessoa mais pesada. Use a tabela como ponto de partida e confirme o limite de peso na etiqueta de cada colchão.</p>
<div class="box"><form id="consultar" class="tools"><label>Sua altura<input name="altura" inputmode="decimal" placeholder="1,75 m" required></label><label>Peso (kg)<input name="peso" inputmode="decimal" placeholder="76" required></label><button class="btn">Consultar densidade</button></form><div id="resposta" role="status"></div></div>
<div class="scroll" tabindex="0"><table><caption>Altura em metros</caption>${tabela.map((linha, i) => `<tr>${linha.map((v, j) => (i && j ? `<td>${v}</td>` : `<th scope="${i ? 'row' : 'col'}">${v}</th>`)).join('')}</tr>`).join('')}</table></div>
<p class="note">* Densidade preferencial. O traço indica que não há sugestão na tabela. A última faixa publicada começa acima de 1,91 m. Para 1,91 m, confirme a orientação com o fabricante.</p>
<a class="textlink" href="https://proespuma.org.br/tabela-biotipo/">Fonte · INER / Pró-Espuma ↗</a>
</section>
<section><h2>Antes de decidir</h2><p>Meça a largura e o comprimento da base. Para saber a altura da cama, some a base com os pés à espessura do colchão. Na loja, deite-se como costuma dormir e experimente mais de uma firmeza.</p><a class="btn" href="colecoes.html">Encontrar meu colchão →</a></section></div>`
$('#consultar').onsubmit = (e) => {
  e.preventDefault()
  const d = new FormData(e.target)
  const h = cm(d.get('altura')),
    peso = Number(d.get('peso').trim().replace(',', '.'))
  const i = [50, 60, 70, 80, 90, 100, 120, 150].findIndex((v) => peso <= v) + 1
  const j = h > 191 ? 6 : [150, 160, 170, 180, 190].findIndex((v) => h <= v) + 1
  document.querySelector('td.hit')?.classList.remove('hit')
  const resposta = $('#resposta')
  if (!h || h < 100 || h > 260 || !Number.isFinite(peso) || peso <= 0) {
    resposta.textContent = 'Confira a altura e o peso informados.'
    return
  }
  if (!i || !j || tabela[i][j] === '-') {
    resposta.textContent = 'A tabela não indica uma densidade para essa combinação. Confira com o fabricante.'
    return
  }
  const cell = $('table').rows[i].cells[j]
  cell.classList.add('hit')
  $('.scroll').scrollLeft = cell.offsetLeft - $('.scroll').clientWidth / 2 + cell.offsetWidth / 2
  resposta.innerHTML =
    '<strong>' +
    tabela[i][j]
      .split('/')
      .map((v) => v.replace('*', ' (preferencial)'))
      .join(' ou ') +
    '</strong> · Referência para espuma convencional.'
}
