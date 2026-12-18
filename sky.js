(()=>{
// The Star Stream flows behind a separate, higher-resolution city layer.
const sky = document.querySelector('#sky')
const ink = document.querySelector('#ink')
const gl = sky.getContext('webgl',{preserveDrawingBuffer:true})
const fragment = `
precision highp float;
uniform vec2 center;
uniform float radius, time;
float hash(vec2 p){
 vec3 v=fract(p.xyx*.1031);
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
 mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float clouds(vec2 p){
 float v=0.,a=.55;
 for(int i=0;i<5;i++){
  v+=a*noise(p);
  p=mat2(1.6,1.2,-1.2,1.6)*p+7.;
  a*=.52;
 }
 return v;
}
void main(){
 vec2 p=(gl_FragCoord.xy-center)/radius;
 float t=time*.035;
 float d=p.y-.34*p.x-.16*p.x*p.x;
 vec2 flow=vec2(p.x-t,d);
 float n=clouds(flow*1.6+vec2(0.,t*.4));
 float m=clouds(flow*vec2(2.,6.)+n*2.-t*.8);
 float dust=clouds(flow*vec2(4.,12.)+m*1.7);
 float band=exp(-abs(d+.48*(n-.54))*2.7);
 float river=band*(.17+pow(m,3.)*3.+pow(dust,4.)*2.);
 vec3 c=vec3(.009,.022,.067)+vec3(.13,.18,.51)*n*n;
 c+=mix(vec3(.05,.39,.94),vec3(.48,.24,.96),smoothstep(-.1,.7,d))*river;
 c+=vec3(.36,.8,1.)*river*river*.43;
 c+=vec3(.08,.44,.96)*exp(-abs(p.y+1.04)*3.);
 float flare=length(p);
 c+=vec3(.42,.82,1.)*.078/(flare+.009);
 c+=hash(gl_FragCoord.xy)*.029;
 gl_FragColor=vec4(c,1.);
}`
function setup(){
 const program=gl.createProgram()
 for(const [type,source] of [[gl.FRAGMENT_SHADER,fragment],[gl.VERTEX_SHADER,'attribute vec2 a; void main(){gl_Position=vec4(a,0.,1.);}']]){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source)
  gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const a=gl.getAttribLocation(program,'a')
 gl.enableVertexAttribArray(a)
 gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 return name=>gl.getUniformLocation(program,name)
}
const uniform=gl && setup()
const c=ink.getContext('2d')
const city=document.createElement('canvas')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let scale,x,y,w,h,visible=false,frame,last=0,time=0
let seed=1
function random(){
 seed=seed*16807%2147483647
 return seed/2147483647
}
const stars=Array.from({length:1700},()=>[random(),random(),random(),random()])
function sparkle(a,b,r){
 c.save()
 c.translate(a,b)
 c.scale(r,r)
 c.fillStyle='#efffff'
 c.fill(new Path2D('M0 -2 Q.07 -.1 1.35 0 Q.07 .1 0 2 Q-.07 .1 -1.35 0 Q-.07 -.1 0 -2'))
 c.restore()
}
function line(points,color,width=1){
 c.beginPath()
 for(const [a,b] of points)c.lineTo(a,b)
 c.strokeStyle=color
 c.lineWidth=width
 c.stroke()
}
// Normalized pointer position, eased in the existing animation loop.
const hero=ink.closest('.hero')
let aimX=0,aimY=0,panX=0,panY=0
function centerView(){
 aimX=aimY=0
}
hero.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||motion.matches)return
 const bounds=hero.getBoundingClientRect()
 aimX=1-2*(event.clientX-bounds.left)/bounds.width
 aimY=1-2*(event.clientY-bounds.top)/bounds.height
})
hero.addEventListener('pointerleave',centerView)
window.addEventListener('blur',centerView)

function cosmos(){
 for(const [u,v,r,k] of stars){
  c.globalAlpha=.53+.44*Math.sin(time*(.45+k)+u*97)
  c.fillRect(u*w+panX*2,v*h+panY,1.6*r+.3,1.6*r+.3)
 }
 c.globalAlpha=1
 c.translate(x+panX*5,y+panY*3)
 c.scale(scale,scale)
 for(const path of [
  [[-416,3],[-330,-38],[-300,-101],[-216,-70],[-164,-116],[-93,-53],[0,0]],
  [[-347,131],[-223,68],[-112,96],[-93,-53]],
  [[-112,96],[0,0],[91,52],[154,-47],[234,-13],[277,83],[355,55]],
  [[91,52],[171,117],[277,83]],[[154,-47],[170,-116],[225,-164]]
 ]){
  line(path,'#bceaff70')
  for(const [a,b] of path)sparkle(a,b,4+2*Math.sin(time+a))
 }
 // Light trails carrying messages toward the central star
 for(let i=0;i<16;i++){
  const u=((time*(.025+i%4*.009)+i*.367)%1)*920-500
  const f=a=>-.34*a-.0008*a*a+80*Math.sin(i*73)+8*Math.sin(a*.02+i+time*.4)
  const grad=c.createLinearGradient(u-150,0,u,0)
  grad.addColorStop(0,'#97dbff00')
  grad.addColorStop(1,'#cdfaffbf')
  line(Array.from({length:31},(_,j)=>[u+j*5-150,f(u+j*5-150)]),grad,.9)
  sparkle(u,f(u),2.2)
 }
 c.save()
 c.rotate(time*.025)
 for(const r of [67,74,114]){
  c.beginPath()
  c.arc(0,0,r,0,Math.PI*2)
  c.strokeStyle='#d1f4ff66'
  c.stroke()
 }
 for(let i=0;i<48;i++){
  c.rotate(Math.PI/24)
  line([[0,74],[0,i%6?78:90]],'#ceeeff99')
  if(i%6===0)sparkle(0,114,4)
 }
 c.restore()
 line([[0,-133],[48,0],[0,133],[-48,0],[0,-133]],'#dafaffaa')
 c.shadowBlur=18
 c.shadowColor='#68eeff'
 sparkle(0,0,33+4*Math.sin(time*1.4))
 c.shadowBlur=0
}
function resize(){
 w=ink.clientWidth
 h=ink.clientHeight
 const mobile=w<760
 x=w*(mobile?.52:.745)
 y=mobile?167:h*.40
 scale=mobile?.52:Math.min(w/1280,h/710)
 const ratio=Math.min(devicePixelRatio,2)
 ink.width=w*ratio
 ink.height=h*ratio
 c.setTransform(ratio,0,0,ratio,0,0)
 if(gl){
  sky.width=Math.round(w*.75)
  sky.height=Math.round(h*.75)
  gl.viewport(0,0,sky.width,sky.height)
  gl.uniform1f(uniform('radius'),150*scale)
 }
 buildCity()
 render()
}
function render(){
 if(gl){
  gl.uniform2f(uniform('center'),(x+panX*3)*.75,(h-y-panY*2)*.75)
  gl.uniform1f(uniform('time'),time)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 c.clearRect(0,0,w,h)
 c.save()
 c.fillStyle='#d7f3ff'
 cosmos()
 // Absolute depth offsets in CSS pixels, independent of the scene scale.
 c.setTransform(ink.width/w,0,0,ink.height/h,0,0)
 c.translate(x+panX*10,y+panY*6)
 c.scale(scale,scale)
 c.drawImage(city,-1600,-100)
 c.translate(panX*6/scale,panY*3/scale)
 train()
 c.restore()
}
function tick(now){
 if(now-last>=40){
  const dt=Math.min(now-last,100)/1000
  const ease=1-Math.exp(-dt*6)
  panX+=(aimX-panX)*ease
  panY+=(aimY-panY)*ease
  time+=dt
  last=now
  render()
 }
 frame=requestAnimationFrame(tick)
}
function schedule(){
 cancelAnimationFrame(frame)
 if(visible&&!document.hidden&&!motion.matches&&!document.querySelector('dialog').open){
  last=performance.now()
  frame=requestAnimationFrame(tick)
 }else{
  centerView()
  panX=panY=0
  if(motion.matches&&scale)render()
 }
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(ink)
new ResizeObserver(resize).observe(ink)
document.addEventListener('visibilitychange',schedule)
motion.addEventListener('change',schedule)
new MutationObserver(schedule).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})

// Cache the Seoul skyline. Coordinates are relative to the star.
function buildCity(){
 city.width=2500
 city.height=1050
 const g=city.getContext('2d')
 g.translate(1600,100)
 seed=594
 function rect(color,a,b,width,height){
  g.fillStyle=color
  g.fillRect(a,b,width,height)
 }
 for(let layer=0;layer<3;layer++){
  const color=['#263f73','#11254a','#08162e'][layer]
  for(let a=-1600;a<900;){
   const width=9+Math.floor(random()*32)
   const top=125+layer*42+random()*87+Math.cos(a*.019)*30
   rect(color,a,top,width,400)
   rect(color,a+4,top-6,width*.55,7)
   for(let b=top+6;b<338;b+=6){
    for(let i=3;i<width-2;i+=5){
     if(random()<.27)rect(random()<.2?'#ffcd8a99':'#88cbff85',a+i,b,2,2)
    }
   }
   a+=width+1
  }
  if(layer===0){
   // N Seoul Tower
   g.save()
   g.translate(-155,75)
   rect('#071637',-4,0,8,136)
   rect('#081a39',-2,-60,4,60)
   rect('#091329',-13,-4,26,14)
   rect('#ffbe86',-12,-1,24,2)
   rect('#ff7378',-1,-62,2,4)
   for(let i=0;i<3;i++)rect('#071637',-6,-13-i*7,12,3)
   g.restore()
  }
 }
}
function train(){
 c.transform(1,-.14,0,1,0,266)
 function rect(color,a,b,width,height){
  c.fillStyle=color
  c.fillRect(a,b,width,height)
 }
 rect('#020815',-1600,0,2500,20)
 for(let a=-1550;a<900;a+=128){
  rect('#030918',a,18,21,450)
  rect('#030918',a-14,16,49,10)
  rect('#030918',a-7,24,35,10)
 }
 rect('#173461',-1600,4,2500,2)
 rect('#8dcfff',-1600,0,2500,1)
 const front=920-(time*59+1180)%3620
 for(let car=0;car<10;car++){
  const a=front+car*186
  if(a<(-x-16)/scale-186||a>(w-x+16)/scale)continue
  c.save()
  c.translate(a,0)
  function box(color,left,top,width,height){
   c.fillStyle=color
   c.fillRect(left,top,width,height)
  }
  box('#050c1e',0,-54,182,51)
  if(car)box('#030917',-5,-42,6,32)
  else{
   c.fillStyle='#061025'
   c.fill(new Path2D('M0 -54 Q-15 -54 -22 -9 L-20 -3 H0Z'))
   c.fillStyle='#9de0ff'
   c.fill(new Path2D('M-4 -46 L-11 -46 L-17 -25 L-4 -25Z'))
   const beam=c.createLinearGradient(-172,0,-20,0)
   beam.addColorStop(0,'#a4dfff00')
   beam.addColorStop(1,'#ccefffad')
   c.fillStyle=beam
   c.fill(new Path2D('M-20 -17 L-172 -45 L-172 -3 L-20 -12Z'))
   c.shadowColor='#bdefff'
   c.shadowBlur=12
   box('#ffffff',-22,-17,9,5)
   c.shadowBlur=0
  }
  box('#122643',24,-58,45,5)
  box('#122643',110,-58,45,5)
  box('#83c8ff',1,-54,180,1.5)
  box('#1f73be',0,-16,182,4)
  box('#153560',1,-8,180,1)
  for(let j=0;j<3;j++){
   const left=5+j*59
   box('#132743',left,-46,20,39)
   for(let k=0;k<2;k++)box('#ffdda5',left+2+9*k,-40,7,16)
   c.shadowBlur=10
   c.shadowColor='#fca450'
   box('#ffdda5',left+23,-41,30,20)
   c.shadowBlur=0
   box('#fffbda',left+23,-41,30,2)
   box('#17263a',left+37,-41,1,20)
   for(const pos of j===1?[45]:[29,42,49]){
    c.fillStyle='#13182a'
    c.beginPath()
    c.arc(left+pos,-29,3,0,Math.PI*2)
    c.fill()
    box('#13182a',left+pos-4,-26,8,6)
   }
  }
  c.restore()
 }
}
})()
