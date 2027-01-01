/* Piel por capas en 3D. Esquema educativo, sin escala real. */
window.Piel3D=(()=>{
const T=THREE,W=6,Z=3.4,TONO=['#f6dccb','#efcdb4','#dfb08e','#c48e68','#8f5f42','#5d3b2a'],FR=Z/2;
const box=document.createElement('div');box.style.cssText='position:absolute;inset:0';
const R=new T.WebGLRenderer({antialias:true,alpha:true}),cv=R.domElement;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
cv.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;border-radius:14px';cv.tabIndex=0;cv.setAttribute('role','img');
const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,60),G=new T.Group();sc.add(G);
sc.add(new T.HemisphereLight('#fff6ee','#c9a08c',2.1));const sun=new T.DirectionalLight('#fff3e2',2.2);sun.position.set(-3.5,6,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sun.shadow.bias=-.002;sc.add(sun);
const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.72,...o});
let st={},rx=.32,ry=-.42,px=-.2,L=[],raf=0,anim=0;
const top=x=>.05*Math.sin(x*2.1)+.02*Math.sin(x*5.3),jun=(x,e)=>-e+.11*Math.sin(x*5.2)+.04*Math.sin(x*9),low=x=>-2.45+.1*Math.sin(x*2.4+1);
function slab(a,b,mat){const s=new T.Shape(),n=90;for(let i=0;i<=n;i++){const x=-W/2+W*i/n;i?s.lineTo(x,a(x)):s.moveTo(x,a(x))}for(let i=n;i>=0;i--){const x=-W/2+W*i/n;s.lineTo(x,b(x))}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:Z,bevelEnabled:false}),mat);m.position.z=-FR;m.receiveShadow=true;m.castShadow=true;return m}
const tube=(p,r,mat)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),40,r,10),mat);
const skin=new T.Group(),dots=new T.Group(),line=new T.Group(),nd=new T.Group();G.add(skin,dots,line,nd);
const rnd=i=>{const x=Math.sin(i*127.1)*43758.5;return x-Math.floor(x)};
function clear(g){g.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});g.clear()}
function build(){clear(skin);const e=st.piel==='fina'?.34:.55,c=TONO[st.tono-1];
skin.add(slab(top,x=>jun(x,e),M(c)));skin.add(slab(x=>jun(x,e),low,M('#e8a594')));skin.add(slab(low,()=>-3.35,M('#f0cd84')));
for(let i=0;i<30;i++){const m=new T.Mesh(new T.SphereGeometry(.17+rnd(i)*.09,18,14),M(i%2?'#f7dc9c':'#ecc272'));m.position.set(-2.75+(i%15)*.393,-2.78-(i>14?.36:0)+rnd(i+9)*.05,FR-.06);m.scale.z=.5;skin.add(m)}
const art=M('#c33d3a',{roughness:.45}),ven=M('#5b6fa8',{roughness:.45}),col=M('#f6c9ba');
skin.add(tube([[-3,-2.05,FR],[-1.6,-1.9,FR+.02],[0,-2.1,FR+.02],[1.6,-1.92,FR+.02],[3,-2.06,FR]],.06,art),tube([[-3,-2.24,FR],[-1.3,-2.15,FR+.02],[.6,-2.27,FR+.02],[3,-2.18,FR]],.07,ven));
for(let i=0;i<7;i++){const x=-2.55+i*.85;skin.add(tube([[x,-1.98,FR],[x+.1,-1.5,FR+.01],[x-.04,-e-.24,FR+.01],[x+.1,-e-.17,FR+.01],[x+.17,-1.45,FR+.01]],.02,art))}
for(let i=0;i<26;i++){const x=-2.8+rnd(i)*5.2,y=-e-.45-rnd(i+40)*1.25;skin.add(tube([[x,y,FR],[x+.22,y+.05,FR+.005],[x+.45,y-.02,FR]],.011,col))}
const hr=M('#3a261d',{roughness:.5});for(let i=0;i<22;i++){const x=-2.6+rnd(i+3)*4.9,z=-FR+.3+rnd(i+70)*(Z-1.5),y=top(x);skin.add(Object.assign(tube([[x,y-.1,z],[x+.16,y+.3,z],[x+.5,y+.52+rnd(i)*.15,z+.03]],.022,hr),{castShadow:true}))}
}
const tip=()=>-st.d/100*2.7,zone=()=>{const e=st.piel==='fina'?.34:.55,y=-tip();return y<e+.08?'sup':y<=e+(st.piel==='fina'?.45:.68)?'ok':'prof'};
function pig(){clear(dots);clear(line);const z=zone(),h=st.heal,y=tip(),cols=h?{sup:'#9a6b4f',ok:'#6b432f',prof:'#5d6b7b'}[z]:'#3d2116',mat=M(cols,{roughness:.4}),off=OFF[st.ag],spread=h&&z==='prof'?1.9:1;
const X=[];for(let i=0;i<17;i++)X.push(-2.2+i*.275);
X.forEach((x,i)=>{if(anim&&x>px+.05)return;if(h&&z==='sup'&&i%6)return;off.forEach(([a,b],k)=>{for(let q=0;q<3;q++){const s=new T.Mesh(new T.SphereGeometry(.052*(q?.75:1)*(h&&z==='prof'?1.35:1),12,10),mat);s.position.set(x+a*.8+(rnd(i*9+q+k)-.5)*.15*spread,y+.03+(rnd(i*5+q*3+k)-.35)*.16*spread,FR+.01+b*.2+(rnd(i+q)-.5)*.05);dots.add(s)}
const o=h?{sup:.35,ok:.72,prof:.8}[z]:1,w=h&&z==='prof'?.2:.1,t=new T.Mesh(new T.SphereGeometry(w,12,8),new T.MeshStandardMaterial({color:cols,transparent:true,opacity:o,roughness:.8,depthWrite:false}));t.scale.set(1.9,.16,.75);t.position.set(x+a*.8,top(x)+.012,FR-.14+b);line.add(t)})})}
const OFF={'1RL':[[0,0]],'3RL':[[-.07,0],[.07,0],[0,-.1]],'3RS':[[-.24,0],[.24,0],[0,-.3]]};
function needle(){clear(nd);const s=M('#c9ced6',{metalness:.25,roughness:.3}),b=M('#c99a4e',{metalness:.15,roughness:.4});OFF[st.ag].forEach(([a,z])=>{const c=new T.Mesh(new T.ConeGeometry(.055,.62,18),s);c.rotation.x=Math.PI;c.position.set(a,.31,z);const r=new T.Mesh(new T.CylinderGeometry(.055,.055,1.7,18),s);r.position.set(a,1.47,z);nd.add(c,r)});const k=new T.Mesh(new T.CylinderGeometry(.42,.3,.8,28),b);k.position.set(0,2.6,-.08);nd.add(k);nd.traverse(o=>o.castShadow=true)}
function draw(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h||!box.isConnected)return;const q=R.getSize(new T.Vector2());if(q.x!==w||q.y!==h){R.setSize(w,h,false);cam.aspect=w/h}
const d=w/h<1.25?14.6/Math.max(.7,Math.min(1,w/h)):15.4;cam.position.set(0,-.1,d);cam.lookAt(0,-.55,0);cam.updateProjectionMatrix();G.rotation.set(rx,ry,0);G.updateMatrixWorld();R.render(sc,cam);
const e=st.piel==='fina'?.34:.55;[[-e/2],[-(e+2.45)/2],[-2.95]].forEach(([y],i)=>{const v=new T.Vector3(W/2,y,FR).applyMatrix4(G.matrixWorld).project(cam),l=L[i];l.style.left=Math.max(4,Math.min(w-l.offsetWidth-4,(v.x+1)/2*w+6))+'px';l.style.top=(1-v.y)/2*h-l.offsetHeight/2+'px'})}
const ask=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
function place(j=0){nd.position.set(px,tip()+j,FR+.02)}
['Epidermis','Dermis','Grasa'].forEach(t=>{const l=document.createElement('span');l.textContent=t;l.style.cssText='position:absolute;pointer-events:none;background:#fffdfaee;color:#3a2a23;font-size:13px;font-weight:600;border-radius:6px;padding:2px 8px';L.push(l)});
box.append(cv,...L);new ResizeObserver(ask).observe(box);
let g=null;const turn=(a,b)=>{ry=Math.max(-1.05,Math.min(1.05,ry+a));rx=Math.max(.02,Math.min(1.1,rx+b));ask()};
cv.addEventListener('pointerdown',e=>{g=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!g)return;turn((e.clientX-g[0])*.008,(e.clientY-g[1])*.006);g=[e.clientX,e.clientY]});for(const k of['pointerup','pointercancel'])cv.addEventListener(k,()=>g=null);
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(k){e.preventDefault();turn(...k)}});
return{zone:()=>zone(),set(n){const o=st;st={...n};if(o.piel!==st.piel||o.tono!==st.tono)build();if(o.ag!==st.ag)needle();pig();place();cv.setAttribute('aria-label','Corte de piel en 3D con la aguja '+{sup:'muy superficial',ok:'en la dermis superior',prof:'muy profunda'}[zone()]+'. Se gira arrastrando o con las flechas.');ask()},
mount(el){if(box.parentNode!==el)el.replaceChildren(box);ask()},
play(){if(anim)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now();anim=1;let last=-9;const f=t=>{const k=Math.min(1,(t-t0)/3600);px=-2.2+k*4.4;place(Math.abs(Math.sin(t*.02))*(.5-tip()*.9));if(px-last>.2||k===1){last=px;if(k===1){anim=0;px=-.2;place()}pig()}draw();if(k<1&&box.isConnected)requestAnimationFrame(f);else{anim=0;px=-.2;place();pig();ask()}};requestAnimationFrame(f)}}
})();
