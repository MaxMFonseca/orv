// Render the corona on resize, without a continuous GPU loop.
const sky = document.querySelector('#sky')
const ink = document.querySelector('#ink')
const gl = sky.getContext('webgl',{preserveDrawingBuffer:true})
const fragment = `
precision highp float;
uniform vec2 center;
uniform float radius;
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
 for(int i=0;i<8;i++){
  v+=a*noise(p);
  p=mat2(1.6,1.2,-1.2,1.6)*p+7.;
  a*=.52;
 }
 return v;
}
void main(){
 vec2 p=(gl_FragCoord.xy-center)/radius;
 float d=length(p)-1.;
 float n=clouds(p*2.5);
 float m=clouds(p*4.+n*3.);
 float dust=clouds(vec2(p.x,p.y-.35*p.x)*vec2(1.4,5.)+m*1.6);
 float fire=pow(m+.28,4.);
 float halo=exp(-abs(d)*3.4);
 float band=exp(-abs(p.y+.63-p.x*.29)*1.6);
 vec3 blue=vec3(.11,.44,1.);
 vec3 c=vec3(.012,.028,.074)+blue*(.085*n+band*pow(dust,3.)*1.9);
 c+=blue*halo*(.21+fire*.73)+vec3(.36,.69,1.)*exp(-abs(d)*18.)*(.38+fire);
 c+=vec3(.52,.74,1.)*pow(dust,5.)*band*2.;
 c=mix(vec3(.009,.019,.052)+blue*(.09*n+.24*halo*halo*m),c,smoothstep(-.003,.003,d));
 c+=vec3(.67,.89,1.)*(exp(-abs(d)*140.)+exp(-abs(d)*34.)*.33);
 float flare=length(p-vec2(-.8,.6));
 c+=vec3(.43,.75,1.)*.025/(flare+.009);
 c+=hash(gl_FragCoord.xy)*.023;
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
function draw(){
 const w=ink.clientWidth,h=ink.clientHeight,s=Math.min(devicePixelRatio,1.5)
 const small=w<760,x=w*(small?.5:.745),y=small?192:h*.443,r=small?115:Math.min(w*.156,h*.306)
 ink.width=w*s;ink.height=h*s
 const c=ink.getContext('2d')
 c.scale(s,s)
 if(gl){
  sky.width=w;sky.height=h
  gl.viewport(0,0,w,h)
  gl.uniform2f(uniform('center'),x,h-y)
  gl.uniform1f(uniform('radius'),r)
  gl.drawArrays(gl.TRIANGLES,0,3)
 }else{
  c.shadowColor='#3b95ff';c.shadowBlur=60
  c.fillStyle='#040b1a';c.strokeStyle='#aeeaff';c.lineWidth=3
  c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.shadowBlur=0
 }
 let seed=817
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function star(a,b,t){
  c.fillStyle='#d9f4ff'
  c.fillRect(a-t/2,b-t/2,t,t)
  if(t<2)return
  c.shadowColor='#76baff';c.shadowBlur=9
  c.fill(new Path2D(`M${a} ${b-3*t}l${t*.35} ${2.65*t} ${2*t} ${t*.35} -${2*t} ${t*.35} -${t*.35} ${2.65*t} -${t*.35} -${2.65*t} -${2*t} -${t*.35} ${2*t} -${t*.35}Z`))
  c.shadowBlur=0
 }
 for(let i=0;i<w*h/280;i++){
  const a=rand()*w,b=rand()*h
  c.globalAlpha=(.15+rand()*.85)*(Math.hypot(a-x,b-y)<r?.28:1)
  star(a,b,.4+rand()**6*1.7)
 }
 c.globalAlpha=1
 c.translate(x,y);c.scale(r/200,r/200)
 c.strokeStyle='#b2ddff66';c.lineWidth=.7
 for(const [a,b,t] of [[350,97,-.36],[228,228,0],[413,134,-.42]]){
  c.beginPath();c.ellipse(0,0,a,b,t,0,Math.PI*2);c.stroke()
 }
 for(const points of [[[-465,-120],[-377,-156],[-328,-102],[-289,-125],[-211,-86]],[[182,-137],[253,-178],[307,-142],[320,-63],[420,-28]],[[250,138],[312,74],[384,98]]]){
  c.beginPath()
  for(const [a,b] of points){c.lineTo(a,b);star(a,b,rand()*2+2)}
  c.stroke()
 }
 star(-160,-120,7);star(0,0,4)
 // Layered ridgelines and the observer
 for(let j=0;j<4;j++){
  c.beginPath();c.moveTo(-1600,900)
  for(let a=-1600;a<1200;a+=3){
   const b=244+j*36- Math.abs(a)*.24+24*Math.sin(a*.024+j*3)+10*Math.sin(a*.074+j)+rand()*10
   c.lineTo(a,b)
  }
  c.lineTo(1200,900);c.fillStyle=['#153265aa','#0d2246','#07152d','#040b19'][j];c.fill()
 }
 c.fillStyle='#020713'
 c.beginPath();c.moveTo(-900,900)
 for(let a=-900;a<950;a+=2){
  c.lineTo(a,228+Math.abs(a)*.42+Math.sin(a*.042)*Math.min(14,Math.abs(a)*.1)+rand()*6)
 }
 c.lineTo(950,900);c.fill()
 c.strokeStyle='#94cdff';c.lineWidth=.8
 const coat=new Path2D('M-9 232L-7 198L-33 207Q-18 194 -14 170L-19 184L-22 181L-15 150L-6 146L-8 137L-6 129L1 126L8 130L9 137L6 146L15 151L20 182L17 186L13 170L16 207L10 205L12 232L6 232L1 198L-4 232Z')
 c.stroke(coat);c.fill(coat)
}
new ResizeObserver(draw).observe(ink)
