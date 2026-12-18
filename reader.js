const $=selector=>document.querySelector(selector)
const icons={
 mark:'M6 3H18V21L12 17L6 21Z',
 settings:'M10 2H14L15 5L18 6L21 6L23 10L20 12L21 16L18 20L15 19L14 22H10L9 19L6 20L3 17L4 14L1 12L3 7L6 7L9 5Z M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 list:'M3 6H4M8 6H21M3 12H4M8 12H21M3 18H4M8 18H21',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21'
}
function icon(key,filled=false){
 return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="${filled?'currentColor':'none'}"><path d="${icons[key]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))

const guide=[
 ['Antes de começar',
 'Imagine acompanhar uma história por dez anos. No começo, há gente discutindo cada reviravolta. Depois, os comentários vão sumindo. Quando chega o último capítulo, só você ainda está lá.',
 'Para Kim Dokja, essa história era companhia no caminho de volta para casa. Até o dia em que o mundo do lado de fora da tela começa a seguir o enredo que ele conhece de cor.',
 'O que você faria com esse conhecimento? Guardaria o segredo para sobreviver ou tentaria mudar o destino de alguém?'],
 ['Quem é Kim Dokja?',
 'Dokja é um funcionário de escritório em Seul. Como tanta gente, ele aproveita o trajeto de metrô para ler no celular. Sua especialidade é lembrar detalhes que quase todo mundo esqueceria.',
 'O nome já dá uma pista sobre ele. Em coreano, “dokja” também pode significar “leitor”. Vale prestar atenção em quem conta a história e em quem acredita ter o poder de mudar o final.'],
 ['Glossário do Fluxo Estelar',
 'Cenário — Um desafio que impõe regras, condições de vitória e consequências para quem falha.',
 'Dokkaebi — Criatura que conduz os cenários e transmite os acontecimentos para uma plateia distante.',
 'Constelação — Uma entidade que acompanha os cenários e pode oferecer apoio aos participantes.',
 'Encarnação — Quem enfrenta os cenários e pode receber o patrocínio de uma constelação.']
]
const dialog=$('dialog'), panel=$('#panel')
function show(title,html){
 $('#heading').textContent=title
 panel.innerHTML=html
 if(!dialog.open) dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelector('button').focus()
}
document.querySelectorAll('[data-about]').forEach(el=>el.onclick=()=>show('Sobre e créditos',`
 <p>ORV Brasil é um projeto independente de fãs de <em>Omniscient Reader’s Viewpoint</em>, de singNsong. Não há vínculo oficial com os autores ou a editora.</p>
 <p>O guia contém textos originais de apresentação. Nenhum capítulo da obra foi publicado aqui.</p>
 <p>O leitor foi desenvolvido do zero, com inspiração no projeto <a href="https://github.com/Bittu5134/ORV-Reader">ORV Reader, de Bittu5134 ↗</a></p>
 <p>Os marcadores e as preferências ficam neste navegador.</p>`))

function loadState(){
 try{return JSON.parse(localStorage.getItem('orv-br'))||{}}catch{return {}}
}
const state={marks:[],size:20,font:'serif',...loadState()}
function save(){
 try{localStorage.setItem('orv-br',JSON.stringify(state))}catch{}
}
function resume(){
 if(state.last!=null) $('#read span').textContent='Continuar lendo'
}
resume()
$('#read').onclick=()=>openPage(state.last??0)
function openPage(id){
 const [title,...paragraphs]=guide[id]
 state.last=id
 save()
 resume()
 show(title,`<div class="label">Guia de leitura · 0${id+1}</div>
 <article>${paragraphs.map(text=>`<p>${text}</p>`).join('')}</article>
 <div class="bar"><button id="toggle"></button><button id="next">${id+1<guide.length?'Próximo →':'Concluir ✓'}</button></div>`)
 setType()
 const toggle=$('#toggle')
 function refresh(){
  toggle.textContent=state.marks.includes(id)?'Remover marcador':'Marcar página'
 }
 refresh()
 toggle.onclick=()=>{bookmark(id);refresh()}
 $('#next').onclick=()=>{
  if(id+1<guide.length)return openPage(id+1)
  delete state.last
  save()
  $('#read span').textContent='Começar a ler'
  dialog.close()
 }
}
function bookmark(id){
 state.marks=state.marks.includes(id)?state.marks.filter(i=>i!==id):[...state.marks,id]
 save()
 render()
}
const normalize=text=>text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
function render(saved=false){
 const target=saved?panel:$('#list')
 target.replaceChildren()
 guide.forEach(([title],id)=>{
  const marked=state.marks.includes(id)
  if(saved?!marked:!normalize('0'+(id+1)+' '+title).includes(normalize($('input').value.trim())))return
  const row=document.createElement('div')
  row.className='row'
  row.innerHTML=`<button><span>0${id+1}</span>${title}</button><button aria-label="${marked?'Desmarcar':'Marcar'} ${title}">${icon('mark',marked)}</button>`
  row.firstChild.onclick=()=>openPage(id)
  row.lastChild.onclick=()=>{bookmark(id);if(saved)render(true)}
  target.append(row)
 })
 if(!target.children.length)target.innerHTML=saved?'<p>Use o ícone de marcador ao lado de um título para salvá-lo aqui.</p>':'<p>Nenhum resultado encontrado.</p>'
}
$('input').oninput=()=>render()
$('#saved').onclick=()=>{show('Marcadores','');render(true)}
render()
function setType(){
 $('article').style.fontFamily=state.font
 $('article').style.fontSize=state.size+'px'
}
$('#prefs').onclick=()=>{
 show('Preferências de leitura',`
 <label>Fonte<select><option value="serif">Com serifa</option><option value="sans-serif">Sem serifa</option></select></label>
 <label>Tamanho<input type="range" min="16" max="32" value="${state.size}"><output></output></label>
 <article><p>Uma história pode mudar o mundo de quem a lê.</p></article>`)
 $('select').value=state.font
 function update(){
  state.font=$('select').value
  state.size=$('[type=range]').value
  $('output').textContent=state.size+' px'
  setType()
  save()
 }
 $('select').onchange=$('[type=range]').oninput=update
 update()
}
