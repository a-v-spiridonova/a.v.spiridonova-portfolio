(()=>{
 const button=document.querySelector('button'), canvas=button.firstElementChild
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
 const type=document.createElement('canvas'),ctx=type.getContext('2d')
 const tau=Math.PI*2
 let w,h,program,phase,ratio
 function init(){
  program=gl.createProgram()
  function shader(kind,source){
   const s=gl.createShader(kind)
   gl.shaderSource(s,source);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s)
  }
  shader(gl.VERTEX_SHADER,`
   attribute vec2 pos;
   varying vec2 uv;
   void main(){uv=vec2(pos.x,-pos.y)*.5+.5;gl_Position=vec4(pos,0.,1.);}`)
  shader(gl.FRAGMENT_SHADER,`
   precision highp float;
   varying vec2 uv;
   uniform sampler2D ink;
   uniform float t,aspect;
   float merge(float a,float b,float k){
    float h=max(k-abs(a-b),0.)/k;
    return min(a,b)-.25*h*h*k;
   }
   void main(){
    float pi=3.14159265;
    float move=smoothstep(.285,.395,t)-smoothstep(.835,.945,t);
    float y=uv.y+move;
    float a=2.*pi*t;
    vec2 p=vec2(abs(uv.x-.5), (uv.y-.5)*aspect);
    float fit=clamp(aspect,.44,1.);
    float b=cos(a*2.);
    float centre=length(p-vec2(0.,.11*sin(a*3.)))-(.25+.125*sin(a*2.))*fit;
    float lobe=length(p-vec2(.43+.12*sin(3.*a),.24*b))-(.23+.085*cos(3.*a))*fit;
    float end=length(vec2(p.x,abs(p.y)-aspect*.54))-(.28+.11*cos(a*3.))*fit;
    float side=length(vec2(p.x-.51,abs(p.y)-aspect*.49))-(.116+.09*sin(a*3.))*fit;
    float d=merge(merge(centre,lobe,.17),merge(end,side,.12),.14);
    d+=.019*cos(14.*p.x)*sin(11.*p.y+3.*a);
    float width=.092+.018*cos(2.*a);
    float glow=exp(-abs(d)*3./width)*smoothstep(-.003,0.,d);
    float band=1.-smoothstep(.001,.004,abs(d));
    float letter=texture2D(ink,vec2(uv.x,y*.5)).r;
    float edge=1.-smoothstep(.0,.002,abs(y-1.));
    vec3 yellow=vec3(1.,.945,.005);
    vec3 color=mix(vec3(letter),yellow,clamp(glow+band*.53+edge,0.,1.));
    gl_FragColor=vec4(color,1.);
   }`)
  gl.linkProgram(program);gl.useProgram(program)
  const buffer=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
  const pos=gl.getAttribLocation(program,'pos')
  gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  phase=gl.getUniformLocation(program,'t');ratio=gl.getUniformLocation(program,'aspect')
 }
 function lettering(){
  ctx.fillStyle='black';ctx.fillRect(0,0,w,h*2)
  ctx.fillStyle='white';ctx.textAlign='left'
  function line(text,x,y,width,height){
   ctx.font='bold 200px Helvetica Neue, Arial, sans-serif'
   const chars=[...text],step=chars.map(c=>ctx.measureText(c).width-6)
   const size=step.reduce((a,b)=>a+b,0)+6
   ctx.save();ctx.translate(x*w,y*h);ctx.scale(width*w/size,height*h/ctx.measureText('H').actualBoundingBoxAscent)
   let dx=0
   chars.forEach((c,i)=>{ctx.fillText(c,dx,0);dx+=step[i]})
   ctx.restore()
  }
  const tall=h/w>1.12
  const lines=tall?['DES','IGN','IN','PRO','GRESS']:['DESIGN','IN','PROGRESS']
  const widths=tall?[.73,.65,.38,.76,.95]:[.86,.34,.95]
  const pitch=Math.min(.86/lines.length,.24*w/h)
  const first=(1-lines.length*pitch)/2
  lines.forEach((s,i)=>line(s,(1-widths[i])/2,first+(i+.93)*pitch,widths[i],pitch*.89))
  const n=Math.max(5,Math.min(17,Math.round(h/w*10)))|1
  for(let i=0;i<n;i++){
   const k=i/(n-1),width=.54+.42*Math.pow(Math.sin(Math.PI*k),.75)
   line('DESIGN IN PROGRESS',(.5-width/2),1.07+(i+.9)*.86/n,width,.74/n)
  }
 }
 let elapsed=0,previous=0,raf=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function draw(){
  const t=(elapsed%10000)/10000
  if(gl){
   gl.uniform1f(phase,t);gl.uniform1f(ratio,h/w)
   gl.drawArrays(gl.TRIANGLES,0,3)
  }else{
   const c=canvas.getContext('2d')
   c.drawImage(type,0,0)
   c.strokeStyle='#ffed00';c.lineWidth=w*.004;c.shadowColor='#ffed00';c.shadowBlur=w*.028
   for(const x of [0,.5,1]){
    c.beginPath();c.arc(x*w,h*(.5+.28*Math.sin(t*tau*2+x*tau)),w*.32,0,tau);c.stroke()
   }
  }
 }
 function resize(){
  const scale=Math.min(devicePixelRatio,2,1900/Math.max(innerWidth,innerHeight))
  w=canvas.width=type.width=Math.max(1,Math.round(innerWidth*scale))
  h=canvas.height=Math.max(1,Math.round(innerHeight*scale));type.height=h*2
  lettering()
  if(gl){
   gl.viewport(0,0,w,h)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,type)
  }
  draw()
 }
 function loop(now){
  if(previous)elapsed+=Math.min(60,now-previous)
  previous=now;draw();raf=requestAnimationFrame(loop)
 }
 function sync(){
  cancelAnimationFrame(raf);previous=0
  if(!paused&&!document.hidden)raf=requestAnimationFrame(loop)
 }
 if(gl)init()
 addEventListener('resize',resize)
 document.addEventListener('visibilitychange',sync)
 button.onclick=()=>{paused=!paused;sync()}
 resize();sync()
})()
