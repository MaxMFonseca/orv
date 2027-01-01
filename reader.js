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
// Older browsers lack native dialog backdrop dismissal.
if(!('closedBy' in dialog)){
 let startedOutside=false
 function outside(event){
  const {left,right,top,bottom}=dialog.getBoundingClientRect()
  return event.target===dialog && (event.clientX<left || event.clientX>=right ||
   event.clientY<top || event.clientY>=bottom)
 }
 dialog.addEventListener('pointerdown',event=>{
  startedOutside=event.button===0 && outside(event)
 })
 dialog.addEventListener('click',event=>{
  if(startedOutside && event.detail && outside(event))dialog.close()
  startedOutside=false
 })
}

function show(title,html,controls=''){
 dialog.classList.toggle("reading",Boolean(controls))
 $('#reading-controls').innerHTML=controls
 $('#heading').textContent=title
 clearCards()
 panel.innerHTML=html
 if(!dialog.open) dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelector('button').focus()
}
document.querySelectorAll('[data-about]').forEach(el=>el.onclick=()=>show('Sobre e créditos',`
 <p>ORV Brasil é um projeto independente de fãs de <em>Omniscient Reader’s Viewpoint</em>, de singNsong. Não há vínculo oficial com os autores ou a editora.</p>
 <p>Este projeto é uma retradução não oficial para o português brasileiro a partir do inglês. Usamos GPT para traduzir e revisar os capítulos. O texto pode conter erros. A versão em inglês está disponível no <a href="https://github.com/Bittu5134/ORV-Reader/tree/main/chapters">ORV Reader, de Bittu5134 ↗</a></p>
 <p>Agradecemos aos tradutores da versão em inglês. O site e o guia de leitura foram criados de forma independente.</p>
 <p>Os marcadores e as preferências ficam neste navegador.</p>`))

function loadState(){
 try{return JSON.parse(localStorage.getItem('orv-br'))||{}}catch{return {}}
}
const state={theme:'blue',marks:[],size:20,font:'sans-serif',...loadState()}
const themes={light:'Claro',cream:'Creme',blue:'Azul',black:'Preto'}
if(!Object.hasOwn(themes,state.theme))state.theme='blue'
document.documentElement.dataset.theme=state.theme
function save(){
 try{localStorage.setItem('orv-br',JSON.stringify(state))}catch{}
}
function applyBackdrop(){
 dialog.classList.toggle('deep-backdrop',Boolean(state.deepBackdrop))
}
applyBackdrop()
// Keep legacy numeric guide and sequel bookmarks separate from novel chapters.
const pages=new Map()
function register(entries,label,group,key){
 const ids=[...entries.keys()].map(key)
 let i=0
 for(const [number,title] of entries){
  const id=ids[i]
  pages.set(id,{id,number,title,label,group,previous:ids[i-1],next:ids[i+1]})
  i++
 }
}
register(novel,'História principal','orv',n=>'orv:'+n)
register(sequel,'Continuação','cont',n=>n)
register(new Map(guide.map(([title],i)=>[i,title])),'Guia de leitura','guide',n=>n)
function resume(){
 $('#read span').textContent=state.last!=null?'Continuar lendo':'Começar a ler'
}
if(!pages.has(state.last))delete state.last
resume()
$('#read').onclick=()=>openPage(state.last??pages.keys().next().value)

const styles={'<!>':'system','<&>':'quote','<@>':'constellation','<#>':'outer','<?>':'note'}
const richText={
 card:{label:'Cartões do sistema',decoration:'Vidro celeste',sample:['[Três Maneiras de Sobreviver em um Mundo Arruinado]','Autor: tls123','3.149 capítulos.']},
 quote:{label:'Citações',decoration:'Cantos',sample:'「A probabilidade é suficiente.」'},
 constellation:{label:'Falas das Constelações',decoration:'Colchetes',sample:'[Fujam! Todos vocês…!]'},
 outer:{label:'Falas dos Deuses Exteriores',decoration:'Moldura',sample:'【Quer mesmo saber?】'}
}
state.textStyles??={}
function styleFor(kind){
 const style=state.textStyles[kind]
 return ['plain','current','new'].includes(style)?style:'new'
}
function formatText(el,kind){
 const mode=styleFor(kind)
 el.className=kind
 if(mode==='current')el.classList.add(kind==='quote'?'italic':'voice')
 if(mode==='new')el.classList.add('decorated')
}
function readingStats(paragraphs){
 const text=paragraphs.map(row=>row.textContent).join(' ')
 const words=text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length??0
 const minutes=Math.ceil(words/200)
 return `${words.toLocaleString('pt-BR')} ${words===1?'palavra':'palavras'} · ~${minutes} min de leitura`
}

function paragraph(line){
 if(line==='***')return document.createElement('hr')
 const el=document.createElement('p')
 const cls=styles[line.slice(0,3)]
 if(richText[cls])formatText(el,cls)
 else if(cls)el.className=cls
 el.textContent=cls?line.slice(3):line
 return el
}

// One low-resolution WebGL pass shared by the visible system windows.
function makeCardShader(){
 const surface=document.createElement('canvas')
 surface.width=256
 surface.height=128
 const gl=surface.getContext('webgl',{antialias:false})
 if(!gl)return null
 const program=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source)
  gl.compileShader(shader)
  gl.attachShader(program,shader)
  gl.deleteShader(shader)
 }
 attach(gl.VERTEX_SHADER,`
  attribute vec2 position;
  varying vec2 uv;
  void main(){ uv=position*.5+.5; gl_Position=vec4(position,0.,1.); }
 `)
 attach(gl.FRAGMENT_SHADER,`
  precision mediump float;
  varying vec2 uv;
  uniform float time;
  void main(){
   float x=uv.x+.28*uv.y+.035*sin(uv.y*5.+time*.6);
   float d=abs(fract(x*.5-time*.045+.17)-.5);
   float glow=.54*exp(-d*d*85.)+.4*exp(-d*d*2500.);
   gl_FragColor=vec4(vec3(.4,.9,1.)*glow,1.);
  }
 `)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const position=gl.getAttribLocation(program,'position')
 gl.enableVertexAttribArray(position)
 gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0)
 const time=gl.getUniformLocation(program,'time')
 return ()=>{
  gl.uniform1f(time,(performance.now()/1000)%200)
  gl.drawArrays(gl.TRIANGLES,0,3)
  return surface
 }
}

const motion=matchMedia('(prefers-reduced-motion: reduce)')
let drawCard,cardTimer
const visibleCards=new Set()
function updateCards(){
 clearInterval(cardTimer)
 if(motion.matches||document.hidden||!visibleCards.size)return
 if(drawCard===undefined)drawCard=makeCardShader()
 if(!drawCard)return
 cardTimer=setInterval(()=>{
  const surface=drawCard()
  for(const canvas of visibleCards)canvas.getContext('2d').drawImage(surface,0,0)
 },65)
}
const cardObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(isIntersecting&&target.isConnected)visibleCards.add(target)
  else visibleCards.delete(target)
 }
 updateCards()
})
function clearCards(){
 cardObserver.disconnect()
 visibleCards.clear()
 clearInterval(cardTimer)
}
motion.addEventListener('change',updateCards)
document.addEventListener('visibilitychange',updateCards)
dialog.addEventListener('close',clearCards)

function observeCards(){
 for(const card of panel.querySelectorAll('.card')){
  const canvas=document.createElement('canvas')
  canvas.width=256
  canvas.height=128
  canvas.setAttribute('aria-hidden','true')
  card.prepend(canvas)
  cardObserver.observe(canvas)
 }
}

function systemCard(rows){
 const card=document.createElement('div')
 formatText(card,'card')
 if(rows.length>1&&/^(\[.*\]|<.*>)$/.test(rows[0].textContent)){
  rows[0].classList.add('card-title')
 }
 card.append(...rows)
 return card
}

function chapterRows(lines){
 const rows=[]
 let start=-1
 lines.forEach((line,index)=>{
  if(!line.trim())return
  // Only paired separators are markup. Keep source offsets for English lookup.
  if(line==='***')start=-1
  if(line==='+'&&start>=0&&rows.length>start+1){
   const content=rows.splice(start+1)
   rows[start]=systemCard(content)
   start=-1
   return
  }
  if(line==='+')start=rows.length
  const row=paragraph(line)
  row.dataset.line=index+1
  rows.push(row)
 })
 return rows
}

// Pin both revisions because the newer source removes blank lines in earlier chapters.
function originalRoot(group,number){
 const revision=group==='cont'&&number>=1069
  ? '7a2f24901eac8d3e082dcf67f24d8709bba1b4e9'
  : '530a47cc8c806e4d30ab701ba8da51938305dec1'
 return 'https://raw.githubusercontent.com/Bittu5134/ORV-Reader/'+revision+'/chapters'
}
function enableComparison(article,{group,number},signal){
 const toggle=$('#toggleEnglish')
 const rows=article.querySelectorAll('p[data-line]')
 function allOpen(){
  return article.querySelectorAll('.original').length===rows.length
 }
 function refresh(){
  const action=allOpen()?'Recolher':'Abrir'
  toggle.textContent=action+' EN'
  toggle.title=action+' todos os trechos em inglês'
 }
 toggle.onclick=()=>{
  if(allOpen()){
   article.querySelectorAll('.original').forEach(line=>line.remove())
  }else{
   reveal(rows)
  }
  refresh()
 }
 refresh()
 let source
 async function loadOriginal(){
  const main=group==='orv'
  const file=main?'chap_'+String(number).padStart(5,'0'):number
  const response=await fetch(originalRoot(group,number)+'/'+group+'/'+file+'.txt',{signal})
  if(!response.ok)throw Error()
  const lines=(await response.text()).split(/\r?\n/)
  if(!lines[0].startsWith(main?'<title>Ch '+number+':':'<title>'+number+' '))throw Error()
  return lines
 }
 async function reveal(targets){
  const pending=[]
  for(const row of targets){
   row.querySelector('.comparison-error')?.remove()
   if(row.querySelector('.original'))continue
   const original=document.createElement('span')
   original.className='original'
   original.textContent='Carregando original…'
   row.append(original)
   pending.push([row,original])
  }
  try{
   source??=loadOriginal()
   const lines=await source
   for(const [row,original] of pending){
    const line=lines[row.dataset.line]?.trim()
    if(!line||/^<(img|cover)>/.test(line))throw Error()
    original.lang='en'
    original.textContent=line.replace(/^<[!#&@?]>\s*/,'')
   }
  }catch{
   if(signal.aborted)return
   source=undefined
   const first=pending.find(([,el])=>el.isConnected)
   for(const [,el] of pending)el.remove()
   if(first){
    const [row,notice]=first
    notice.removeAttribute('lang')
    notice.className='comparison-error'
    notice.textContent='Não foi possível carregar o original. Clique para tentar novamente.'
    row.append(notice)
   }
   refresh()
  }
 }
 article.addEventListener('click',event=>{
  const row=event.target.closest('p[data-line]')
  if(!row || event.button!==0)return
  const selection=window.getSelection()
  if(selection && !selection.isCollapsed && selection.containsNode(row,true))return
  const current=row.querySelector('.original')
  if(current)current.remove()
  else reveal([row])
  refresh()
 })
}

let request
dialog.addEventListener('close',()=>request?.abort())
async function openPage(id){
 request?.abort()
 const page=pages.get(id)
 const {title,number,group,label,previous,next}=page
 const chapter=group!=='guide'
 let paragraphs
 if(chapter){
  request=new AbortController()
  const {signal}=request
  show(title,'<p role="status">Carregando capítulo…</p>')
  try{
   const response=await fetch('capitulos/'+number+'.txt',{signal})
   if(!response.ok)throw Error()
   const [heading,...lines]=(await response.text()).split(/\r?\n/)
   if(signal.aborted)return
   paragraphs=chapterRows(lines)
   if(heading!==title||!paragraphs.length)throw Error()
  }catch{
   if(signal.aborted)return
   show(title,'<p>Não foi possível carregar o capítulo.</p><button id="retry">Tentar novamente</button>')
   $('#retry').onclick=()=>openPage(id)
   return
  }
 }else{
  paragraphs=guide[id].slice(1).map(paragraph)
 }
 state.last=id
 save()
 resume()
 const section=chapter?label+' · Capítulo '+number:label+' · 0'+(number+1)
 const controls=`<div class="label">${section}</div>
 ${chapter?`<div class="reading-stats">${readingStats(paragraphs)}</div>`:''}
 <div class="reading-tools">
  <button id="toggle"></button>
  ${chapter?'<button id="toggleEnglish"></button>':''}
  <button id="widthToggle"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 3v18M22 3v18M5 12h14m-4-4 4 4-4 4M9 8l-4 4 4 4"/></svg><span></span></button>
 </div>`
 show(title,`<article></article>
 <div class="bar">${previous!=null?'<button id="prev">← Anterior</button>':''}
 <button id="next">${next?'Próximo →':'Concluir ✓'}</button></div>`,controls)
 const article=$('article')
 article.append(...paragraphs)
 observeCards()
 if(chapter)enableComparison(article,page,request.signal)
 setType()
 function applyWidth(){
  dialog.classList.toggle('wide',!!state.wide)
  $('#widthToggle span').textContent=state.wide?'Largura padrão':'Ampliar largura'
 }
 applyWidth()
 $('#widthToggle').onclick=()=>{
  state.wide=!state.wide
  applyWidth()
  save()
 }
 const toggle=$('#toggle')
 function refresh(){
  const marked=state.marks.includes(id)
  toggle.innerHTML=icon("mark",marked)
  toggle.ariaLabel=toggle.title=marked?"Remover marcador":"Marcar página"
 }
 refresh()
 toggle.onclick=()=>{bookmark(id);refresh()}
 if(previous!=null)$('#prev').onclick=()=>openPage(previous)
 $('#next').onclick=()=>{
  if(next)return openPage(next)
  delete state.last
  save()
  resume()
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
 const list=saved?panel:$('#list')
 list.replaceChildren()
 if(!saved)$('#guide').replaceChildren()
 const query=normalize($('input').value.trim())
 let currentGroup
 for(const {id,title,group,label,number:index} of pages.values()){
  const chapter=group!=='guide'
  const number=chapter?index:'0'+(index+1)
  const marked=state.marks.includes(id)
  if(saved?!marked:!normalize(number+' '+title).includes(query))continue
  const row=document.createElement('div')
  row.className='row'
  row.innerHTML=`<button><span>${number}</span></button><button>${icon('mark',marked)}</button>`
  row.firstChild.append(title)
  row.firstChild.onclick=()=>openPage(id)
  row.lastChild.ariaLabel=(marked?'Desmarcar ':'Marcar ')+title
  row.lastChild.onclick=()=>{bookmark(id);if(saved)render(true)}
  const target=saved||chapter?list:$('#guide')
  if(chapter&&!saved&&group!==currentGroup){
   currentGroup=group
   const numbers=[...(group==='orv'?novel:sequel).keys()]
   const heading=document.createElement('h3')
   heading.className='label'
   heading.textContent='ORV · '+label+' · '+numbers[0]+'–'+numbers.at(-1)
   list.append(heading)
  }
  target.append(row)
 }
 if(!saved){
  $('details').hidden=!$('#guide').children.length
  if(query)$('details').open=true
 }
 if(!list.children.length&&(saved||$('details').hidden)){
  list.innerHTML=saved?'<p>Use o ícone de marcador ao lado de um título para salvá-lo aqui.</p>':'<p>Nenhum resultado encontrado.</p>'
 }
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
 <fieldset class="themes"><legend>Tema</legend>
 ${Object.entries(themes).map(([key,name])=>`
  <label><input type="radio" name="theme" value="${key}" ${key===state.theme?'checked':''}>${name}</label>`).join('')}
 </fieldset>
 <label>Fonte<select id="font"><option value="serif">Com serifa</option><option value="sans-serif">Sem serifa</option></select></label>
 <label>Tamanho<input type="range" min="16" max="32" value="${state.size}"><output></output></label>
 <label>Desfoque e tonalidade mais intensos<input id="deepBackdrop" type="checkbox"></label>
 <article>
  <p>Uma história pode mudar o mundo de quem a lê.</p>
  <details class="text-styles"><summary>Estilos de texto</summary>
   ${Object.entries(richText).map(([kind,info])=>`
    <label>${info.label}
     <select data-kind="${kind}">
      <option value="plain">Simples</option>
      <option value="current">${kind==='quote'?'Itálico':'Faixa'}</option>
      <option value="new">${info.decoration}</option>
     </select>
    </label>
    <div></div>`).join('')}
  </details>
 </article>`)
 for(const select of panel.querySelectorAll('[data-kind]')){
  const kind=select.dataset.kind
  const placeholder=select.closest('label').nextElementSibling
  const preview=kind==='card'?systemCard(richText.card.sample.map(paragraph)):paragraph(richText[kind].sample)
  placeholder.replaceWith(preview)
  select.value=styleFor(kind)
  formatText(preview,kind)
  select.onchange=()=>{
   state.textStyles[kind]=select.value
   formatText(preview,kind)
   save()
  }
 }
 observeCards()
 $('.themes').onchange=event=>{
  state.theme=event.target.value
  document.documentElement.dataset.theme=state.theme
  save()
 }
 const backdrop=$('#deepBackdrop')
 backdrop.checked=Boolean(state.deepBackdrop)
 backdrop.onchange=()=>{
  state.deepBackdrop=backdrop.checked
  applyBackdrop()
  save()
 }
 $('#font').value=state.font
 function update(){
  state.font=$('#font').value
  state.size=$('[type=range]').value
  $('output').textContent=state.size+' px'
  setType()
  save()
 }
 $('#font').onchange=$('[type=range]').oninput=update
 update()
}
