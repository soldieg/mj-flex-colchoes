const n=+document.body.dataset.site, produtos=mj.modelos, porId=id=>produtos.find(m=>m.num===id)
const preco=p=>p?p.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0,minimumFractionDigits:0}):'Consultar'
const foto=m=>`<img src="../fotos/${m.img}.jpeg" alt="Colchão ${m.name}">`
const wa=(txt='Gostaria de ajuda para escolher meu colchão.')=>mj.whatsapp+'?text='+encodeURIComponent('Olá, MJ Flex! '+txt)
const botao=(txt,url='#catalogo')=>`<a class="btn" href="${url}">${txt} <span>↗</span></a>`
const titulo=(tag,h,p='',cta='Ver colchões',url)=>`<div class="copy"><small>${tag}</small><h1>${h}</h1>${p?'<p>'+p+'</p>':''}${cta?botao(cta,url):''}</div>`
const medidas=mj.tamanhos.map((x,i)=>`<a class="size" data-size="${i}" href="#catalogo"><div class="bed b${i}"></div><strong>${x}</strong>${mj.medidas[i]} cm <b>→</b></a>`).join('')
const lojas=mj.lojas.map((x,i)=>`<a class="store" href="${x.mapa}"><img src="../fotos/${x.foto}.png" alt="Fachada da loja ${i+1}"><small>Loja 0${i+1}</small><strong>${x.endereco}</strong><u>Abrir mapa ↗</u></a>`).join('')
function card(m,i=0,extra=''){
return `<a class="card" href="#produto-${m.num}">${extra?'<small>'+extra+'</small>':''}${foto(m)}<strong>${m.name}</strong><span>${mj.tamanhos[i]} · ${mj.medidas[i]} cm</span><b>${preco(m.prices[i])} <em>↗</em></b></a>`}
const tabela=`<div class="table"><table><thead><tr><th>Modelo</th>${mj.tamanhos.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${produtos.map(m=>`<tr><th><a href="#produto-${m.num}">${m.name} ↗</a></th>${m.prices.map((p,i)=>`<td><a href="${wa('Quero confirmar o preço de '+m.name+' '+mj.tamanhos[i]+'.')}">${preco(p)}</a></td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const layers=`<svg viewBox="0 0 520 390" role="img" aria-label="Ilustração esquemática de um colchão de molas"><defs><pattern id="costura" width="48" height="28" patternUnits="userSpaceOnUse"><path d="M0 14L24 0 48 14 24 28Z" stroke="#998761" fill="none"/></pattern></defs>${[240,147,48].map((y,i)=>`<g transform="translate(45 ${y})"><path d="M0 53L173 0 430 59V84L257 142 0 78Z" fill="${['#8b9cae','#be8441','#baafa2'][i]}"/><path d="M0 53L173 0 430 59 257 117Z" fill="${['#b8cfdf','#edc180','#fff9ed'][i]}"/>${i==2?'<path d="M0 53L173 0 430 59 257 117Z" fill="url(#costura)"/>':''}</g>`).join('')}${Array.from({length:14},(_,i)=>`<g transform="translate(${60+i*18} ${251+i*4.45})">${[0,7,14,21,28,35].map(y=>`<ellipse cy="${y}" rx="8" ry="4" stroke="#142e42" fill="none"/>`).join('')}</g>`).join('')}</svg>`
const telas=[
()=>titulo('MJ Flex Colchões','O seu jeito<br>de <i>descansar.</i>','Compare 24 colchões e encontre o apoio que combina com você.','Explorar a coleção'),
()=>`<div>${titulo('Mais vendido • Sankonfort','Le Griff','Molas ensacadas, 33 cm de altura e conforto firme.','')}<strong>R$ 1.690 <span>/ Solteiro</span></strong>${botao('Ver tamanhos','#produto-2')}</div>${foto(porId(2))}`,
()=>titulo('Guia de medidas','Qual é o tamanho <i>da sua cama?</i>','Meça a largura e o comprimento da base e escolha abaixo.','')+'<div class="sizes">'+medidas+'</div>',
()=>`<div class="revista"></div>${titulo('Caderno do sono &nbsp; / &nbsp; Nº 01','Espuma<br>ou <i>molas?</i>','A diferença aparece quando você se deita, vira de lado ou divide a cama. Veja o que muda por dentro.','Ler o guia','#guia')}`,
()=>titulo('Coleção Sankonfort','Qual toque você prefere?','','')+'<div class="trio">'+[17,22,2].map((id,i)=>card(porId(id),1,['Macio','Intermediário','Firme'][i])).join('')+'</div>',
()=>titulo('Anatomia do colchão','Camada por <i>camada.</i>','O tecido dá o primeiro toque. A espuma acolhe o corpo. As molas sustentam o peso e respondem ao movimento.','Conhecer os materiais','#guia')+'<figure>'+layers+'<figcaption>Ilustração de um colchão de molas</figcaption></figure>',
()=>titulo('São Paulo • 3 endereços','Experimente <i>na loja.</i>','Escolha uma unidade e toque na foto para abrir o mapa.','')+'<div class="trio">'+lojas+'</div>',
()=>titulo('Preços de referência','Compare os 24 modelos','Toque no nome para ver detalhes ou no preço para consultar a loja.','')+tabela,
()=>titulo('Molas ensacadas • Sankonfort','Doss','Espuma com gel e conforto intermediário. Cada mola responde de forma independente.','Conhecer o Doss','#produto-22')+'<div class="lua">'+foto(porId(22))+'</div>',
()=>`<div>${titulo('Atendimento MJ Flex','Vamos escolher <i>juntos?</i>','Conte para a equipe como você dorme e quanto quer investir.','Falar pelo WhatsApp',wa())}</div><aside><small>Para começar a conversa</small>${['Qual é a medida da sua cama?','Prefere macio ou firme?','Qual é a sua faixa de preço?'].map((x,i)=>`<a href="${wa(['Quero ajuda para medir minha cama.','Quero comparar níveis de firmeza.','Quero modelos dentro do meu orçamento.'][i])}"><i>0${i+1}</i>${x} ↗</a>`).join('')}</aside>`
]
const guia=`<section id="guia"><small>Guia do sono</small><h2>Como escolher seu colchão</h2><div class="trio"><article><h3>Espuma</h3>D28 indica 28 kg de espuma por metro cúbico. A firmeza também depende das camadas. Confira o limite de peso na etiqueta.</article><article><h3>Molas</h3>As ensacadas trabalham de forma independente e ajudam a reduzir o movimento entre os lados. As Bonnell são interligadas.</article><article><h3>Conforto e uso</h3>Deite-se na posição em que dorme. Veja se o colchão tem uma ou duas faces de uso e confira a altura total com a base.</article></div>${n===3?'':'<div class="sizes">'+medidas+'</div>'}<a href="https://proespuma.org.br/tabela-biotipo/"><u>Consultar a tabela de densidades do INER ↗</u></a></section>`
const catalogo=`<section id="catalogo"><small>24 modelos</small><h2>Catálogo de colchões</h2><div class="tabs">${mj.tamanhos.map((x,i)=>`<button data-size="${i}">${x}</button>`).join('')}</div><p>Preços e medidas de referência. Confirme a versão, a garantia e o estoque com a loja.</p><div id="lista"></div></section>`
document.body.innerHTML=`<header><a href="../index.html" title="Voltar às propostas"><img src="../fotos/3.png" alt="MJ Flex"></a><nav><a href="#catalogo">Colchões</a><a href="#guia">Guia do sono</a><a href="#lojas">Lojas</a></nav><a href="${wa()}">WhatsApp ↗</a></header><main><div class="hero v${n}" ${n===7?'id="lojas"':''}>${telas[n-1]()}</div>${[4,6].includes(n)?guia+catalogo:catalogo+guia}${n===7?'':'<section id="lojas"><small>São Paulo</small><h2>Visite nossas lojas</h2><div class="trio">'+lojas+'</div></section>'}</main><footer><a href="${wa()}">(11) 96370-0634</a><a href="${mj.instagram}">@mjflex.colchao</a><a href="../catalogos/MJ_Flex_Catalogo_Celular.pdf">PDF celular ↓</a><a href="../catalogos/MJ_Flex_Catalogo_A4.pdf">PDF A4 ↓</a></footer><div class="back"><a href="../index.html">← Galeria</a>  ${numero(n)} / 10 <a href="${numero(n%10+1)}.html">Próxima →</a></div><dialog></dialog>`
function render(i){
document.querySelector('#lista').innerHTML=produtos.map(m=>card(m,i)).join('')
document.querySelectorAll('button[data-size]').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
render(0)
document.querySelectorAll('[data-size]').forEach(e=>e.onclick=()=>render(+e.dataset.size))
const dlg=document.querySelector('dialog')
function abrir(){
const m=porId(+location.hash.split('produto-')[1])
if(!m){dlg.close();return}
dlg.innerHTML=`<form method="dialog"><button aria-label="Fechar">×</button></form><small>${m.brand||'MJ Flex'}</small><h2>${m.name}</h2>${foto(m)}<p>${m.desc}</p>${m.rows.map(([a,b])=>'<div>'+a+'<b>'+b+'</b></div>').join('')||m.advice}<p>Consulte a versão, o preço e o estoque pelo WhatsApp.</p>${m.prices.map((p,j)=>`<a href="${wa('Quero saber mais sobre '+m.name+' '+mj.tamanhos[j]+'.')}">${mj.tamanhos[j]} · ${mj.medidas[j]} cm <b>${preco(p)} ↗</b></a>`).join('')}`
dlg.showModal();dlg.scrollTop=0
}
dlg.onclose=()=>{if(location.hash.startsWith('#produto-'))history.replaceState(null,'',location.pathname)}
window.onhashchange=abrir;abrir()
