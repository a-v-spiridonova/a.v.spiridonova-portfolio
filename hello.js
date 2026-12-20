(()=>{
 const grow=new URLSearchParams(location.search).has('grow')
 const canvas=document.querySelector('canvas'), button=canvas.parentElement
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false})
 const ink=document.createElement('canvas'), ctx=ink.getContext('2d')
 let flowUniform,radiusUniform,w,h,unit,period,program,phase,viewport,repeat
 const fallback=gl?null:canvas.getContext('2d')
 function init(){
  program=gl.createProgram()
  function shader(kind,source){
   const s=gl.createShader(kind)
   gl.shaderSource(s,source);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s)
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}')
  shader(gl.FRAGMENT_SHADER,`
   precision highp float;
   uniform sampler2D ink; uniform vec3 view;
   uniform vec4 flow;
   uniform float shift,period,radius;
   const vec3 paper=vec3(.93,.942,.957);
   float letters(vec2 p){
    if(radius>0. && abs(p.x)>.52)return 1.;
    return texture2D(ink,vec2(fract((p.x+shift)/period),.5+p.y/.65)).r;
   }
   vec3 lens(vec2 p,vec2 c,float r,vec3 base){
    vec2 d=p-c;
    vec2 n=d/r;
    if(flow.x>0.){
     float a=atan(n.y,n.x+1e-7);
     float shape=1.+flow.x*(.165*sin(2.*a-flow.y)+.11*sin(3.*a+flow.y*1.5)+.035*cos(5.*a-flow.y));
     n/=shape;
    }
    float q=dot(n,n);
    if(q>1.)return base;
    float z=sqrt(1.-q);
    vec2 uv=c+d*(.54+.43*q*q);
    vec2 delta=d*(.018+.046*q);
    if(radius>0.){
     uv=c+d*(1.-.63*pow(q,6.));
     delta=d*(.012*q+.064*pow(q,5.));
    }
    vec3 glyph=vec3(letters(uv+delta),letters(uv),letters(uv-delta));
    vec3 glass=paper-.046*n.y*n.y*step(n.y,0.)+.048*n.y+.018*(1.-z);
    vec3 col=glass*glyph;
    col+=.009*pow(1.-z,3.);
    return mix(base,col,smoothstep(0.,2./(r*view.z),1.-q));
   }
   void main(){
    vec2 p=(vec2(gl_FragCoord.x,view.y-gl_FragCoord.y)-view.xy*.5)/view.z;
    float edge=.5*view.x/view.z;
    vec3 col=paper*letters(p);
    if(radius>0.){
     gl_FragColor=vec4(lens(p,flow.zw,radius,col),1.);
     return;
    }
    col=lens(p,vec2(-edge+.033,-.131),.127,col);
    col=lens(p,vec2(-.128,-.062),.126,col);
    col=lens(p,vec2(-.311,.164),.096,col);
    col=lens(p,vec2(edge-.008,-.132),.179,col);
    gl_FragColor=vec4(col,1.);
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
  flowUniform=gl.getUniformLocation(program,'flow')
  radiusUniform=gl.getUniformLocation(program,'radius')
  phase=gl.getUniformLocation(program,'shift')
  viewport=gl.getUniformLocation(program,'view')
  repeat=gl.getUniformLocation(program,'period')
 }
 function resize(){
  const scale=Math.min(devicePixelRatio,2,2200/Math.max(1,innerWidth,innerHeight))
  w=canvas.width=Math.max(1,Math.round(innerWidth*scale))
  h=canvas.height=Math.max(1,Math.round(innerHeight*scale))
  unit=Math.min(w,h*1.46)
  const font='400 480px "Helvetica Neue",Arial,sans-serif'
  ctx.font=font
  const text='hello', advances=Array.from(text,ch=>ctx.measureText(ch).width-24)
  const size=advances.reduce((x,y)=>x+y,0)+78
  const height=ctx.measureText(text).actualBoundingBoxAscent
  period=size*.339/height
  ink.width=Math.round(size);ink.height=Math.round(.65*height/.339)
  ctx.fillStyle='white';ctx.fillRect(0,0,ink.width,ink.height)
  ctx.font=font;ctx.fillStyle='black'
  let x=0
  advances.forEach((v,i)=>{ctx.fillText(text[i],x,(ink.height+height)/2);x+=v})
  if(gl){
   gl.viewport(0,0,w,h)
   gl.uniform3f(viewport,w,h,unit);gl.uniform1f(repeat,period)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ink)
  }
  draw()
 }
 let elapsed=0,previous=0,raf=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 // Pointer offsets use the same isotropic units as the lens shader.
 const pointer={x:0,y:0,active:false}
 let followX=0, followY=0, hover=0
 function track(e){
  if(e.pointerType==='touch'||!e.isPrimary)return
  pointer.x=(e.clientX/innerWidth-.5)*w/unit
  pointer.y=(e.clientY/innerHeight-.5)*h/unit
  pointer.active=true
 }
 function release(){pointer.active=false}
 if(grow){
  button.addEventListener('pointerenter',track)
  button.addEventListener('pointermove',track)
  button.addEventListener('pointerleave',release)
  button.addEventListener('pointercancel',release)
  window.addEventListener('blur',release)
  window.addEventListener('resize',release)
 }
 function follow(dt){
  const active=pointer.active
  const factor=1-Math.exp(-dt/(active?105:190))
  followX+=((active?pointer.x*.86:0)-followX)*factor
  followY+=((active?pointer.y*.86:0)-followY)*factor
  hover+=((active?1:0)-hover)*(1-Math.exp(-dt/185))
 }
 function draw(){
  const shift=period*(grow ? .48:.47+elapsed%4800/4800)
  // Alternate a round lens and a liquid one, easing to rest at both joins.
  const cycle=(elapsed%21600)/10800
  const t=(cycle%1)*Math.PI*2
  const pulse=.5-.5*Math.cos(t)
  const ramp=Math.min(1,Math.min(t,2*Math.PI-t)/.94)
  const flow=grow&&cycle>=1 ? ramp*ramp*(3-2*ramp) : 0
  const wave=2*t
  const drift=flow*(1-.8*hover)
  const dx=followX+.085*drift*Math.sin(wave)
  const dy=followY+.055*drift*Math.sin(1.5*wave)
  // Keep the rim visible under the cursor even at peak expansion.
  const expansion=(.64-.385*flow)*(1-hover)+.11*hover
  const radius=grow ? .198+expansion*pulse : 0
  if(gl){
   gl.uniform4f(flowUniform,flow,wave,dx,dy)
   gl.uniform1f(radiusUniform,radius);gl.uniform1f(phase,shift);gl.drawArrays(gl.TRIANGLES,0,3)
   return
  }
  const c=fallback
  function strip(){
   c.fillStyle='#edf0f4';c.fillRect(0,0,w,h)
   c.globalCompositeOperation='multiply'
   for(let x=w/2-shift*unit-Math.ceil(w/unit/period)*period*unit;x<w;x+=period*unit)
    c.drawImage(ink,x,h/2-.325*unit,period*unit,.65*unit)
   c.globalCompositeOperation='source-over'
  }
  strip()
  for(const [x,y,r] of grow?[[w/2+dx*unit,dy,radius]]:[[.033*unit,-.131,.127],[w/2-.128*unit,-.062,.126],[w/2-.311*unit,.164,.096],[w-.008*unit,-.132,.179]]){
   const cy=h/2+y*unit
   c.save();c.beginPath()
   if(flow){
    for(let i=0;i<180;i++){
     const a=i*Math.PI/90
     const size=r*unit*(1+flow*(.165*Math.sin(2*a-wave)+.11*Math.sin(3*a+wave*1.5)+.035*Math.cos(5*a-wave)))
     c.lineTo(x+size*Math.cos(a),cy+size*Math.sin(a))
    }
    c.closePath()
   }else c.arc(x,cy,r*unit,0,2*Math.PI)
   c.clip()
   c.translate(x,cy);c.scale(grow?1.06:1.6,grow?1.06:1.6);c.translate(-x,-cy);strip()
   const gradient=c.createLinearGradient(0,cy-r*unit/(grow?1.06:1.6),0,cy+r*unit/(grow?1.06:1.6))
   gradient.addColorStop(0,'#0002');gradient.addColorStop(.5,'#fff0');gradient.addColorStop(1,'#fff9')
   c.fillStyle=gradient;c.fillRect(0,0,w,h);c.restore()
  }
 }
 function frame(now){
  const dt=previous?Math.min(60,now-previous):0
  elapsed+=dt
  if(grow)follow(dt)
  previous=now;draw();raf=requestAnimationFrame(frame)
 }
 function sync(){
  if(document.hidden)release()
  cancelAnimationFrame(raf);previous=0
  if(!paused&&!document.hidden)raf=requestAnimationFrame(frame)
 }
 if(gl)init()
 addEventListener('resize',resize)
 document.addEventListener('visibilitychange',sync)
 button.onclick=()=>{paused=!paused;sync()}
 resize();sync()
})()
