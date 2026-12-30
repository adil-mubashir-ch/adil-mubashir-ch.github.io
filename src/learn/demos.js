// From my "From scratch" course page: a black hole traced on the GPU, and one small playable demo per chapter.
export function mount(el){
let dead=false;const ends=[];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=n=>{const s=document.createElement('i');s.style.color=`var(${n})`;el.demo.parentNode.append(s);const m=getComputedStyle(s).color.match(/[\d.]+/g).map(Number);s.remove();return m.slice(0,3)};
let pal;const repal=()=>{pal={bg:css('--bg'),ink:css('--ink'),acc:css('--acc'),mut:css('--mut')}};
const rgb=(c,a=1)=>`rgba(${c.join()},${a})`;

/* ---------- hero ---------- */
const hero=()=>{
 const cv=el.hole,gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;
 const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const TRACE=`precision highp float;uniform vec2 res,mid;uniform float t,inc,zoom;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 u=(gl_FragCoord.xy-mid*res)/zoom;
 float a=-.16;u=mat2(cos(a),-sin(a),sin(a),cos(a))*u;
 vec3 f=-vec3(0.,sin(inc),cos(inc)),r=vec3(1.,0.,0.),up=cross(r,f);
 vec3 p=-f*30.,v=normalize(f*30.+r*u.x+up*u.y),hv=cross(p,v);float h2=dot(hv,hv),L=0.,k=1.;
 for(int i=0;i<230;i++){float q=dot(p,p),d=sqrt(q);if(d<1.||(d>31.&&dot(p,v)>0.))break;
  float s=clamp(.09*d,.04,1.6);vec3 o=p;v+=-1.5*h2*p/(q*q*d)*s;p+=v*s;
  if(o.y*p.y<0.){vec3 c=mix(o,p,o.y/(o.y-p.y));float R=length(c);
   if(R>3.&&R<12.){float om=sqrt(.5/(R*R*R)),g=sqrt(1.-1.5/R)/(1.+om*hv.y);
    float ph=atan(c.z,c.x)+om*t*9.,w=.82+.18*sin(R*5.+sin(ph*2.+R)*1.3);
    float e=pow(3./R,1.7)*(1.-pow(smoothstep(3.6,3.,R),2.))*smoothstep(12.,8.,R)*g*g*g*g*w*2.6;L+=k*e;k*=.35;}}}
 gl_FragColor=vec4(vec3(clamp(pow(L,.62),0.,1.)),1.);}`;
 const DOTS=`precision highp float;uniform sampler2D tex;uniform vec2 res;uniform float cell;uniform vec3 ink;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=floor(gl_FragCoord.xy/cell);float b=texture2D(tex,(c+.5)/res).r;
 vec2 j=vec2(h(c),h(c+7.))*.5+.25;float d=length(fract(gl_FragCoord.xy/cell)-j);
 float on=step(h(c+3.)*.8+.02,b),R=.26+.3*b,al=on*smoothstep(R+.16,R-.1,d);gl_FragColor=vec4(ink*al,al);}`;
 const prog=s=>{const P=gl.createProgram();for(const [ty,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,s]]){const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(P,o)}gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);return n=>n?gl.getUniformLocation(P,n):P};
 const A=prog(TRACE),B=prog(DOTS);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const tex=gl.createTexture(),fb=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,tex);
 for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 let W,H,cell,w,h,wide,inc=.16,aim=.16,vis=true,last=0;
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=cv.width=Math.round(r.width*d);H=cv.height=Math.round(r.height*d);cell=2.7*d;w=Math.ceil(W/cell);h=Math.ceil(H/cell);wide=r.width>760;
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)};
 const draw=t=>{inc+=(aim-inc)*.08;
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h);gl.useProgram(A());gl.uniform2f(A('res'),w,h);gl.uniform2f(A('mid'),wide?.73:.5,wide?.46:.3);gl.uniform1f(A('t'),t);gl.uniform1f(A('inc'),inc);gl.uniform1f(A('zoom'),wide?Math.min(w/44,h/21):w/27);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(B());gl.uniform2f(B('res'),w,h);gl.uniform1f(B('cell'),cell);gl.uniform3f(B('ink'),...pal.ink.map(x=>x/255));gl.drawArrays(gl.TRIANGLES,0,3)};
 size();draw(0);
 const ro=new ResizeObserver(()=>{size();draw(last/1000)});ro.observe(cv);ends.push(()=>ro.disconnect());
 const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);ends.push(()=>io.disconnect());
 if(calm)return;
 cv.parentNode.addEventListener('pointermove',e=>{aim=.06+.5*(e.clientY/innerHeight)});
 const loop=t=>{if(dead)return;if(vis&&t-last>40){last=t;draw(t/1000)}requestAnimationFrame(loop)};requestAnimationFrame(loop);
};

/* ---------- chapter demos: each returns {draw(t), ctl(html), on(name,value), move(x,y,down)} on a 640 x 360 canvas ---------- */
const cv=el.demo,g=cv.getContext('2d'),ctl=el.ctl,read=el.read;
const W=640,H=360,small=document.createElement('canvas');small.width=160;small.height=90;
const sg=small.getContext('2d'),im=sg.createImageData(160,90);
const blit=()=>{sg.putImageData(im,0,0);g.imageSmoothingEnabled=false;g.drawImage(small,0,0,W,H)};
const px=(i,c)=>{im.data[i*4]=c[0];im.data[i*4+1]=c[1];im.data[i*4+2]=c[2];im.data[i*4+3]=255};
const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
const wipe=()=>{g.fillStyle=rgb(pal.bg);g.fillRect(0,0,W,H)};
const D={
life(){const w=64,h=36;let c=new Uint8Array(w*h),n=0,last=0,on=1;
 const put=(x,y,s)=>s.split('/').forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='#')c[((y+j)%h)*w+(x+i)%w]=1}));
 const gun=()=>{c.fill(0);n=0;put(3,3,'........................#/......................#.#/............##......##............##/...........#...#....##............##/##........#.....#...##/##........#...#.##....#.#/..........#.....#.......#/...........#...#/............##')};gun();
 const step=()=>{const o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(i||j)k+=c[((y+j+h)%h)*w+(x+i+w)%w];o[y*w+x]=k===3||(k===2&&c[y*w+x])?1:0}c=o;n++};
 const show=()=>{wipe();g.fillStyle=rgb(pal.ink);let a=0;for(let i=0;i<w*h;i++)if(c[i]){a++;g.fillRect(i%w*10+1,(i/w|0)*10+1,8,8)}read.textContent=`Generation ${n}, ${a} cells alive`};
 return{ctl:'<button data-m="g">Glider gun</button><button data-m="r">Random</button><button data-m="c">Clear</button>',
 on(k,v){if(v==='g')gun();else{n=0;for(let i=0;i<w*h;i++)c[i]=v==='r'&&Math.random()<.25?1:0}},
 press(x,y){const i=(y*h|0)*w+(x*w|0);on=c[i]?0:1;c[i]=on;show()},move(x,y,d){if(d){c[Math.min(h-1,Math.max(0,y*h|0))*w+Math.min(w-1,Math.max(0,x*w|0))]=on;show()}},
 draw(t){if(t-last>.09||t<last){last=t;step()}show()}}},
donut(){return{draw(t){
 wipe();const cols=78,rows=26,z=new Float32Array(cols*rows),o=Array(cols*rows).fill(' '),A=t*.9,B=t*.45,cA=Math.cos(A),sA=Math.sin(A),cB=Math.cos(B),sB=Math.sin(B);
 for(let a=0;a<6.28;a+=.08)for(let b=0;b<6.28;b+=.025){const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
  const turn=(x,y,q)=>{const y1=y*cA-q*sA,z1=y*sA+q*cA;return[x*cB-y1*sB,x*sB+y1*cB,z1]};
  const [x,y,q]=turn((2+ca)*cb,sa,(2+ca)*sb),n=turn(ca*cb,sa,ca*sb),k=1/(q+6),i=Math.round(cols/2+x*k*37),j=Math.round(rows/2-y*k*22),m=j*cols+i;
  if(i>=0&&i<cols&&j>=0&&j<rows&&k>z[m]){z[m]=k;o[m]='.,-~:;=!*#$@'[Math.max(0,Math.round((n[1]*.7-n[2]*.7)*11))]}}
 g.fillStyle=rgb(pal.ink);g.font='700 14px ui-monospace,Menlo,monospace';g.textAlign='center';g.textBaseline='middle';
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const s=o[j*cols+i];if(s!==' ')g.fillText(s,(i+.5)*W/cols,(j+.5)*H/rows)}
}}},
sand(){const w=160,h=90,c=new Uint8Array(w*h),sh=Float32Array.from({length:w*h},Math.random);let mat=1,f=0;
 for(let x=40;x<120;x++)c[(60+Math.round(Math.abs(x-80)/9*-1)+4)*w+x]=3;
 const set=(x,y,m,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const X=x+i,Y=y+j;if(X>=0&&X<w&&Y>=0&&Y<h&&i*i+j*j<=r*r&&(m===3||Math.random()<.5))c[Y*w+X]=m}};
 const step=()=>{f++;for(let y=h-2;y>=0;y--)for(let n=0;n<w;n++){const x=f&1?n:w-1-n,i=y*w+x,m=c[i];if(m!==1&&m!==2)continue;
  const can=(X,Y)=>{if(X<0||X>=w)return false;const q=c[Y*w+X];return q===0||(m===1&&q===2)};
  const go=(X,Y)=>{const j=Y*w+X,q=c[j];c[j]=m;c[i]=q};const s=Math.random()<.5?1:-1;
  if(can(x,y+1))go(x,y+1);else if(can(x+s,y+1))go(x+s,y+1);else if(can(x-s,y+1))go(x-s,y+1);else if(m===2){if(can(x+s,y))go(x+s,y);else if(can(x-s,y))go(x-s,y)}}};
 return{ctl:['Sand','Water','Stone'].map((n,i)=>`<button data-m="${i+1}" class="${i?'':'on'}" aria-pressed="${!i}">${n}</button>`).join('')+'<button data-m="0">Clear</button>',
 on(k,v){if(+v)mat=+v;else c.fill(0)},drag:true,
 move(x,y,d){if(d)set(x*w|0,y*h|0,mat,mat===3?2:4)},
 draw(){if(f<700){set(80+(Math.sin(f/50)*20|0),2,f%420<260?1:2,1)}step();step();
  const S=[pal.bg,mix(pal.ink,pal.bg,.1),pal.acc,pal.mut];for(let i=0;i<w*h;i++)px(i,c[i]===1?mix(S[1],pal.bg,sh[i]*.45):S[c[i]]);blit()}}},
raster(){const z=new Float32Array(160*90),V=[],T=[];
 for(const x of[-1,1])for(const y of[-1,1])for(const q of[-1,1])V.push([x,y,q]);
 for(const [a,b,c,d] of [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])T.push([a,b,c,0],[a,c,d,0]);
 const o=V.length,r=1.75;V.push([r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]);
 for(const a of[0,1])for(const b of[2,3])for(const c of[4,5])T.push([o+a,o+b,o+c,1]);
 return{draw(t){z.fill(0);for(let i=0;i<14400;i++)px(i,pal.bg);const a=t*.6,b=t*.37;let n=0;
  const R=V.map(([x,y,q])=>{const x1=x*Math.cos(a)+q*Math.sin(a),z1=-x*Math.sin(a)+q*Math.cos(a);return[x1,y*Math.cos(b)-z1*Math.sin(b),y*Math.sin(b)+z1*Math.cos(b)]});
  const S=R.map(([x,y,q])=>[80+x/(q+5)*105,45-y/(q+5)*105,1/(q+5)]);
  for(const [i,j,k,m] of T){const A=S[i],B=S[j],C=S[k],ar=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(!ar)continue;
   const u=R[j].map((v,e)=>v-R[i][e]),v=R[k].map((q,e)=>q-R[i][e]);let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...N)*(N[2]>0?-1:1);
   const li=.18+.82*Math.max(0,(N[0]*-.4+N[1]*.6+N[2]*-.7)/l),col=mix(pal.bg,m?pal.acc:pal.ink,1-li*.8);
   const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),x1=Math.min(159,Math.ceil(Math.max(A[0],B[0],C[0]))),y0=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),y1=Math.min(89,Math.ceil(Math.max(A[1],B[1],C[1])));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const w0=((B[0]-A[0])*(y-A[1])-(B[1]-A[1])*(x-A[0]))/ar,w1=((C[0]-B[0])*(y-B[1])-(C[1]-B[1])*(x-B[0]))/ar,w2=1-w0-w1;if(w0<0||w1<0||w2<0)continue;
    const d=w1*A[2]+w2*B[2]+w0*C[2],e=y*160+x;if(d>z[e]){z[e]=d;px(e,col);n++}}}
  blit();read.textContent=`${T.length} triangles, ${n.toLocaleString('en')} pixels written this frame`}}},
trace(){const acc=new Float32Array(14400*3);let n=0;
 const S=[[0,-100.5,0,100,[.78,.78,.76],0],[-1.15,.1,.2,.6,[.95,.95,.95],1],[.15,0,0,.5,[.95,.78,.12],0],[1.25,-.1,.35,.4,[.16,.26,.95],0],[.55,-.32,-1,.18,[7,6.6,6],2]];
 const hit=(o,d)=>{let T=1e9,s=null;for(const q of S){const x=o[0]-q[0],y=o[1]-q[1],z=o[2]-q[2],b=x*d[0]+y*d[1]+z*d[2],k=b*b-(x*x+y*y+z*z-q[3]*q[3]);if(k<0)continue;const r=Math.sqrt(k);let t=-b-r;if(t<1e-3)t=-b+r;if(t>1e-3&&t<T){T=t;s=q}}return s&&[T,s]};
 const one=i=>{const x=((i%160)+Math.random()-80)/52,y=(45-(i/160|0)-Math.random())/52,yy=y-.08,l=Math.hypot(x,yy,1.55);let d=[x/l,yy/l,1.55/l],o=[0,.35,-3.6],a=1,b=1,c=1;
  for(let k=0;k<6;k++){const h=hit(o,d);if(!h){const s=.32+.4*Math.max(0,d[1]);acc[i*3]+=a*s;acc[i*3+1]+=b*s;acc[i*3+2]+=c*s*1.06;return}
   const [t,q]=h;a*=q[4][0];b*=q[4][1];c*=q[4][2];if(q[5]===2){acc[i*3]+=a;acc[i*3+1]+=b;acc[i*3+2]+=c;return}
   o=[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t];const N=[(o[0]-q[0])/q[3],(o[1]-q[1])/q[3],(o[2]-q[2])/q[3]];
   if(q[5]===1){const e=2*(d[0]*N[0]+d[1]*N[1]+d[2]*N[2]);d=[d[0]-e*N[0],d[1]-e*N[1],d[2]-e*N[2]]}
   else{const z=2*Math.random()-1,p=6.283*Math.random(),r=Math.sqrt(1-z*z);d=[N[0]+r*Math.cos(p),N[1]+r*Math.sin(p),N[2]+z];const m=Math.hypot(...d)||1;d=d.map(v=>v/m)}}};
 return{ctl:'<button data-m="0">Start again</button>',on(){n=0;acc.fill(0)},draw(){if(n<600){for(let i=0;i<14400;i++)one(i);n++}
  for(let i=0;i<14400;i++)px(i,[0,1,2].map(k=>255*Math.min(1,Math.pow(acc[i*3+k]/n,1/2.2))));blit();read.textContent=`${n} sample${n>1?'s':''} per pixel${n>=600?', finished':''}`}}},
orbit(){let dt=.05,E,L,te,tl,time;const reset=()=>{E=[1,0,0,1];L=[1,0,0,1];te=[];tl=[];time=0};reset();
 const acc=(x,y)=>{const r=Math.hypot(x,y)**3+1e-6;return[-x/r,-y/r]};
 return{ctl:'<label for="dt">Step size <input type="range" id="dt" min="0.01" max="0.3" step="0.01" value="0.05"></label>',on(k,v){dt=+v;reset()},
 draw(){for(let s=Math.max(1,Math.round(.08/dt));s--;){let [ax,ay]=acc(E[0],E[1]);E=[E[0]+E[2]*dt,E[1]+E[3]*dt,E[2]+ax*dt,E[3]+ay*dt];
   [ax,ay]=acc(L[0],L[1]);L[2]+=ax*dt/2;L[3]+=ay*dt/2;L[0]+=L[2]*dt;L[1]+=L[3]*dt;[ax,ay]=acc(L[0],L[1]);L[2]+=ax*dt/2;L[3]+=ay*dt/2;time+=dt}
  te.push([E[0],E[1]]);tl.push([L[0],L[1]]);if(te.length>1500)te.shift();if(tl.length>110)tl.shift();
  wipe();const k=62,P=p=>[W/2+p[0]*k,H/2-p[1]*k],path=(a,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();a.forEach((p,i)=>g[i?'lineTo':'moveTo'](...P(p)));g.stroke()},dot=(p,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(...P(p),r,0,7);g.fill()};
  path(te,rgb(pal.acc),3);path(tl,rgb(pal.ink),3);dot([0,0],13,rgb(pal.ink));dot(E,9,rgb(pal.acc));dot(L,9,rgb(pal.ink));
  const r=Math.hypot(E[0],E[1]);read.textContent=`Orbit ${(time/6.2832).toFixed(1)}. Euler, in blue, is ${r.toFixed(2)} out. Leapfrog, in black, is ${Math.hypot(L[0],L[1]).toFixed(2)}.`.replace('black',document.documentElement.dataset.theme==='dark'||pal.bg[0]<90?'white':'black');
  if(r>7)reset()}}},
photon(){let b=2.7,dirty=true;const shoot=b0=>{let x=-60,y=b0,vx=1,vy=0,out=[];const h2=b0*b0;const f=(x,y)=>{const r2=x*x+y*y,k=-1.5*h2/(r2*r2*Math.sqrt(r2));return[k*x,k*y]};
  for(let i=0;i<4000;i++){const r=Math.hypot(x,y);if(r<1){out.push([x,y]);return{out,cap:true}}if(r>62&&x*vx+y*vy>0)break;const d=.03*r;
   const [a1,c1]=f(x,y),[a2,c2]=f(x+d/2*vx,y+d/2*vy),[a3,c3]=f(x+d/2*(vx+d/2*a1),y+d/2*(vy+d/2*c1)),[a4,c4]=f(x+d*(vx+d/2*a2),y+d*(vy+d/2*c2));
   out.push([x,y]);x+=d*vx+d*d/6*(a1+a2+a3);y+=d*vy+d*d/6*(c1+c2+c3);vx+=d/6*(a1+2*a2+2*a3+a4);vy+=d/6*(c1+2*c2+2*c3+c4)}
  let turn=0;for(let i=2;i<out.length;i++){const p=out[i-2],q=out[i-1],r=out[i],a=Math.atan2(q[1]-p[1],q[0]-p[0]),e=Math.atan2(r[1]-q[1],r[0]-q[0]);let w=e-a;if(w>Math.PI)w-=2*Math.PI;if(w<-Math.PI)w+=2*Math.PI;turn-=w}
  return{out,cap:false,turn}};
 return{ctl:'<label for="aim">Aim <input type="range" id="aim" min="0" max="7" step="0.01" value="2.7"></label>',on(k,v){b=+v;dirty=true},still:true,
 draw(){if(!dirty)return;dirty=false;wipe();const k=24,ox=W*.52,oy=H*.56,line=(o,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();o.forEach((p,i)=>g[i?'lineTo':'moveTo'](ox+p[0]*k,oy-p[1]*k));g.stroke()};
  for(let i=-6;i<=8;i+=.5)line(shoot(i||.001).out,rgb(pal.ink,.2),1.5);const s=shoot(b||.001);line(s.out,rgb(pal.acc),4);
  g.fillStyle=rgb(pal.ink);g.beginPath();g.arc(ox,oy,k,0,7);g.fill();
  read.textContent=`Aimed ${b.toFixed(2)} from the centre: ${s.cap?'swallowed':`escapes, turned by ${(s.turn*180/Math.PI).toFixed(0)}°`}`}}},
swirl(){const N=6000,p=new Float32Array(N*2).map((_,i)=>Math.random()*(i&1?H:W));let mx=-1,my=0,first=true;
 return{drag:true,move(x,y){mx=x*W;my=y*H},leave(){mx=-1},draw(t){if(first){wipe();first=false}g.fillStyle=rgb(pal.bg,.09);g.fillRect(0,0,W,H);g.fillStyle=rgb(pal.ink,.75);
  for(let i=0;i<N;i++){let x=p[i*2],y=p[i*2+1];const a=Math.sin(x*.011+t*.25)*2.1+Math.cos(y*.015-t*.2)*2.1+Math.sin((x+y)*.006)*1.4;let vx=Math.cos(a)*1.5,vy=Math.sin(a)*1.5;
   if(mx>=0){const dx=mx-x,dy=my-y,d=Math.hypot(dx,dy)+20;if(d<150){vx+=-dy/d*3+dx/d;vy+=dx/d*3+dy/d}}
   x+=vx;y+=vy;if(x<0||x>W||y<0||y>H||Math.random()<.004){x=Math.random()*W;y=Math.random()*H}p[i*2]=x;p[i*2+1]=y;g.fillRect(x,y,1.6,1.6)}}}},
blocks(){let bw=8,X=21,Y=6,auto=true;const w=32,h=18;
 return{ctl:[4,8,16].map(n=>`<button data-m="${n}" class="${n===8?'on':''}" aria-pressed="${n===8}">${n} × ${n} block</button>`).join(''),on(k,v){bw=+v},drag:true,
 move(x,y){auto=false;X=Math.min(w-1,Math.max(0,x*w|0));Y=Math.min(h-1,Math.max(0,y*h|0))},
 draw(t){if(auto){const i=Math.floor(t*3)%(w*h);X=(i*7+21)%w;Y=(Math.floor(i/5)+6)%h}
  wipe();const s=20,bx=X/bw|0,by=Y/bw|0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const me=x===X&&y===Y,mine=(x/bw|0)===bx&&(y/bw|0)===by,odd=((x/bw|0)+(y/bw|0))&1;g.fillStyle=rgb(me?pal.acc:mine?pal.ink:mix(pal.bg,pal.ink,odd?.16:.07));g.fillRect(x*s+1,y*s+1,s-2,s-2)}
  read.textContent=`Pixel (${X}, ${Y}): blockIdx (${bx}, ${by}), threadIdx (${X%bw}, ${Y%bw})`}}},
boids(){const N=150,b=Array.from({length:N},()=>[Math.random()*W,Math.random()*H,Math.random()-.5,Math.random()-.5]);let mx=-1,my=0;
 return{drag:true,move(x,y){mx=x*W;my=y*H},leave(){mx=-1},draw(){for(const a of b){let n=0,cx=0,cy=0,vx=0,vy=0,sx=0,sy=0;for(const o of b){if(o===a)continue;const dx=o[0]-a[0],dy=o[1]-a[1],d=dx*dx+dy*dy;if(d<3000){n++;cx+=dx;cy+=dy;vx+=o[2];vy+=o[3];if(d<260){sx-=dx;sy-=dy}}}
   if(n){a[2]+=cx/n*.0012+(vx/n-a[2])*.05+sx*.005;a[3]+=cy/n*.0012+(vy/n-a[3])*.05+sy*.005}
   if(mx>=0){const dx=a[0]-mx,dy=a[1]-my,d=Math.hypot(dx,dy)+1;if(d<90){a[2]+=dx/d*.3;a[3]+=dy/d*.3}}
   if(a[0]<50)a[2]+=.07;if(a[0]>W-50)a[2]-=.07;if(a[1]<45)a[3]+=.07;if(a[1]>H-45)a[3]-=.07;const s=Math.hypot(a[2],a[3])||1,k=Math.min(2.8,Math.max(1.6,s))/s;a[2]*=k;a[3]*=k;a[0]+=a[2];a[1]+=a[3]}
  wipe();b.forEach((a,i)=>{const s=Math.hypot(a[2],a[3]),x=a[2]/s,y=a[3]/s;g.fillStyle=rgb(i%25?pal.ink:pal.acc);g.beginPath();g.moveTo(a[0]+x*9,a[1]+y*9);g.lineTo(a[0]-x*5-y*4,a[1]-y*5+x*4);g.lineTo(a[0]-x*5+y*4,a[1]-y*5-x*4);g.fill()})}}}
};
let cur=null,key='',on=true,play=!calm,clock=1.2,lastT=0,down=false;
const PAUSE=()=>`<button data-p aria-pressed="${!play}">${play?'Pause':'Play'}</button>`;
const show=k=>{key=k;cur=D[k]();read.textContent='';clock=1.2;ctl.innerHTML=(cur.ctl||'')+(cur.still?'':PAUSE());cv.style.touchAction=k==='sand'?'none':'pan-y';for(let i=play||cur.still?1:60;i--;)cur.draw(clock+=play?0:.02)};
ctl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('p' in b.dataset){play=!play;b.textContent=play?'Pause':'Play';b.setAttribute('aria-pressed',!play);return}
 if(b.hasAttribute('aria-pressed'))ctl.querySelectorAll('[data-m][aria-pressed]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cur.on('m',b.dataset.m);cur.draw(clock)});
ctl.addEventListener('input',e=>{cur.on(e.target.id,e.target.value);cur.draw(clock)});
const at=e=>{const r=cv.getBoundingClientRect();cur.move?.((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,down);if(!play&&!cur.still)cur.draw(clock)};
cv.addEventListener('pointerdown',e=>{down=true;if(cur.press){const r=cv.getBoundingClientRect();cur.press((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}else at(e)});cv.addEventListener('pointermove',at);const up=()=>{down=false};addEventListener('pointerup',up);ends.push(()=>removeEventListener('pointerup',up));cv.addEventListener('pointerleave',()=>cur.leave?.());
const seen=new IntersectionObserver(e=>{on=e[0].isIntersecting});seen.observe(cv);ends.push(()=>seen.disconnect());
const loop=t=>{if(dead)return;const d=Math.min(.05,(t-lastT)/1000);if(t-lastT>15){lastT=t;if(cur&&on&&play&&!cur.still)cur.draw(clock+=d)}requestAnimationFrame(loop)};requestAnimationFrame(loop);
repal();
try{hero()}catch(e){console.warn('hero',e)}
return{show,destroy(){dead=true;ends.forEach(f=>f())}};
}
