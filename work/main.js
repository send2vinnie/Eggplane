import {TessellateModifier} from 'three/examples/jsm/modifiers/TessellateModifier.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
const data=`F-15|Eagle|Air superiority fighter|USA|8595ab|da3038|JASDF
F-14|Tomcat|Carrier interceptor|USA|d1d4d8|ffbe13|202
F-16|Fighting Falcon|Multirole fighter|USA|737e90|e9ad35|WW
F/A-18|Hornet|Carrier fighter|USA|8296ab|254979|01
F-4|Phantom II|Carrier fighter|USA|e2e1db|c72b28|100
Space|Shuttle|Orbital spacecraft|USA|eeeeea|161c27|NASA
P-51|Mustang|Long-range fighter|USA|c3cbd5|143d91|PZ
A6M|Zero|Carrier fighter|Japan|344d40|efac19|61
P-40|Warhawk|Fighter aircraft|USA|615c45|c32b28|18
P-47|Thunderbolt|Fighter-bomber|USA|b5bac4|ffbf05|42
Fw 190A|Würger|Fighter aircraft|Germany|818b8b|f4a719|7
F4U|Corsair|Carrier fighter|USA|223750|ffc314|167
T-4|Blue Impulse|Aerobatic trainer|Japan|fafaf7|1667a5|805
F-16|Thunderbirds|Aerobatic jet|USA|ffffff|d12938|1
F/A-18|Blue Angels|Aerobatic jet|USA|142c59|ffba16|1
F-86|Sabre|Aerobatic jet|USA|d6dae0|1e65a2|966
F-22|Raptor|Stealth fighter|USA|939ea5|4b5561|FF
SR-71|Blackbird|Reconnaissance aircraft|USA|272935|e94336|U.S. AIR FORCE
AV-8|Harrier|V/STOL attack aircraft|UK|75818a|cb3535|12
A-6|Intruder|Carrier attack aircraft|USA|c1c5c5|f9c32b|515
Su-33|Flanker D|Carrier fighter|Russia|77a8c6|305685|80
MiG-15|Fagot|Jet fighter|USSR|c8cdd4|bc202b|15
Hughes|500|Light helicopter|USA|716955|efac31|ARMY
Hughes|300|Light helicopter|USA|c7232e|f4f2ea|H
MV-22|Osprey|Tiltrotor transport|USA|88929c|b52932|00
P-38|Lightning|Twin-boom fighter|USA|c7cbd1|e2ae27|77
F-2|Viper Zero|Multirole fighter|Japan|38618a|173558|501
TBF/TBM|Avenger|Torpedo bomber|USA|586e82|eeeedd|8`.split('\n').map(x=>x.split('|'))
const $=s=>document.querySelector(s),pi=Math.PI,B=0x18202a,W=0xfafafa,R=0xc21c26,Y=0xffbe16,S=0xc3cad1
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.05,100)
document.body.prepend(renderer.domElement)
scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture
scene.environmentIntensity=.69;renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=1.01
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
// Painted plastic gets a thin clear coat like a finished kit; bare metal stays a plain PBR surface.
const mat=(color,metalness=.12,roughness=.38)=>metalness<.5?new T.MeshPhysicalMaterial({color,metalness,roughness:Math.min(.6,roughness*1.08),clearcoat:.42,clearcoatRoughness:.22}):new T.MeshStandardMaterial({color,metalness,roughness})
// Part tags (canopy, intake, wing, htail, fin, nozzle) let the silhouette tools measure each part on its own.
let PART=''
const part=(o,name)=>(o.userData.part=name,o)
function mesh(p,g,c,x,y,z){let m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);if(PART)m.userData.part=PART;p.add(m);return m}
function ball(p,c,x,y,z,a,b=a,d=a){let m=mesh(p,new T.SphereGeometry(1,40,28),c,x,y,z);m.scale.set(a,b,d);return m}
function box(p,c,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z)}
function cyl(p,c,x,y,z,r,h,a='y',r2=r){let m=mesh(p,new T.CylinderGeometry(r,r2,h,48),c,x,y,z);if(a=='x')m.rotation.z=pi/2;if(a=='z')m.rotation.x=pi/2;return m}
function rod(p,c,a,b,r){let v=new T.Vector3(...a),u=new T.Vector3(...b),m=cyl(p,c,...v.clone().lerp(u,.5).toArray(),r,v.distanceTo(u));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return m}
// Thin plates (wings, fins, flaps, fairings) are built as curved sheet: the outline is inset in
// rings and the thickness follows an elliptical nose, so every edge rolls over like formed metal.
// Horizontal plates keep most of the upper skin height so wing decals stay seated; the lower
// skin carries the deeper curl, like a cambered airfoil.
function sheet(pts,h,upper=.5,lower=.5,crown=.4,grow=0){
 let q=pts.filter((v,k)=>{const w=pts[(k+1)%pts.length];return Math.hypot(v[0]-w[0],v[1]-w[1])>1e-4})
 const n=q.length;if(n<3)return null
 let area=0;for(let k=0;k<n;k++){const a=q[k],b=q[(k+1)%n];area+=a[0]*b[1]-b[0]*a[1]}
 const sgn=Math.sign(area)
 const inset=d=>q.map((v,k)=>{
  const a=q[(k-1+n)%n],b=q[(k+1)%n]
  let e1=[v[0]-a[0],v[1]-a[1]],e2=[b[0]-v[0],b[1]-v[1]],l1=Math.hypot(...e1),l2=Math.hypot(...e2)
  let n1=[-e1[1]/l1*sgn,e1[0]/l1*sgn],n2=[-e2[1]/l2*sgn,e2[0]/l2*sgn],m=[n1[0]+n2[0],n1[1]+n2[1]],lm=Math.hypot(...m)
  if(lm<1e-3)return null
  const c=Math.max(.35,(m[0]*n1[0]+m[1]*n1[1])/lm);return [v[0]+m[0]/lm*d/c,v[1]+m[1]/lm*d/c]})
 // Match the envelope of the old bevelled extrusion so decals and pylons keep their seats.
 if(grow){const g2=inset(-grow);if(!g2.some(v=>!v)){q=g2;area=0;for(let k=0;k<n;k++){const a=q[k],b=q[(k+1)%n];area+=a[0]*b[1]-b[0]*a[1]}}}
 const ok=(ring,d)=>{if(ring.some(v=>!v))return false;let a=0;for(let k=0;k<n;k++){const u=ring[k],w=ring[(k+1)%n];a+=u[0]*w[1]-w[0]*u[1]}
  if(Math.sign(a)!==sgn||Math.abs(a)<Math.abs(area)*.25)return false
  for(let k=0;k<n;k++){const u=ring[k],v=q[k],a2=q[(k+1)%n],e=[a2[0]-v[0],a2[1]-v[1]];if(((u[0]-v[0])*e[1]-(u[1]-v[1])*e[0])*sgn>1e-6)return false}
  return true}
 let R=Math.min(.065,h*1.05),E=5,rings,ds
 for(;R>.008;R*=.6){rings=[];ds=[];let good=true;for(let k=0;k<=E;k++){const r=inset(R*k/E);if(k&&!ok(r,R*k/E)){good=false;break}rings.push(r);ds.push(R*k/E)}if(good)break;rings=null}
 if(!rings)return null
 // Deeper rings give the skin interior vertices so it can crown like a cambered panel.
 for(let j=1;j<=8;j++){const d=R*(1+.7*j),r=inset(d);if(!ok(r,d))break;rings.push(r);ds.push(d)}
 const K=rings.length-1
 const pos=[],idx=[],uv=[],half=h/2
 const lift=(k,z)=>k<=E?half*Math.max(z<0?upper:lower,Math.sqrt(1-(1-k/E)**2)):half*(1+(z<0?crown:crown*.3)*(1-Math.exp(-(ds[k]-R)/(2.2*R))))
 for(let k=0;k<=K;k++)for(const z of [1,-1])for(const v of rings[k]){pos.push(v[0],v[1],z*lift(k,z));uv.push(v[0],v[1])}
 const at=(k,z,j)=>(k*2+(z>0?0:1))*n+(j%n)
 for(let k=0;k<K;k++)for(let j=0;j<n;j++){
  for(const z of [1,-1]){const a=at(k,z,j),b=at(k,z,j+1),c=at(k+1,z,j+1),d=at(k+1,z,j)
   if(z*sgn>0)idx.push(a,b,c,a,c,d);else idx.push(a,c,b,a,d,c)}}
 for(let j=0;j<n;j++){const a=at(0,1,j),b=at(0,1,j+1),c=at(0,-1,j+1),d=at(0,-1,j);if(sgn>0)idx.push(a,d,c,a,c,b);else idx.push(a,c,d,a,b,c)}
 const tri=T.ShapeUtils.triangulateShape(rings[K].map(v=>new T.Vector2(...v)),[])
 for(const [a,b,c] of tri){
  const A=T.ShapeUtils.isClockWise([new T.Vector2(...rings[K][a]),new T.Vector2(...rings[K][b]),new T.Vector2(...rings[K][c])])
  const top=A?[a,c,b]:[a,b,c],bot=A?[a,b,c]:[a,c,b]
  idx.push(...top.map(j=>at(K,1,j)),...bot.map(j=>at(K,-1,j)))}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g
}
function poly(p,c,pts,h,vertical=false){let g=h>=.012&&h<=.12?sheet(pts,h+.04,...(vertical?[.42,.42,.28]:[.55,.12,.42]),.018):null
if(!g){let sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z)));g=new T.ExtrudeGeometry(sh,{depth:h,bevelSize:.018,bevelThickness:.02,bevelSegments:3});g.translate(0,0,-h/2)}
let m=mesh(p,g,c,0,0,0);if(!vertical)m.rotation.x=pi/2;return m}
function paint(draw,w=1024,h=512){let el=document.createElement('canvas');el.width=w;el.height=h;draw(el.getContext('2d'),w,h);let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function label(p,txt,x,y,z,w,h,col='#151e28',angle=0,font='900 180px Arial'){let map=paint((c,a,b)=>{c.fillStyle=col;c.textAlign='center';c.font=font;c.translate(a/2,0);c.scale(a/c.measureText(txt).width,1);c.fillText(txt,0,164)},512,200)
let m=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-3}),x,y,z);m.rotation.y=angle;m.userData.label=1
return onto(m,'back','skin',-.0006,.15)}  // printed like a kit decal: it lies on whatever skin is under it
// Markings the kit paints straight onto a part go into that part's own skin, drawn in its outline (UV) space,
// so a band wraps the rolled edge like masked paint: nothing to float, overhang or z-fight. draw(c,ink) gets a
// canvas in part units; ink(col) gives the paint colour on the colour pass and black on the metalness pass.
function paintOn(m,[u0,v0,u1,v1],draw,px=512){
 const W=u1-u0,H=v1-v0,[cw,ch]=Array.isArray(px)?px:[px,Math.max(64,Math.round(px*H/W))],base=m.material
 const pass=(fill,ink,srgb)=>{const el=document.createElement('canvas');el.width=cw;el.height=ch;const c=el.getContext('2d')
  c.fillStyle=fill;c.fillRect(0,0,cw,ch);c.setTransform(cw/W,0,0,-ch/H,-u0*cw/W,v1*ch/H);draw(c,ink)
  const t=new T.CanvasTexture(el);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.repeat.set(1/W,1/H);t.offset.set(-u0/W,-v0/H);return t}
 const mt=base.clone();mt.color.set(0xffffff);mt.map=pass('#'+base.color.getHexString(),c=>c,true)
 if(base.metalness>0)mt.metalnessMap=pass('#fff',()=>'#000',false)
 m.material=mt;return m}
function loop(p,c,pts,r){
 const curve=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),tube=new T.TubeGeometry(curve,48,r,8),a=curve.getPoint(0),b=curve.getPoint(1)
 if(a.distanceTo(b)<r*.5)return mesh(p,tube,c,0,0,0)
 // an open frame, rail or wire ends in a rounded cap like a solid rod, not a hollow pipe end
 const caps=[a,b].map(q=>new T.SphereGeometry(r,12,8).translate(q.x,q.y,q.z)),g=mergeGeometries([tube,...caps]);tube.dispose();caps.forEach(x=>x.dispose())
 return mesh(p,g,c,0,0,0)}
const sides=[-1,1]
function badge(p,i,x,y,z,size,s,top=false){
 // A national insignia is a printed decal: thin films stacked a hair apart, bedded on the skin as one piece.
 // it starts a little outside the skin and is carried in until it lies on it
 let g=group(p,x,top?y+.03:y,top?z:z+.03*s);if(top)g.rotation.x=-pi/2;else if(s<0)g.rotation.y=pi
 onto(g,top?[0,-1,0]:[0,0,-s],'skin',-.001,.13)
 let jp=[1,8,13,16,27].includes(i),ru=[21,22].includes(i)
 const film=(c,pts,dz)=>mesh(g,new T.ExtrudeGeometry(new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b))),{depth:.0012,bevelEnabled:false}),c,0,0,dz)
 const disc=r=>Array.from({length:48},(_,k)=>[r*Math.cos(2*pi*k/48),r*Math.sin(2*pi*k/48)]),rect=(w,h)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]
 if(!jp&&!ru){film(W,rect(size*3,size*.63),0);film(0x172d50,rect(size*3.1,size*.15),.0015)}
 film(W,disc(size),.003);film(jp?R:ru?W:0x172d50,disc(size*.93),.0045)
 if(!jp)film(ru?R:W,Array.from({length:10},(_,n)=>[size*.9*Math.sin(n*pi/5)*(n%2?.37:1),size*.9*Math.cos(n*pi/5)*(n%2?.37:1)]),.006)
}
// Shape knobs measured against the kit photos (README, "Silhouette fit"): per factory, with
// per-edition entries such as "23/SP386" taking precedence over the factory entry.
// PART_RESIDUALS
const KNOB={
 '23/':{rot:0.58},
 '23/SP386':{rot:0.46},
 '23/SP423':{rot:0.54},
 '23':{storeL:1.3,storeX:0.24,cap:1.05,tilt:0.153,boomR:1.42},
 '24/':{rot:0.07},
 '24/SP396':{rot:0.113},
 '24':{pod:1.12,podX:0.22,podY:-0.165,tilt:0.111,ax:1.12,az:0.82,egg:0.2,podTilt:0.36},
 '26':{pod:1.025,podX:-0.388,podY:-0.225,canopyY:-0.022,canopyL:0.9,canopyH:0.875,canopyS:0.95,wingX:-0.03,wingL:0.862,wingS:1.025,htailX:0.03,htailL:0.887},
 '1':{bow:-1.671,stern:-0.487,beam:0.365,peak:1.249,rise:0.625,aft:0.84,inX:-0.45,inRake:-0.199,inH:0.94,inW:0.94,finX:-0.02,finL:0.8,finH:0.988,wingX:-0.13,nozzleX:-0.04},
 '5':{bow:-1.298,stern:0.21,beam:0.462,peak:1.334,rise:0.65,aft:0.705,inX:0.025,inY:0.04,inRake:-0.036,finX:-0.06,finL:1.137,finH:0.85,wingX:-0.1,wingL:0.975,wingS:1.075,nozzleX:-0.465,nozzleL:0.95,nozzleH:1.05},
 '13':{cx:0.04,cy:0.075,ch:0.95,cw:0.838,finX:-0.03,finL:0.988,finH:1.012,wingX:-0.01,wingL:1.05,htailX:0.01,htailL:1.15},
 '16':{finX:0.04,finL:1.05,finH:1.1,wingX:-0.08,wingL:0.95,noseX:-0.04,inS:1.08,lipT:0.035,cl:0.9,cx:0.02,ch:1.04,inY:-0.02},
 '17':{cx:-0.12,cl:0.85,cy:0.075,ch:0.95,cw:0.787,back:0.75,backY:-0.12,backX:0.27,inX:0.03,inRake:0.06,finX:0.12,finL:1.1,finH:1.1,htailL:0.95,htailS:0.825,nozzleX:-0.08,nozzleH:1.05,pilotS:0.92,inY:0.08},
 '18':{finX:0.19,finL:0.95,finH:0.937,nozzleX:-0.12,nozzleL:0.962,nozzleH:1.25},
 '21':{cx:-0.18,cl:0.8,cy:-0.045,ch:0.95,cw:0.85,back:0.8,backY:-0.16,backX:0.3,inRake:0.01,finX:0.04,finL:1.012,wingX:0.18,wingL:1.025,wingS:0.95,htailX:-0.08,htailL:1.05,htailS:1.175,nozzleX:0.18,nozzleL:0.95,pilotS:0.95},
 '6':{finX:-0.05,finL:1.087,finH:0.988},
 '19':{cl:0.862,cy:-0.06,ch:0.95,cw:1.05,intakeX:-0.04,intakeY:-0.03,intakeH:1.25,intakeS:1.05,finX:-0.12,finH:1.05,wingX:-0.16,wingL:0.85,wingS:0.95},
 '25':{finX:0.16,finL:0.975,finH:1.313},
 '22':{cx:-0.08,cw:1.05,inS:1.05,inY:-0.08,finX:0.08,finL:1.05,wingX:-0.04,htailX:0.04,htailL:1.2,htailS:1.113},
 '7':{canopyX:0.09,canopyY:0.03,canopyL:0.837,canopyS:0.95,finX:0.04,finH:1.063,wingX:-0.01,wingL:1.012,wingS:0.887},
 '8':{canopyX:0.08,canopyY:0.06,canopyL:1.1,finX:0.04,finH:0.95,wingX:-0.08,wingL:0.9,htailL:1.1},
 '9':{canopyX:0.12,canopyY:-0.015,canopyH:0.95,canopyS:0.9,finX:0.08,finL:0.875,finH:0.8,wingX:-0.06,wingL:0.925,wingS:1.025,htailX:0.02,htailL:1.05,htailS:0.975},
 '10':{canopyX:-0.16,canopyL:1.05,canopyH:1.05,canopyS:0.8,finX:0.04,finL:1.1,finH:1.012,wingX:-0.06,wingL:1.15,wingS:0.95},
 '11':{canopyX:0.04,canopyY:0.06,canopyL:1.05,canopyH:1.05,finX:0.08,finL:1.15,finH:0.925,wingX:0.08,wingL:1.15,wingS:1.1,htailL:0.95,htailS:0.8},
 '28':{canopyY:0.015,canopyL:0.962,canopyS:0.925,finX:0.18,finL:0.938,finH:1.15,wingX:-0.05,wingL:0.938,wingS:1.05},
 '12':{canopyX:0.12,canopyY:-0.03,canopyL:1.1,canopyH:1.05,canopyS:0.85,finX:0.01,finL:0.988,wingX:-0.07,wingL:1.125,wingS:1.05},
 '2':{bow:-1.769,stern:-0.589,beam:0.407,peak:1.218,rise:0.85,aft:0.78,inX:-0.465,inRake:-0.167,finL:0.762,finH:1.05,wingX:0.08,wingL:1.075},
 '15':{bow:-1.432,stern:-0.365,beam:0.345,peak:1.413,rise:0.9,aft:0.66,inX:0.06,inY:-0.06,inRake:-0.016,inH:0.94,inW:1.06,finX:-0.16,finL:1.025},
 '4':{bow:-1.432,stern:-0.365,beam:0.345,peak:1.413,rise:0.9,aft:0.66,inX:0.06,inY:-0.06,inRake:-0.016,inH:0.94,inW:1.06,finX:-0.16,finL:1.025},
 '60503':{finX:0.12,finH:1.088,engineX:0.06,engineL:1.05,engineH:1.012},
 '60504':{finX:0.08,finL:1.012,finH:1.05,engineX:0.04,engineL:1.063,engineH:1.012},
 '60507':{engineL:0.887,engineH:1.063},
 '65789':{canopyX:-0.02,canopyY:0.015,canopyL:0.95,canopyH:1.05,canopyS:0.975,finX:0.04,finL:1.125,finH:1.1,wingX:-0.04,wingS:1.05},
 '65791':{canopyY:0.03,canopyS:0.85,finX:0.04,finL:0.95,finH:0.975,wingX:0.06,wingL:0.85,wingS:0.9},
 '65796':{canopyX:-0.04,canopyY:0.03,canopyL:0.95,finX:0.04,finL:1.15,finH:1.05,wingX:0.04},
 '65825':{canopyX:0.02,canopyY:-0.06,canopyL:1.025,canopyH:1.05,canopyS:1.125},
 '65847':{canopyX:-0.01,canopyY:-0.03,canopyH:1.1,canopyS:0.8,finL:1.05,finH:1.1},
 '65872':{canopyX:-0.04,canopyY:0.075,canopyL:0.975,finX:0.08,finL:1.1},
 '65876':{canopyY:0.03,canopyS:0.95,wingS:1.063},
 '65899':{canopyX:-0.03,canopyY:0.007,canopyL:0.95,canopyS:0.825,finX:-0.04,finL:1.05},
 '27':{bow:-1.38,stern:0.24,beam:0.442,peak:1.384,rise:0.65,aft:0.72,finX:-0.04,finL:1.012,finH:1.1,wingS:1.063,htailS:0.938,nozzleX:-0.05,nozzleH:0.887},
 '3':{bow:-1.39,stern:0.21,beam:0.45,peak:1.497,rise:0.9,finL:1.063,finH:1.213,htailL:1.012,htailS:1.05},
 '14':{bow:-1.39,stern:0.21,beam:0.45,peak:1.497,rise:0.9,finL:1.063,finH:1.213,htailL:1.012,htailS:1.05}
}
const knob=(i,ed,name,d)=>KNOB[i+'/'+ed]?.[name]??KNOB[i]?.[name]??d
// SHARED_PARTS
function build(i,edition=''){
const K=(name,d)=>knob(i,edition,name,d)
let p=group(scene),[name,sub,type,nation,base,accent,code]=data[i-1]||data[5],C=parseInt(base,16),A=parseInt(accent,16),silver=[7,10,16,22,26].includes(i),body=mat(C,silver?.59:.22,.33),trim=mat(A,.25,.3),steel=mat(S,.75,.28),dark=mat(B,.5),glass=new T.MeshPhysicalMaterial({color:0x456585,transparent:true,opacity:.45,metalness:.38,roughness:.11,clearcoat:1,depthWrite:false}),is=(...a)=>a.includes(i),prop=is(7,8,9,10,11,12,28),heli=is(23,24),jet=!prop&&!heli&&!is(6,25,26),twin=is(1,2,4,15,17,18,21,25,26),rad=is(8,10,11,12,28),low=is(3,14,27),nose=rad?-1.22:prop?-1.65:heli?-1.12:is(16,22)?-1.5:is(18,21)?-2.12:-1.85
// AIRCRAFT_GROUPS
throw new Error("Missing TH"+i)
}
// Proportions fitted to the kit photos by silhouette matching (see README, "Silhouette fit").
// Factors per factory: nose, tail, upper, lower, width, span, canopy, fin.
const FIT={
 1:[1.04,0.96,1,1.08,1,0.98,1,0.98],
 2:[1.08,1,1,0.92,1.08,0.957,1,1],
 3:[1.04,0.92,1.02,0.98,1,0.96,1,1],
 4:[0.902,1,1.08,1,1,1,1,1],
 5:[0.883,1,1,1,1,1.08,1,0.98],
 6:[0.902,1,1,1,1,1.02,1.08,0.98],
 7:[1,1,1,1.08,0.92,1,0.96,1],
 8:[1.08,1,0.92,0.92,1.04,1,1,1],
 9:[1.058,1.102,0.98,1,0.98,1.08,1,1],
 10:[0.98,1.016,1,0.92,1,1,1,1],
 11:[1.04,1.08,0.98,0.92,1.04,1.02,1,1],
 12:[1.08,0.96,0.901,1,1.037,1.04,1,1],
 13:[1,1,1,1.058,1,1,1,1],
 15:[1,0.96,1.04,1.04,1,0.979,1,1.02],
 16:[0.98,0.957,1.04,0.96,1,0.92,1,1.04],
 17:[1.019,0.96,1,1.04,1,1,1,1],
 18:[1.037,1.166,0.96,0.902,1.04,0.96,1,1],
 19:[1,1,1.08,1.04,1.04,1,1,1],
 20:[1,1,1.08,0.92,1.08,1,1,1],
 21:[1,1,0.92,1,1.04,1,1,1],
 22:[1.101,1.04,1,1,1,1,1,1],
 25:[0.938,1.166,1,0.96,0.92,1.019,1,1.04],
 27:[1,0.92,1,1.04,1,0.96,1,1],
 28:[1.04,0.96,1,0.96,1,1,1,1.04],
 60504:[1.019,1,1.058,1,1,1,1,1],
 60507:[1,1.02,0.92,1.08,1,0.98,1,1],
 64702:[0.92,1,1.02,1.123,0.98,1,1,0.98],
 65789:[0.92,0.938,1.166,1.02,1,1,1,1],
 65791:[1,0.96,1.08,1,1,1,1,1],
 65847:[0.92,0.96,1.143,1.04,0.96,1,1,1],
 65863:[1,1,1.166,0.98,1,1,1,1],
 65899:[1,1,1.08,0.96,0.96,1,1,1],
 23:[1.04,0.98,1,1,0.96,1,1.02,0.98],
 24:[1.061,1,1,1,0.98,1,1,1],
 26:[0.98,1.04,0.92,0.883,1.082,1,1,1]
}
// Bedding small parts. Stores, slats, seats, gear legs and doors, raised markings and similar pieces are
// flagged in the factories with onto(object, direction, mode). After the part fit has moved and stretched
// everything, each flagged piece is carried along its direction (given in its parent's frame) until it beds
// into the first surface it meets, so no piece hovers off the skin or leaves a gap at its foot.
//   move    the whole piece slides rigidly until its nearest point is bedded (decals, slats, pods, stores)
//   stretch the leading end grows to the surface, the far end stays put (gear legs, doors, seats, pylons)
//   drape   every vertex beds by its own column, so a flat marking takes the curve of the skin under it
//   skin    labels, decals and painted sheets: every vertex beds on the surface nearest to it, in front or
//           behind, so a label neither floats off a curved skin nor sinks under a crowned one
let SETTLE_OFF=false  // comparison renders only
function onto(o,dir,mode='move',embed=.002,reach=.12){o.userData.settle={dir,mode,embed,reach};return o}
// Split a mesh's triangles until no edge is longer than sp (in plane space), always at edge midpoints,
// so neighbouring triangles split their shared edge the same way and no cracks open when the
// vertices are later moved one by one. A decal draped this way follows the skin instead of cutting it.
function fine(geo,M,sp,cap=8000){
 const g=geo.index?geo.toNonIndexed():geo,pos=g.attributes.position,uv=g.attributes.uv,vl=[],vw=[],vu=[],v=new T.Vector3()
 for(let j=0;j<pos.count;j++){v.fromBufferAttribute(pos,j);vl.push(v.x,v.y,v.z);v.applyMatrix4(M);vw.push(v.x,v.y,v.z);if(uv)vu.push(uv.getX(j),uv.getY(j))}
 const d2=(i,j)=>(vw[3*i]-vw[3*j])**2+(vw[3*i+1]-vw[3*j+1])**2+(vw[3*i+2]-vw[3*j+2])**2
 const mid=(i,j)=>{for(let k=0;k<3;k++){vl.push((vl[3*i+k]+vl[3*j+k])/2);vw.push((vw[3*i+k]+vw[3*j+k])/2)}if(uv)vu.push((vu[2*i]+vu[2*j])/2,(vu[2*i+1]+vu[2*j+1])/2);return vl.length/3-1}
 // a large sheet gets a coarser step so the whole of it is split evenly before the cap is reached
 let area=0;for(let t=0;t<pos.count;t+=3){const ax=vw[3*t+3]-vw[3*t],ay=vw[3*t+4]-vw[3*t+1],az=vw[3*t+5]-vw[3*t+2],bx=vw[3*t+6]-vw[3*t],by=vw[3*t+7]-vw[3*t+1],bz=vw[3*t+8]-vw[3*t+2];area+=Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx)/2}
 sp=Math.max(sp,Math.sqrt(4*area/(.8*cap)))
 // Every edge longer than the step is split by both triangles that share it, so no crack can open. If
 // that would take more than `cap` triangles, start again with a longer step rather than stop part way.
 const n0=vl.length/3;let out
 for(;;sp*=1.25){
  vl.length=3*n0;vw.length=3*n0;if(uv)vu.length=2*n0;out=[]
  const stack=[],s2=sp*sp;let head=0,over=false;for(let t=0;t<pos.count/3;t++)stack.push([3*t,3*t+1,3*t+2])
  while(head<stack.length){
   const [a,b,c]=stack[head++],ab=d2(a,b),bc=d2(b,c),ca=d2(c,a),m=Math.max(ab,bc,ca)
   if(m<=s2){out.push(a,b,c);continue}
   if(out.length/3+stack.length-head>=cap){over=true;break}
   if(m===ab){const n=mid(a,b);stack.push([a,n,c],[n,b,c])}else if(m===bc){const n=mid(b,c);stack.push([a,b,n],[a,n,c])}else{const n=mid(c,a);stack.push([a,b,n],[n,b,c])}
  }
  if(!over)break
 }
 const P=new Float32Array(3*out.length),U=uv?new Float32Array(2*out.length):null
 out.forEach((i,k)=>{P[3*k]=vl[3*i];P[3*k+1]=vl[3*i+1];P[3*k+2]=vl[3*i+2];if(U){U[2*k]=vu[2*i];U[2*k+1]=vu[2*i+1]}})
 const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(P,3));if(U)r.setAttribute('uv',new T.BufferAttribute(U,2))
 if(g!==geo)g.dispose()
 r.computeVertexNormals();return r
}
// Normals averaged over the faces that meet at a point unless they meet at a crease, so a sheet bedded on a
// curved skin shades as one smooth surface while the edges of a plate stay crisp.
function creaseNormals(g,cos=.8){
 if(g.index){g.computeVertexNormals();return}
 const pos=g.attributes.position,n=pos.count,F=new Float32Array(3*n),at=new Map(),A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3()
 for(let t=0;t+2<n;t+=3){
  A.fromBufferAttribute(pos,t);B.fromBufferAttribute(pos,t+1).sub(A);C.fromBufferAttribute(pos,t+2).sub(A);B.cross(C)
  for(let j=t;j<t+3;j++){F[3*j]=B.x;F[3*j+1]=B.y;F[3*j+2]=B.z
   const k=Math.round(pos.getX(j)*1e5)+','+Math.round(pos.getY(j)*1e5)+','+Math.round(pos.getZ(j)*1e5);let l=at.get(k);if(!l)at.set(k,l=[]);l.push(j)}
 }
 const N=new Float32Array(3*n)
 for(const l of at.values())for(const j of l){
  const lj=Math.hypot(F[3*j],F[3*j+1],F[3*j+2])||1;let x=0,y=0,z=0
  for(const k of l){const lk=Math.hypot(F[3*k],F[3*k+1],F[3*k+2])||1;if((F[3*j]*F[3*k]+F[3*j+1]*F[3*k+1]+F[3*j+2]*F[3*k+2])>=cos*lj*lk){x+=F[3*k];y+=F[3*k+1];z+=F[3*k+2]}}
  const m=Math.hypot(x,y,z)||1;N[3*j]=x/m;N[3*j+1]=y/m;N[3*j+2]=z/m
 }
 g.setAttribute('normal',new T.BufferAttribute(N,3))
}
function settle(p){
 if(SETTLE_OFF)return p
 const units=[];p.traverse(o=>{if(o.userData.settle)units.push(o)})
 if(!units.length)return p
 // Painted plates bed after the parts they lie on, and printed labels last, so each lies on what is really
 // under it in the end, a stripe on the wing and a number on the stripe, as decals go on a kit.
 const rank=u=>u.userData.settle.mode!=='skin'?0:u.userData.label||u.material?.transparent?2:1
 units.sort((a,b)=>rank(a)-rank(b))
 p.updateMatrixWorld(true)
 const inv=new T.Matrix4().copy(p.matrixWorld).invert(),v=new T.Vector3(),flagged=new Set()
 for(const u of units)u.traverse(m=>{if(m.isMesh)flagged.add(m)})
 const cands=[]
 p.traverse(m=>{
  if(!m.isMesh||!m.visible||flagged.has(m)||m.material.transparent)return   // glass and decals carry nothing
  const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);m.geometry.computeBoundingBox()
  cands.push({m,M,b:m.geometry.boundingBox.clone().applyMatrix4(M),w:null})
 })
 const done=[],seen=new Map()
 const settled=mine=>{const out=[]
  for(const d of done)d.traverse(m=>{
   if(!m.isMesh||!m.visible||m.material.transparent||mine.has(m))return
   let c=seen.get(m);if(!c){const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld);m.geometry.computeBoundingBox();c={m,M,b:m.geometry.boundingBox.clone().applyMatrix4(M),w:null,plate:d.userData.settle.mode==='skin'};seen.set(m,c)}
   if(!out.includes(c))out.push(c)})
  return out}
 const world=(m,M)=>{const pos=m.geometry.attributes.position,n=pos.count,w=new Float32Array(3*n);for(let j=0;j<n;j++){v.fromBufferAttribute(pos,j).applyMatrix4(M);w[3*j]=v.x;w[3*j+1]=v.y;w[3*j+2]=v.z}return w}
 const report=[]
 for(const u of units){
  const {dir,mode,embed:e,reach}=u.userData.settle,skin=mode==='skin',back=skin?reach:.03
  const mine=new Set();u.traverse(m=>{if(m.isMesh){mine.add(m);seen.delete(m)}})
  const pool=skin?cands.concat(settled(mine)):cands;done.push(u)
  const P=u.parent?new T.Matrix4().multiplyMatrices(inv,u.parent.matrixWorld):new T.Matrix4()
  // 'back' is a label's own back, away from its printed face; 'normal' lets every point of a sheet bed along its own normal
  const d=dir==='back'?new T.Vector3(0,0,-1).applyMatrix3(new T.Matrix3().getNormalMatrix(new T.Matrix4().multiplyMatrices(inv,u.matrixWorld))).normalize()
   :dir==='normal'?new T.Vector3(0,-1,0):new T.Vector3(...dir).transformDirection(P)
  const dx=d.x,dy=d.y,dz=d.z
  const parts=[];u.traverse(m=>{if(!m.isMesh)return;if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
   const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld)
   if(mode==='drape'||skin){const g=fine(m.geometry,M,skin?.008:.012);m.geometry.dispose();m.geometry=g}
   const w=world(m,M),n=w.length/3,dot=new Float32Array(n)
   let hi=-Infinity,lo=Infinity;for(let j=0;j<n;j++){dot[j]=w[3*j]*dx+w[3*j+1]*dy+w[3*j+2]*dz;hi=Math.max(hi,dot[j]);lo=Math.min(lo,dot[j])}
   parts.push({m,M,w,n,dot,hi,lo})})
  if(!parts.length)continue
  const B=new T.Box3();for(const q of parts)for(let j=0;j<q.n;j++)B.expandByPoint(v.set(q.w[3*j],q.w[3*j+1],q.w[3*j+2]))
  const S=B.clone()
  if(dir==='normal')S.expandByScalar(reach)
  else for(const c of [B.min,B.max])for(const t of [reach,-back])S.expandByPoint(c.clone().addScaledVector(d,t))
  S.expandByScalar(.002)
  // the triangles that a ray from this piece can meet
  const tri=[],own=[],tnr=[]
  for(const [ci,c] of pool.entries()){
   if(!c.b.intersectsBox(S))continue
   if(!c.w)c.w=world(c.m,c.M)
   if(!c.nw){const na=c.m.geometry.attributes.normal,N=new T.Matrix3().getNormalMatrix(c.M),nn=new T.Vector3();c.nw=new Float32Array(c.w.length)
    if(na)for(let j=0;j<na.count;j++){nn.fromBufferAttribute(na,j).applyMatrix3(N).normalize();c.nw[3*j]=nn.x;c.nw[3*j+1]=nn.y;c.nw[3*j+2]=nn.z}}
   const w=c.w,cn=c.nw,ix=c.m.geometry.index?.array,nt=(ix?ix.length:w.length/3)/3
   for(let t=0;t<nt;t++){
    const a=3*(ix?ix[3*t]:3*t),b=3*(ix?ix[3*t+1]:3*t+1),k=3*(ix?ix[3*t+2]:3*t+2)
    if(Math.max(w[a],w[b],w[k])<S.min.x||Math.min(w[a],w[b],w[k])>S.max.x||Math.max(w[a+1],w[b+1],w[k+1])<S.min.y||Math.min(w[a+1],w[b+1],w[k+1])>S.max.y||Math.max(w[a+2],w[b+2],w[k+2])<S.min.z||Math.min(w[a+2],w[b+2],w[k+2])>S.max.z)continue
    tri.push(w[a],w[a+1],w[a+2],w[b]-w[a],w[b+1]-w[a+1],w[b+2]-w[a+2],w[k]-w[a],w[k+1]-w[a+1],w[k+2]-w[a+2]);own.push(ci)
    tnr.push(cn[a],cn[a+1],cn[a+2],cn[b],cn[b+1],cn[b+2],cn[k],cn[k+1],cn[k+2])
   }
  }
  // Rays all run along one direction, so bucket the triangles by where they cross the plane across it.
  // first: distance along the direction to the first surface, negative when the point already sits up to
  // `back` inside it. Otherwise: the signed distance to whichever surface on that line is nearest the point.
  // `allow`, when given, keeps only the surfaces of those candidates; `hit` names the candidate last met.
  let hit=-1,face=1,hk=0,hu=0,hv=0   // face: how squarely the ray met the surface it hit (1 head-on, 0 grazing a wall)
  // the skin's own smooth normal where the last ray met it
  const skinNormal=(out)=>{const k=hk;let x=0,y=0,z=0;for(const [f,o] of [[1-hu-hv,0],[hu,3],[hv,6]]){x+=f*tnr[k+o];y+=f*tnr[k+o+1];z+=f*tnr[k+o+2]}
   const l=Math.hypot(x,y,z);if(l<1e-6)return false;out[0]=x/l;out[1]=y/l;out[2]=z/l;return true}
  const caster=(d,first,allow=null,bk=back)=>{
   const dx=d.x,dy=d.y,dz=d.z
   const ux=Math.abs(dx)<.9?1:0,uy=ux?0:1,e1=new T.Vector3(ux,uy,0).cross(d).normalize(),e2=d.clone().cross(e1)
   const pu=(x,y,z)=>x*e1.x+y*e1.y+z*e1.z,pv=(x,y,z)=>x*e2.x+y*e2.y+z*e2.z
   let u0=Infinity,u1=-Infinity,v0=Infinity,v1=-Infinity
   for(const q of parts)for(let j=0;j<q.n;j++){const a=pu(q.w[3*j],q.w[3*j+1],q.w[3*j+2]),b=pv(q.w[3*j],q.w[3*j+1],q.w[3*j+2]);u0=Math.min(u0,a);u1=Math.max(u1,a);v0=Math.min(v0,b);v1=Math.max(v1,b)}
   u0-=.01;v0-=.01;u1+=.01;v1+=.01
   const cs=Math.max(.008,(u1-u0)/48,(v1-v0)/48),nu=Math.ceil((u1-u0)/cs),nv=Math.ceil((v1-v0)/cs),cell=Array.from({length:nu*nv},()=>[])
   for(let k=0;k<tri.length;k+=9){
    const x=tri[k],y=tri[k+1],z=tri[k+2],a0=pu(x,y,z),b0=pv(x,y,z),a1=a0+pu(tri[k+3],tri[k+4],tri[k+5]),b1=b0+pv(tri[k+3],tri[k+4],tri[k+5]),a2=a0+pu(tri[k+6],tri[k+7],tri[k+8]),b2=b0+pv(tri[k+6],tri[k+7],tri[k+8])
    const i0=Math.max(0,Math.floor((Math.min(a0,a1,a2)-u0)/cs)),i1=Math.min(nu-1,Math.floor((Math.max(a0,a1,a2)-u0)/cs)),j0=Math.max(0,Math.floor((Math.min(b0,b1,b2)-v0)/cs)),j1=Math.min(nv-1,Math.floor((Math.max(b0,b1,b2)-v0)/cs))
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)cell[i*nv+j].push(k)
   }
   return (x,y,z)=>{
    hit=-1
    const i=Math.floor((pu(x,y,z)-u0)/cs),j=Math.floor((pv(x,y,z)-v0)/cs);if(i<0||j<0||i>=nu||j>=nv)return Infinity
    const ox=x-dx*bk,oy=y-dy*bk,oz=z-dz*bk;let best=Infinity
    for(const k of cell[i*nv+j]){
     if(allow&&!allow.has(own[k/9]))continue
     const e1x=tri[k+3],e1y=tri[k+4],e1z=tri[k+5],e2x=tri[k+6],e2y=tri[k+7],e2z=tri[k+8]
     const px=dy*e2z-dz*e2y,py=dz*e2x-dx*e2z,pz=dx*e2y-dy*e2x,det=e1x*px+e1y*py+e1z*pz
     if(det>-1e-12&&det<1e-12)continue
     const f=1/det,tx=ox-tri[k],ty=oy-tri[k+1],tz=oz-tri[k+2],uu=f*(tx*px+ty*py+tz*pz);if(uu<0||uu>1)continue
     const qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x,vv=f*(dx*qx+dy*qy+dz*qz);if(vv<0||uu+vv>1)continue
     const t=f*(e2x*qx+e2y*qy+e2z*qz)
     if(first?t>=0&&t<best:t>=0&&t-bk<=reach&&(best===Infinity||Math.abs(t-bk)<Math.abs(best-bk))){
      best=t;hit=own[k/9];hk=k;hu=uu;hv=vv
      const nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;face=Math.abs(nx*dx+ny*dy+nz*dz)/(Math.hypot(nx,ny,nz)||1)
     }
    }
    return best-bk>reach?Infinity:best-bk
   }
  }
  const lo=Math.min(...parts.map(q=>q.lo)),hi=Math.max(...parts.map(q=>q.hi)),span=Math.max(hi-lo,1e-6)
  let moved=0
  if(skin){
   // A label or a painted sheet: every point beds on the skin under it, so nothing floats above the skin or
   // sinks under it. A plate keeps its thickness: its points follow its base. A two-sided sheet beds each
   // point along its own normal, grouped into a few directions so neighbouring points move alike.
   const bins=new Map(),dirs=[]
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)if(a||b||c)dirs.push(new T.Vector3(a,b,c).normalize())
   for(const q of parts){
    q.bin=new Int8Array(q.n);q.t=new Float32Array(q.n).fill(NaN);q.tc=new Float32Array(q.n).fill(NaN);q.hn=new Float32Array(3*q.n).fill(NaN)
    if(dir!=='normal'){if(!bins.has(-1))bins.set(-1,{d,items:[]});for(let j=0;j<q.n;j++){q.bin[j]=-1;bins.get(-1).items.push(q,j)}continue}
    const key=j=>Math.round(q.w[3*j]*2e4)+','+Math.round(q.w[3*j+1]*2e4)+','+Math.round(q.w[3*j+2]*2e4),acc=new Map(),ks=[]
    for(let t=0;t+2<q.n;t+=3){
     const w=q.w,a=3*t,b=a+3,c=a+6,ax=w[b]-w[a],ay=w[b+1]-w[a+1],az=w[b+2]-w[a+2],bx=w[c]-w[a],by=w[c+1]-w[a+1],bz=w[c+2]-w[a+2]
     const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
     for(let j=t;j<t+3;j++){const k=key(j);ks[j]=k;const s=acc.get(k)||[0,0,0];s[0]+=nx;s[1]+=ny;s[2]+=nz;acc.set(k,s)}
    }
    for(let j=0;j<q.n;j++){
     const s=acc.get(ks[j]||key(j))||[0,1,0];v.set(...s).normalize()
     let bi=0,bd=-2;dirs.forEach((g,k)=>{const x=g.dot(v);if(x>bd){bd=x;bi=k}})
     if(!bins.has(bi))bins.set(bi,{d:dirs[bi],items:[]});bins.get(bi).items.push(q,j);q.bin[j]=bi
    }
   }
   // The surfaces that carry most of the sheet are its host; a rod, a ring or a neighbouring part that
   // only some of its points would reach is left out, so the sheet stays whole instead of tearing across it.
   const count=new Map();let total=0
   for(const [,b] of bins){
    const cast=caster(b.d,false),it=b.items
    for(let k=0;k<it.length;k+=2){
     const q=it[k],j=it[k+1],o=dir==='normal'?0:hi-q.dot[j]
     if(cast(q.w[3*j]+b.d.x*o,q.w[3*j+1]+b.d.y*o,q.w[3*j+2]+b.d.z*o)!==Infinity){count.set(hit,(count.get(hit)||0)+1);total++}
    }
   }
   // A plate or label that only partly overlaps a painted plate (a crest across a stripe, a number across a
   // band) passes over it in one smooth sheet rather than stepping up onto it at the plate's edge.
   if(globalThis.SETTLE_DBG)u.userData.dbg=[...count].map(([c,n])=>[pool[c].m.material.color?.getHexString(),pool[c].plate?1:0,n])
   const top=Math.max(0,...count.values()),host=new Set([...count].filter(([c,n])=>n===top||n>=(pool[c].plate?.9:.15)*total).map(([c])=>c))
   // The skin side: a label's back faces it; a two-sided sheet finds it on the side most of its points do.
   let vote=0
   if(dir==='normal')for(const [,b] of bins){
    const cast=caster(b.d,false,host),it=b.items
    for(let k=0;k<it.length;k+=2){const q=it[k],j=it[k+1],t=cast(q.w[3*j],q.w[3*j+1],q.w[3*j+2]);if(t!==Infinity)vote+=Math.sign(t)}
   }
   const s=vote<0?-1:1
   // A point whose ray slipped past an edge onto a wall or a part below, or met nothing at all, takes the
   // level of the points around it, so the sheet's edge carries on smoothly instead of tearing into teeth.
   const heal=(q,b)=>{
    if(!q.adj){
     const key=new Int32Array(q.n),ids=new Map(),nb=[]
     for(let j=0;j<q.n;j++){const k=Math.round(q.w[3*j]*2e4)+','+Math.round(q.w[3*j+1]*2e4)+','+Math.round(q.w[3*j+2]*2e4);let id=ids.get(k);if(id===undefined){id=ids.size;ids.set(k,id);nb.push(new Set())}key[j]=id}
     for(let t=0;t+2<q.n;t+=3)for(const [a,c] of [[t,t+1],[t+1,t+2],[t+2,t]]){const x=key[a],y=key[c];if(x!==y){nb[x].add(y);nb[y].add(x)}}
     q.adj={key,nb:nb.map(z=>[...z])}
    }
    const {key,nb}=q.adj,mine=new Set(),lv=new Map(),bi=b.items
    for(let k=0;k<bi.length;k+=2)if(bi[k]===q){const j=bi[k+1];mine.add(key[j]);if(!isNaN(q.t[j]))lv.set(key[j],q.t[j])}
    for(let pass=0;pass<3;pass++){
     const drop=[]
     for(const [id,t] of lv){const z=nb[id].map(x=>lv.get(x)).filter(x=>x!==undefined);if(z.length<2)continue;z.sort((a,c)=>a-c);if(Math.abs(t-z[z.length>>1])>.01)drop.push(id)}
     if(!drop.length)break
     for(const id of drop)lv.delete(id)
    }
    for(let grow=true;grow;){
     const add=[]
     for(const id of mine){if(lv.has(id))continue;const z=nb[id].map(x=>lv.get(x)).filter(x=>x!==undefined);if(z.length)add.push([id,z.reduce((a,c)=>a+c)/z.length])}
     for(const [id,t] of add)lv.set(id,t);grow=add.length>0
    }
    // Then smooth it like a film stretched over the skin: bridging the facets of the skin under it, so the
    // plate's face shades as one smooth surface, and never sinking further than most of its stand-off.
    const raw=new Map(lv),give=e<0?-.8*e:0
    for(let pass=0;pass<10;pass++){
     const nxt=new Map()
     for(const [id,t] of lv){let sum=0,n=0;for(const x of nb[id]){const z=lv.get(x);if(z!==undefined){sum+=z;n++}}nxt.set(id,n?Math.min(raw.get(id)+give,.5*t+.5*sum/n):t)}
     for(const [id,t] of nxt)lv.set(id,t)
    }
    for(let k=0;k<bi.length;k+=2)if(bi[k]===q){const j=bi[k+1];q.t[j]=lv.has(key[j])?lv.get(key[j]):NaN}
   }
   // Come in from outside the skin and stop on the first host surface met, so a sheet that starts inside a
   // crowned or layered skin still ends on top of it, where it can be seen.
   // A plate that passes over the edge of another painted plate it does not rest on is raised just enough
   // to clear it, so the two never share a surface and flicker.
   let lift=0
   for(const [,b] of bins){
    b.din=b.d.clone().multiplyScalar(s)
    const din=b.din,cast=caster(din,true,host,.05),all=caster(din,true,null,.05),it=b.items,miss=[]
    let lo=Infinity,top=-Infinity
    for(let k=0;k<it.length;k+=2){
     const q=it[k],j=it[k+1],o=dir==='normal'?0:hi-q.dot[j],x=q.w[3*j]+din.x*o,y=q.w[3*j+1]+din.y*o,z=q.w[3*j+2]+din.z*o
     const t=cast(x,y,z)
     // a ray that slipped past the edge of the skin onto a wall seen edge-on finds nothing to lie on there:
     // the sheet carries on from its neighbours, as a decal leaves an edge instead of hanging down it
     if(t===Infinity||face<.4){if(all)miss.push(q,j,x,y,z);continue}
     lo=Math.min(lo,t);top=Math.max(top,t)
     q.t[j]=q.tc[j]=t
     {const n=[0,0,0];if(skinNormal(n)){q.hn[3*j]=n[0];q.hn[3*j+1]=n[1];q.hn[3*j+2]=n[2]}}
     if(all){const ta=all(x,y,z);if(ta<t-1e-5&&hit>=0&&pool[hit].plate&&t-ta<.008)lift=Math.max(lift,t-ta)}
    }
    // Past the host's edge the skin can carry on as another mesh (an upper and a lower hull, a nose cap): the
    // sheet follows it there too when that surface lies at the host's depth and is not another painted plate.
    for(let k=0;k<miss.length;k+=5){
     const q=miss[k],j=miss[k+1],ta=all(miss[k+2],miss[k+3],miss[k+4])
     if(ta===Infinity||face<.4||hit<0||pool[hit].plate||ta<lo-.01||ta>top+.01)continue
     q.t[j]=q.tc[j]=ta
     {const n=[0,0,0];if(skinNormal(n)){q.hn[3*j]=n[0];q.hn[3*j+1]=n[1];q.hn[3*j+2]=n[2]}}
    }
   }
   for(const [,b] of bins){
    const din=b.din,it=b.items
    for(const q of parts)heal(q,b)
    let sum=0,cnt=0
    for(let k=0;k<it.length;k+=2){const t=it[k].t[it[k+1]];if(!isNaN(t)){sum+=t;cnt++}}
    if(!cnt)continue
    const mean=sum/cnt
    for(let k=0;k<it.length;k+=2){
     const q=it[k],j=it[k+1],t=isNaN(q.t[j])?mean:q.t[j],sh=t+e-lift
     q.w[3*j]+=din.x*sh;q.w[3*j+1]+=din.y*sh;q.w[3*j+2]+=din.z*sh;moved=Math.max(moved,Math.abs(sh));q.done=true
    }
   }
  }else if(mode==='drape'){
   const cast=caster(d,true)
   for(const q of parts){
    const sh=new Float32Array(q.n);let sum=0,cnt=0
    for(let j=0;j<q.n;j++){const t=cast(q.w[3*j],q.w[3*j+1],q.w[3*j+2]);sh[j]=t===Infinity?NaN:t-(q.hi-q.dot[j])+e;if(t!==Infinity){sum+=sh[j];cnt++}}
    if(!cnt)continue
    const mean=sum/cnt
    for(let j=0;j<q.n;j++){const s=isNaN(sh[j])?mean:sh[j];q.w[3*j]+=dx*s;q.w[3*j+1]+=dy*s;q.w[3*j+2]+=dz*s;moved=Math.max(moved,Math.abs(s))}
    q.done=true
   }
  }else{
   // move: first contact anywhere; stretch: the leading tenth reaches the surface everywhere.
   // Test points are spread over every face, not only the corners, so a long rod or a wide plate
   // cannot sink through a bump that lies between its vertices.
   const band=mode==='stretch'?Math.max(.004,.12*span):Infinity,SP=.012,pts=[]
   for(const q of parts){
    const w=q.w,ix=q.m.geometry.index?.array,nt=(ix?ix.length:q.n)/3
    for(let t=0;t<nt;t++){
     const a=3*(ix?ix[3*t]:3*t),b=3*(ix?ix[3*t+1]:3*t+1),c=3*(ix?ix[3*t+2]:3*t+2)
     const ax=w[a],ay=w[a+1],az=w[a+2],bx=w[b]-ax,by=w[b+1]-ay,bz=w[b+2]-az,cx=w[c]-ax,cy=w[c+1]-ay,cz=w[c+2]-az
     const na=Math.min(48,Math.ceil(Math.hypot(bx,by,bz)/SP)),nb=Math.min(48,Math.ceil(Math.hypot(cx,cy,cz)/SP))
     for(let i=0;i<=na;i++)for(let j=0;j<=nb;j++){
      const f=i/na,g=j/nb;if(f+g>1+1e-9)continue
      const x=ax+bx*f+cx*g,y=ay+by*f+cy*g,z=az+bz*f+cz*g,dt=x*dx+y*dy+z*dz
      if(dt>=hi-band)pts.push(x,y,z,dt)
     }
    }
   }
   const step=4*Math.max(1,Math.floor(pts.length/4/8000)),cast=caster(d,true)
   let s=mode==='move'?Infinity:-Infinity,hit=false
   for(let k=0;k<pts.length;k+=step){
    const t=cast(pts[k],pts[k+1],pts[k+2]);if(t===Infinity)continue
    hit=true
    if(mode==='move')s=Math.min(s,t+e);else s=Math.max(s,(t+e)/Math.max(.5,(pts[k+3]-lo)/span))
   }
   if(!hit||s<=0){report.push({u:u.name||u.type,mode,s:hit?+s.toFixed(4):null});continue}
   for(const q of parts){for(let j=0;j<q.n;j++){const f=mode==='move'?1:(q.dot[j]-lo)/span;q.w[3*j]+=dx*s*f;q.w[3*j+1]+=dy*s*f;q.w[3*j+2]+=dz*s*f}q.done=true}
   moved=s;u.userData.settle.k=mode==='stretch'?s/span:0
  }
  for(const q of parts){
   if(!q.done)continue
   const pos=q.m.geometry.attributes.position,Mi=q.M.clone().invert()
   for(let j=0;j<q.n;j++){v.set(q.w[3*j],q.w[3*j+1],q.w[3*j+2]).applyMatrix4(Mi);pos.setXYZ(j,v.x,v.y,v.z)}
   pos.needsUpdate=true
   const nor=q.m.geometry.attributes.normal,k=u.userData.settle.k
   if(nor&&(mode==='drape'||skin))creaseNormals(q.m.geometry)
   // A painted plate's face shades with the skin's own normal under it, so it looks like paint on that
   // skin, not like a sheet showing every facet it lies on; its thin edges keep their own normals.
   if(nor&&skin&&q.hn&&!q.m.material.isMeshBasicMaterial){
    const nrm=q.m.geometry.attributes.normal,P3=q.m.geometry.attributes.position,N=new T.Matrix3().getNormalMatrix(q.M),Ni=new T.Matrix3().getNormalMatrix(Mi)
    const A=new T.Vector3(),Bv=new T.Vector3(),C=new T.Vector3(),fn=new T.Vector3(),h=new T.Vector3()
    for(let t3=0;t3+2<q.n;t3+=3){
     A.fromBufferAttribute(P3,t3);Bv.fromBufferAttribute(P3,t3+1).sub(A);C.fromBufferAttribute(P3,t3+2).sub(A);fn.crossVectors(Bv,C).applyMatrix3(N);if(fn.lengthSq()<1e-20)continue;fn.normalize()
     for(let j=t3;j<t3+3;j++){
      if(isNaN(q.hn[3*j])||Math.abs(q.t[j]-q.tc[j])>.003)continue
      h.set(q.hn[3*j],q.hn[3*j+1],q.hn[3*j+2]);const c=h.dot(fn);if(Math.abs(c)<.7)continue
      if(c<0)h.negate();h.applyMatrix3(Ni).normalize();nrm.setXYZ(j,h.x,h.y,h.z)
     }
    }
    nrm.needsUpdate=true
   }
   else if(nor&&k){
    // the stretch is the affine map I+k·d·dᵀ in plane space, so normals take its inverse transpose exactly
    const N=new T.Matrix3().getNormalMatrix(q.M),Ni=new T.Matrix3().getNormalMatrix(Mi),n=new T.Vector3(),c=k/(1+k)
    for(let j=0;j<q.n;j++){n.fromBufferAttribute(nor,j).applyMatrix3(N);n.addScaledVector(d,-c*n.dot(d)).applyMatrix3(Ni).normalize();nor.setXYZ(j,n.x,n.y,n.z)}
    nor.needsUpdate=true
   }
   q.m.geometry.computeBoundingBox();q.m.geometry.computeBoundingSphere()
  }
  report.push({u:u.name||u.type,mode,s:+moved.toFixed(4)})
  if(globalThis.SETTLE_DBG&&skin)Object.assign(report[report.length-1],{col:u.material?.color?.getHexString(),pool:pool.length,settled:pool.filter(c=>c.plate!==undefined).map(c=>c.m.material.color?.getHexString()),dbg:u.userData.dbg})
 }
 p.userData.settled=report
 return p
}
let GLUE_OFF=false  // comparison renders only
// A label inside a mirrored group would show its print back to front; turn the print around, as a kit
// sheet carries a separate decal for each side.
function unmirror(p){
 p.updateMatrixWorld(true);const inv=new T.Matrix4().copy(p.matrixWorld).invert(),M=new T.Matrix4()
 p.traverse(m=>{
  if(!m.isMesh||!m.userData.label||!m.geometry.attributes.uv)return
  if(M.multiplyMatrices(inv,m.matrixWorld).determinant()>=0)return
  if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
  const a=m.geometry.attributes.uv;for(let j=0;j<a.count;j++)a.setX(j,1-a.getX(j));a.needsUpdate=true
 })
 return p
}
function plane(i,edition=''){
 const p=groundTag(build(i,edition))
 partXform(p,(name,d)=>knob(i,edition,name,d))
 // Correct in the part's fitted frame, before the skin and gear are seated.
 // Aura supplies the only frontal hood measurement for all three Vox kits.
 const residual=refinement[i]??(i===64703||i===64704?refinement[64702]:null)
 if(residual)partXform(p,(name,d)=>residual[name]??d)
 const q=unmirror(settle(FIT[i]?morph(p,FIT[i]):p))
 closeEnds(q)
 return ground(GLUE_OFF?q:glue(q,GLUE_AT[i+'/'+edition]??GLUE_AT[i]??''))
}
// Ground contact. Every model is built standing on the plinth (y=-1.36) on its tyres, skids or stand. The part
// fit and the silhouette morph move the gear with the airframe, which left tyres hovering above the plinth or
// sunk into it. The parts that touch the plinth as built are tagged first; at the end the model is pitched by
// the small angle that levels those contacts again (under 1 degree) and set back down onto the plinth.
const PLINTH=-1.36
function groundTag(p){
 p.updateMatrixWorld(true);const inv=new T.Matrix4().copy(p.matrixWorld).invert(),M=new T.Matrix4(),v=new T.Vector3(),lows=[];let lo=Infinity
 p.traverse(m=>{if(!m.isMesh||m.material.transparent)return;M.multiplyMatrices(inv,m.matrixWorld)
  const pos=m.geometry.attributes.position;let y=Infinity;for(let j=0;j<pos.count;j++)y=Math.min(y,v.fromBufferAttribute(pos,j).applyMatrix4(M).y)
  lows.push([m,y]);lo=Math.min(lo,y)})
 if(lo<PLINTH+.02)for(const [m,y] of lows)if(y<lo+.004)m.userData.ground=1
 return p
}
function ground(p){
 p.updateMatrixWorld(true);const inv=new T.Matrix4().copy(p.matrixWorld).invert(),M=new T.Matrix4(),v=new T.Vector3(),pts=[]
 p.traverse(m=>{if(!m.isMesh||!m.userData.ground)return;M.multiplyMatrices(inv,m.matrixWorld)
  const pos=m.geometry.attributes.position;let b=null
  for(let j=0;j<pos.count;j++){v.fromBufferAttribute(pos,j).applyMatrix4(M);if(!b||v.y<b.y)b=v.clone()}
  if(b)pts.push(b)})
 if(!pts.length)return p
 // contact groups along the fuselage (nose or tail wheel, main gear, body gear), each at its lowest point
 const groups=[];for(const q of pts.sort((a,b)=>a.x-b.x)){const g=groups.at(-1);if(g&&q.x-g.x1<.15){g.x1=q.x;if(q.y<g.y){g.y=q.y;g.x=q.x}}else groups.push({x:q.x,x1:q.x,y:q.y})}
 // the model rests on the lower hull of its contacts, on the edge under the middle of the gear
 const hull=[];for(const g of groups){while(hull.length>1){const [a,b]=hull.slice(-2);if((b.x-a.x)*(g.y-a.y)-(b.y-a.y)*(g.x-a.x)<=0)hull.pop();else break}hull.push(g)}
 let a=hull[0],b=hull.at(-1);const xm=(groups[0].x+groups.at(-1).x)/2
 for(let k=0;k<hull.length-1;k++)if(hull[k].x<=xm&&hull[k+1].x>=xm){a=hull[k];b=hull[k+1]}
 let ang=hull.length>1?-Math.atan2(b.y-a.y,b.x-a.x):0;if(Math.abs(ang)>.05)ang=0
 if(!ang)a=groups.reduce((s,g)=>g.y<s.y?g:s)
 if(Math.abs(PLINTH-a.y)<1e-4&&Math.abs(ang)<1e-5)return p
 const G=new T.Matrix4().makeTranslation(a.x,PLINTH,0).multiply(new T.Matrix4().makeRotationZ(ang)).multiply(new T.Matrix4().makeTranslation(-a.x,-a.y,0))
 for(const c of [...p.children])c.applyMatrix4(G)
 const w=p.userData.warp;p.userData.warp=x=>{w?.(x);return x.applyMatrix4(G)}  // cockpit focus points follow
 p.userData.grounded={dy:+(PLINTH-a.y).toFixed(4),deg:+(ang*180/Math.PI).toFixed(3)}
 return p
}
// Parts whose roots are glued down after the part fit (see glue below); filled from the joint scan.
const GLUE_AT={}
// Separate parts (fins, wings, tailplanes, canards, nozzles, intakes) can be shifted and scaled about their
// roots with KNOB values from the part fit: <part>X/<part>Y shift, <part>L chord or length, <part>H height,
// <part>S span. Fins and canopies scale up from their base, wings and tailplanes out from their root rib.
const PART_KEYS=['fin','wing','htail','canard','nozzle','intake','canopy','engine']
function partXform(p,K){
 const want={}
 for(const P of PART_KEYS){const v={X:K(P+'X',0),Y:K(P+'Y',0),L:K(P+'L',1),H:K(P+'H',1),S:K(P+'S',1)};if(v.X||v.Y||v.L!==1||v.H!==1||v.S!==1)want[P]=v}
 if(!Object.keys(want).length)return
 p.updateMatrixWorld(true)
 const inv=new T.Matrix4().copy(p.matrixWorld).invert(),v=new T.Vector3(),groups={}
 const partOf=m=>{for(let o=m;o&&o!==p;o=o.parent)if(o.userData.part)return o.userData.part;return ''}
 p.traverse(m=>{
  if(!m.isMesh)return;const P=partOf(m);if(!want[P])return
  const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),b=new T.Box3(),pos=m.geometry.attributes.position
  for(let j=0;j<pos.count;j++)b.expandByPoint(v.fromBufferAttribute(pos,j).applyMatrix4(M))
  const zc=(b.min.z+b.max.z)/2,side=P!=='canopy'&&Math.abs(zc)>.05?Math.sign(zc):0
  ;(groups[P+side]??={P,side,box:new T.Box3(),items:[]}).items.push({m,M})
  groups[P+side].box.union(b)
 })
 // A canopy fitted higher grows taller from its sill instead of lifting off the fuselage: the top
 // reaches the same height and the frame rails stay seated on the skin.
 if(want.canopy&&groups.canopy0&&want.canopy.Y>0){const b=groups.canopy0.box,k=want.canopy;k.H+=k.Y/Math.max(.05,b.max.y-b.min.y);k.Y=0}
 // A pilot rides with the canopy: the top of the head keeps its place under the glass, the figure is not squashed.
 if(want.canopy&&groups.canopy0){
  const b=groups.canopy0.box,k=want.canopy,ax=(b.min.x+b.max.x)/2,ay=b.min.y,pb=new T.Box3(),items=[]
  p.traverse(m=>{if(!m.isMesh||partOf(m)!=='pilot')return;const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),pos=m.geometry.attributes.position
   for(let j=0;j<pos.count;j++)pb.expandByPoint(v.fromBufferAttribute(pos,j).applyMatrix4(M));items.push({m,M})})
  if(items.length){
   const cx=(pb.min.x+pb.max.x)/2,ty=pb.max.y,d=new T.Vector3(ax+(cx-ax)*k.L+k.X-cx,ay+(ty-ay)*k.H+k.Y-ty,0)
   for(const {m,M} of items){
    if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
    const pos=m.geometry.attributes.position,Mi=M.clone().invert()
    for(let j=0;j<pos.count;j++){v.fromBufferAttribute(pos,j).applyMatrix4(M).add(d).applyMatrix4(Mi);pos.setXYZ(j,v.x,v.y,v.z)}
    pos.needsUpdate=true;m.geometry.computeBoundingSphere();m.geometry.computeBoundingBox()
   }
  }
 }
 for(const g of Object.values(groups)){
  const k=want[g.P],b=g.box,ax=(b.min.x+b.max.x)/2,ay=(g.P==='fin'||g.P==='canopy')?b.min.y:(b.min.y+b.max.y)/2
  const az=g.side===0?0:['wing','htail','canard'].includes(g.P)?(g.side>0?b.min.z:b.max.z):(b.min.z+b.max.z)/2
  for(const {m,M} of g.items){
   if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
   const pos=m.geometry.attributes.position,nor=m.geometry.attributes.normal,Mi=M.clone().invert(),N=new T.Matrix3().getNormalMatrix(M),Ni=new T.Matrix3().getNormalMatrix(Mi),n=new T.Vector3()
   for(let j=0;j<pos.count;j++){
    v.fromBufferAttribute(pos,j).applyMatrix4(M)
    v.set(ax+(v.x-ax)*k.L+k.X,ay+(v.y-ay)*k.H+k.Y,az+(v.z-az)*k.S).applyMatrix4(Mi);pos.setXYZ(j,v.x,v.y,v.z)
    if(nor){n.fromBufferAttribute(nor,j).applyMatrix3(N);n.set(n.x/k.L,n.y/k.H,n.z/k.S).applyMatrix3(Ni).normalize();nor.setXYZ(j,n.x,n.y,n.z)}
   }
   pos.needsUpdate=true;if(nor)nor.needsUpdate=true;m.geometry.computeBoundingSphere();m.geometry.computeBoundingBox()
  }
 }
}
// The body is split at its centre and each half is stretched piecewise-linearly: nose and tail
// along the length, upper and lower halves in height, the body in width, wings and stabilisers
// in span, and canopy and fins in height above the body. The map is continuous, so skins,
// joints and decals stay closed; wheels, heads and other small parts and the rotor heads ride
// along with the surface without being squashed.
function morphPrep(p){
 p.updateMatrixWorld(true)
 const inv=new T.Matrix4().copy(p.matrixWorld).invert(),items=[],v=new T.Vector3()
 let body=null,bv=0
 p.traverse(m=>{
  if(!m.isMesh)return
  if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
  const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),pos=m.geometry.attributes.position,b=new T.Box3()
  for(let j=0;j<pos.count;j++)b.expandByPoint(v.fromBufferAttribute(pos,j).applyMatrix4(M))
  if(m.userData.morphBox)b.copy(m.userData.morphBox).applyMatrix4(M)  // a hull reshaped locally (turtle deck) keeps the frame it was fitted with
  let rigid=null;for(let o=m;o&&o!==p;o=o.parent)if(o.userData.rigid)rigid=o
  const decal=!!(m.material.map&&m.material.transparent)
  items.push({m,M,Mi:M.clone().invert(),b,rigid,decal,pos0:pos.array.slice(),nor0:m.geometry.attributes.normal?.array.slice()})
  const s=b.getSize(v),vol=s.x*s.y*s.z
  if(!decal&&!rigid&&vol>bv){bv=vol;body=b.clone()}
 })
 const c=body.getCenter(new T.Vector3()),L=body.max.x-body.min.x
 const f={xc:c.x,yc:c.y,ytop:body.max.y,w0:Math.max(-body.min.z,body.max.z),zc:0,L}  // aircraft are symmetric about z=0; a half-body mesh still spans the full width
 for(const it of items){
  const s=it.b.getSize(v)
  if(it.rigid){it.rigid.updateMatrixWorld(true);it.anchor=new T.Vector3().setFromMatrixPosition(new T.Matrix4().multiplyMatrices(inv,it.rigid.matrixWorld))}
  else if(Math.max(s.x,s.y,s.z)<.2*L&&!it.m.userData.flex)it.anchor=it.b.getCenter(new T.Vector3())  // flex prints follow the bar they wrap
 }
 return {items,f}
}
function morphMap(f,k){
 const [kn,kt,ku,kl,kz,kw,kc,kf]=k,{xc,yc,ytop,w0,zc,L}=f,top=yc+(ytop-yc)*ku
 return (x,y,z,o)=>{
  o[0]=xc+(x-xc)*(x<xc?kn:kt)
  if(y<=yc)o[1]=yc+(y-yc)*kl
  else if(y<=ytop)o[1]=yc+(y-yc)*ku
  else{let t=Math.min(1,Math.max(0,(x-xc+.12*L)/(.24*L)));t=t*t*(3-2*t);o[1]=top+(y-ytop)*(kc+(kf-kc)*t)}
  const a=Math.abs(z-zc),s=z<zc?-1:1
  o[2]=zc+s*(a<=w0?a*kz:w0*kz+(a-w0)*kw)
 }
}
function morph(p,k,prep,normals=true){
 prep=prep||morphPrep(p)
 const map=morphMap(prep.f,k),v=new T.Vector3(),o=[0,0,0],q=[0,0,0],J=new T.Matrix3(),N=new T.Matrix3(),Nb=new T.Matrix3(),n=new T.Vector3(),e=1e-3
 for(const it of prep.items){
  const pos=it.m.geometry.attributes.position,a=pos.array,a0=it.pos0
  if(it.anchor){
   map(it.anchor.x,it.anchor.y,it.anchor.z,o)
   const d=new T.Vector3(o[0]-it.anchor.x,o[1]-it.anchor.y,o[2]-it.anchor.z)
   for(let j=0;j<a.length;j+=3){v.set(a0[j],a0[j+1],a0[j+2]).applyMatrix4(it.M).add(d).applyMatrix4(it.Mi);a[j]=v.x;a[j+1]=v.y;a[j+2]=v.z}
   if(it.nor0)it.m.geometry.attributes.normal.array.set(it.nor0)
  }else{
   const nor=it.m.geometry.attributes.normal,nb=nor?.array,n0=it.nor0
   if(normals&&nor){N.getNormalMatrix(it.M);Nb.setFromMatrix4(it.M).transpose()}
   for(let j=0;j<a.length;j+=3){
    v.set(a0[j],a0[j+1],a0[j+2]).applyMatrix4(it.M);map(v.x,v.y,v.z,o)
    if(normals&&nor){
     // deformation gradient by finite differences; normals transform with its inverse transpose
     const c=[];for(const [dx,dy,dz] of [[e,0,0],[0,e,0],[0,0,e]]){map(v.x+dx,v.y+dy,v.z+dz,q);c.push((q[0]-o[0])/e,(q[1]-o[1])/e,(q[2]-o[2])/e)}
     J.set(c[0],c[3],c[6],c[1],c[4],c[7],c[2],c[5],c[8]).invert().transpose()
     n.set(n0[j],n0[j+1],n0[j+2]).applyMatrix3(N).applyMatrix3(J).applyMatrix3(Nb).normalize();nb[j]=n.x;nb[j+1]=n.y;nb[j+2]=n.z
    }
    v.set(o[0],o[1],o[2]).applyMatrix4(it.Mi);a[j]=v.x;a[j+1]=v.y;a[j+2]=v.z
   }
   if(nor)nor.needsUpdate=true
  }
  pos.needsUpdate=true;it.m.geometry.computeBoundingSphere();it.m.geometry.computeBoundingBox()
 }
 p.userData.warp=a=>{map(a.x,a.y,a.z,o);return a.set(o[0],o[1],o[2])}  // cockpit focus points follow the fit
 return p
}
// Glue: each separate part (intake, wing, canard, fin, tailplane, nozzle, canopy, engine, store) is
// stretched at its root along its mounting direction until the root sinks into the surface it is mounted
// on, so no part floats and no joint shows a slit, also after the part fit moved or rescaled it. Plates
// (wings, tailplanes, canards, fins) only extend their root strip and their painted texture stays where it
// was; solid parts (canopy, nozzles, intakes, pods) stretch smoothly over a wider strip. A root is only
// pulled onto the surface it belongs on (a canopy onto the body, a fin onto the body or a tailplane...),
// and only across a slit, never across open air, so overhangs such as a fin trailing edge stay as built.
const GLUE={intake:'z',wing:'z',canard:'z',fin:'-y',htail:'z',nozzle:'-x',canopy:'-y',engine:'+y',store:'+y'}
const MOUNT={intake:['body','wing'],wing:['body','intake','engine'],canard:['body','intake'],fin:['body','htail'],htail:['body','fin'],nozzle:['body','engine'],canopy:['body'],engine:['wing','body'],store:['wing','body','store','intake','engine']}
function gluePrep(p){
 p.updateMatrixWorld(true)
 const inv=new T.Matrix4().copy(p.matrixWorld).invert(),v=new T.Vector3(),items=[]
 const tagOf=m=>{for(let q=m;q&&q!==p;q=q.parent)if(q.userData.part)return q.userData.part;return ''}
 p.traverse(m=>{
  if(!m.isMesh||!m.visible)return
  const a=m.material,decal=!!(a.map&&a.transparent),glass=!!(a.transparent&&!a.map)
  const M=new T.Matrix4().multiplyMatrices(inv,m.matrixWorld),src=m.geometry.attributes.position,n=src.count,w=new Float32Array(3*n),b=new T.Box3()
  for(let j=0;j<n;j++){v.fromBufferAttribute(src,j).applyMatrix4(M);w[3*j]=v.x;w[3*j+1]=v.y;w[3*j+2]=v.z;b.expandByPoint(v)}
  let tag=tagOf(m);if(!tag)tag=glass?'canopy':'body'
  const ix=m.geometry.index?m.geometry.index.array:null
  items.push({k:items.length,m,M,w,ix,b,tag,decal,glass,or:M.determinant()<0?-1:1,nt:(ix?ix.length:n)/3,diag:b.min.distanceTo(b.max)})
 })
 const all=new T.Box3();items.forEach(it=>all.union(it.b))
 const L=all.max.x-all.min.x,vid=(it,k)=>it.ix?it.ix[k]:k
 // Inside test against the big body shells: parity of a vertical ray, mesh by mesh
 // (half shells split at the centre plane answer correctly for vertical rays too).
 const H=.05,shells=items.filter(it=>it.tag==='body'&&!it.decal&&!it.glass&&it.diag>.25*L).map(it=>{
  const cells=new Map(),w=it.w
  for(let t=0;t<it.nt;t++){
   const a=3*vid(it,3*t),b=3*vid(it,3*t+1),c=3*vid(it,3*t+2)
   const x0=Math.floor(Math.min(w[a],w[b],w[c])/H),x1=Math.floor(Math.max(w[a],w[b],w[c])/H),z0=Math.floor(Math.min(w[a+2],w[b+2],w[c+2])/H),z1=Math.floor(Math.max(w[a+2],w[b+2],w[c+2])/H)
   for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=x*8192+z;let l=cells.get(k);if(!l)cells.set(k,l=[]);l.push(a,b,c)}
  }
  return {it,cells}
 })
 const inside=(px,py,pz)=>{
  px+=1.3e-4;pz+=.7e-4
  for(const {it,cells} of shells){
   const B=it.b;if(px<B.min.x||px>B.max.x||py<B.min.y||py>B.max.y||pz<B.min.z||pz>B.max.z)continue
   const l=cells.get(Math.floor(px/H)*8192+Math.floor(pz/H));if(!l)continue
   const w=it.w;let n=0
   for(let k=0;k<l.length;k+=3){
    const a=l[k],b=l[k+1],c=l[k+2],ax=w[a]-px,az=w[a+2]-pz,bx=w[b]-px,bz=w[b+2]-pz,cx=w[c]-px,cz=w[c+2]-pz
    const d1=ax*bz-az*bx,d2=bx*cz-bz*cx,d3=cx*az-cz*ax
    if(!((d1>0&&d2>0&&d3>0)||(d1<0&&d2<0&&d3<0)))continue
    if((w[a+1]*d2+w[b+1]*d3+w[c+1]*d1)/(d1+d2+d3)>py)n++
   }
   if(n%2)return true
  }
  return false
 }
 // which way each part is mounted, and its parts that touch (two engines under one wing glue separately)
 const by={},clusters=[]
 for(const it of items){
  if(!(it.tag in GLUE))continue
  const zc=(it.b.min.z+it.b.max.z)/2;it.side=it.tag==='canopy'?0:Math.abs(zc)>.05?Math.sign(zc):0
  ;(by[it.tag+it.side]??=[]).push(it)
 }
 const order=Object.keys(GLUE)
 for(const key of Object.keys(by).sort((a,b)=>order.indexOf(by[a][0].tag)-order.indexOf(by[b][0].tag))){
  const list=by[key],par=list.map((_,k)=>k),f=k=>{while(par[k]!==k)k=par[k]=par[par[k]];return k}
  for(let a=0;a<list.length;a++){const A=list[a].b.clone().expandByScalar(.01);for(let b=a+1;b<list.length;b++)if(A.intersectsBox(list[b].b))par[f(a)]=f(b)}
  const cl={};list.forEach((it,k)=>(cl[f(k)]??=[]).push(it))
  for(const C of Object.values(cl)){
   const tag=C[0].tag,side=C[0].side,ax=GLUE[tag]
   let dir=null
   if(ax==='z'){if(side)dir=[0,0,-side];else if(tag==='intake')dir=[0,1,0]}
   else dir=ax==='-y'?[0,-1,0]:ax==='+y'?[0,1,0]:[-1,0,0]
   if(dir)clusters.push({C,tag,side,dir,key:key+'.'+clusters.filter(c=>c.tag===tag&&c.side===side).length})
  }
 }
 return {items,inside,vid,clusters}
}
// Root samples: the strip facing the mount, plus open rims that run across the mounting direction
// (canopy sills, nozzle mouths, tube ends), one per 2 cm cell of the root plane.
function glueRoots(S,cl){
 const {C,tag,dir}=cl,[dx,dy,dz]=dir,E1=dx?[0,1,0]:[1,0,0],E2=dz?[0,1,0]:[0,0,1]
 const dot=(w,j)=>w[j]*dx+w[j+1]*dy+w[j+2]*dz,pu=(w,j,E)=>w[j]*E[0]+w[j+1]*E[1]+w[j+2]*E[2]
 const solid=C.filter(it=>!it.decal&&(!it.glass||tag==='canopy'));if(!solid.length)return null
 let e=-1e9,lo=1e9
 for(const it of solid){const w=it.w;for(let j=0;j<w.length;j+=3){const q=dot(w,j);if(q>e)e=q;if(q<lo)lo=q}}
 const span=e-lo;if(span<1e-3)return null
 const cell=.02,cand=new Map()
 const add=(it,j,q)=>{const w=it.w,k=Math.round(pu(w,j,E1)/cell)*65536+Math.round(pu(w,j,E2)/cell),c=cand.get(k);if(!c||q>c.q)cand.set(k,{it:it.k,j:j/3,q})}
 for(const it of solid){
  const w=it.w,nv=w.length/3
  for(let j=0;j<w.length;j+=3){const q=dot(w,j);if(e-q<=.05*span+.003)add(it,j,q)}
  const weld=new Map(),id=new Int32Array(nv)
  for(let j=0;j<nv;j++){const k=Math.round(w[3*j]*1e4)+','+Math.round(w[3*j+1]*1e4)+','+Math.round(w[3*j+2]*1e4);let x=weld.get(k);if(x===undefined)weld.set(k,x=j);id[j]=x}
  const edges=new Map()
  for(let t=0;t<it.nt;t++)for(let r=0;r<3;r++){const a=id[S.vid(it,3*t+r)],b=id[S.vid(it,3*t+(r+1)%3)];if(a===b)continue;const k=a<b?a*1048576+b:b*1048576+a;edges.set(k,(edges.get(k)||0)+1)}
  for(const [k,n] of edges){
   if(n!==1)continue
   const a=3*Math.floor(k/1048576),b=3*(k%1048576),qa=dot(w,a),qb=dot(w,b)
   if(Math.abs(qa-qb)>.5*Math.hypot(w[a]-w[b],w[a+1]-w[b+1],w[a+2]-w[b+2]))continue
   if(e-qa<=.5*span)add(it,a,qa);if(e-qb<=.5*span)add(it,b,qb)
  }
 }
 return {e,span,E1,E2,roots:[...cand.values()]}
}
// What lies below each root point along the mounting direction: buried, a slit to its mount, or open air.
function glueProbe(S,cl,pts,reach=.4){
 const {tag,dir}=cl,[dx,dy,dz]=dir,own=new Set(cl.C.map(it=>it.k)),v=new T.Vector3(),tri=[],tt=[]
 const rb=new T.Box3();for(const p of pts)rb.expandByPoint(v.set(...p))
 const reg=rb.clone().union(rb.clone().translate(v.set(dx*reach,dy*reach,dz*reach))).expandByScalar(.03),{min,max}=reg
 for(const it of S.items){
  if(own.has(it.k)||it.decal||it.glass||it.tag===tag||it.tag==='pilot'||it.diag<.05||!it.b.intersectsBox(reg))continue
  const w=it.w
  for(let t=0;t<it.nt;t++){
   const a=3*S.vid(it,3*t),b=3*S.vid(it,3*t+1),c=3*S.vid(it,3*t+2)
   if(Math.max(w[a],w[b],w[c])<min.x||Math.min(w[a],w[b],w[c])>max.x||Math.max(w[a+1],w[b+1],w[c+1])<min.y||Math.min(w[a+1],w[b+1],w[c+1])>max.y||Math.max(w[a+2],w[b+2],w[c+2])<min.z||Math.min(w[a+2],w[b+2],w[c+2])>max.z)continue
   tri.push(w[a],w[a+1],w[a+2],w[b],w[b+1],w[b+2],w[c],w[c+1],w[c+2],it.or);tt.push(it.tag)
  }
 }
 const ok=MOUNT[tag]
 return pts.map(([sx0,sy0,sz0])=>{
  if(S.inside(sx0,sy0,sz0))return {s:'in',g:0}
  const px=sx0-dx*.004,py=sy0-dy*.004,pz=sz0-dz*.004
  let best=Infinity,enter=false,bt=''
  for(let k=0,K=0;k<tri.length;k+=10,K++){
   const e1x=tri[k+3]-tri[k],e1y=tri[k+4]-tri[k+1],e1z=tri[k+5]-tri[k+2],e2x=tri[k+6]-tri[k],e2y=tri[k+7]-tri[k+1],e2z=tri[k+8]-tri[k+2]
   const hx=dy*e2z-dz*e2y,hy=dz*e2x-dx*e2z,hz=dx*e2y-dy*e2x,det=e1x*hx+e1y*hy+e1z*hz
   if(det>-1e-12&&det<1e-12)continue
   const f=1/det,sx=px-tri[k],sy=py-tri[k+1],sz=pz-tri[k+2],u=f*(sx*hx+sy*hy+sz*hz);if(u<0||u>1)continue
   const qx=sy*e1z-sz*e1y,qy=sz*e1x-sx*e1z,qz=sx*e1y-sy*e1x,w2=f*(dx*qx+dy*qy+dz*qz);if(w2<0||u+w2>1)continue
   const t=f*(e2x*qx+e2y*qy+e2z*qz);if(t<0||t>=best)continue
   best=t;bt=tt[K];enter=((e1y*e2z-e1z*e2y)*dx+(e1z*e2x-e1x*e2z)*dy+(e1x*e2y-e1y*e2x)*dz)*tri[k+9]<0
  }
  if(best>reach+.004)return {s:'free',g:reach}
  if(!enter)return {s:'in',g:0}
  return {s:ok.includes(bt)?'gap':'alien',g:Math.max(0,best-.004),h:bt}
 })
}
// Stretch the root strip of a part by the gaps found under its root points.
function glueStretch(S,cl,R,smp,depth=.014,sig=.1){
 const {C,tag,dir}=cl,[dx,dy,dz]=dir,{e,span,E1,E2}=R,plate=['wing','htail','canard','fin'].includes(tag),v=new T.Vector3(),n3=new T.Vector3()
 const dot=(w,j)=>w[j]*dx+w[j+1]*dy+w[j+2]*dz,pu=(w,j,E)=>w[j]*E[0]+w[j+1]*E[1]+w[j+2]*E[2]
 const pts=smp.map(([p,g])=>[p[0]*E1[0]+p[1]*E1[1]+p[2]*E1[2],p[0]*E2[0]+p[1]*E2[1]+p[2]*E2[2],g+depth])
 let Dm=0;for(const s of pts)Dm=Math.max(Dm,s[2])
 const band=plate?Math.min(.5*span,Math.max(.06,1.6*Dm)):Math.min(.95*span,Math.max(.25*span,3*Dm,.08)),P=6,is2=1/(sig*sig)
 for(const it of C){
  const w=it.w,m=it.m,nv=w.length/3,Mi=it.M.clone().invert(),map=plate?glueUV(it):null
  let geo=null,pos,nor,uv,N,Ni
  for(let j=0;j<nv;j++){
   const s=e-dot(w,3*j);if(s>=band)continue
   const u1=pu(w,3*j,E1),u2=pu(w,3*j,E2)
   let SP=0,g1=0,g2=0
   for(const [s1,s2,d] of pts){const r1=u1-s1,r2=u2-s2,r=(r1*r1+r2*r2)*is2;if(r>9)continue;const aP=(d*Math.exp(-r))**P;SP+=aP;g1-=2*aP*r1*is2;g2-=2*aP*r2*is2}
   if(SP<1e-30)continue
   const D=SP**(1/P),t=s/band,wt=1-t*t*(3-2*t),disp=D*wt;if(disp<1e-6)continue
   if(!geo){
    if(!m.userData.own){m.geometry=m.geometry.clone();m.userData.own=1}
    geo=m.geometry;pos=geo.attributes.position;nor=geo.attributes.normal;uv=geo.attributes.uv
    N=new T.Matrix3().getNormalMatrix(it.M);Ni=new T.Matrix3().getNormalMatrix(Mi)
   }
   w[3*j]+=dx*disp;w[3*j+1]+=dy*disp;w[3*j+2]+=dz*disp
   v.set(w[3*j],w[3*j+1],w[3*j+2]).applyMatrix4(Mi);pos.setXYZ(j,v.x,v.y,v.z)
   if(map){const [cu,cv]=map;uv.setXY(j,uv.getX(j)+(cu[0]*dx+cu[1]*dy+cu[2]*dz)*disp,uv.getY(j)+(cv[0]*dx+cv[1]*dy+cv[2]*dz)*disp)}
   if(nor){
    // normals follow the stretch: n' = J^-T n with J = I + dir (x) grad(D*wt)
    const dw=-6*t*(1-t)/band,k1=wt*D/SP*g1,k2=wt*D/SP*g2,Gx=k1*E1[0]+k2*E2[0]-D*dw*dx,Gy=k1*E1[1]+k2*E2[1]-D*dw*dy,Gz=k1*E1[2]+k2*E2[2]-D*dw*dz
    n3.fromBufferAttribute(nor,j).applyMatrix3(N)
    const c=(n3.x*dx+n3.y*dy+n3.z*dz)/(1+Gx*dx+Gy*dy+Gz*dz)
    n3.set(n3.x-Gx*c,n3.y-Gy*c,n3.z-Gz*c).applyMatrix3(Ni).normalize();nor.setXYZ(j,n3.x,n3.y,n3.z)
   }
  }
  if(geo){pos.needsUpdate=true;if(nor)nor.needsUpdate=true;if(map)uv.needsUpdate=true;geo.computeBoundingSphere();geo.computeBoundingBox()}
 }
 return Dm
}
// planar texture coordinates (plates) are refitted so the paint stays put while the root extends
function glueUV(it){
 const uv=it.m.geometry.attributes.uv;if(!uv||!it.m.material.map||it.decal)return null
 const w=it.w,n=w.length/3,A=Array.from({length:4},()=>[0,0,0,0]),B=[[0,0,0,0],[0,0,0,0]]
 for(let j=0;j<n;j++){const r=[w[3*j],w[3*j+1],w[3*j+2],1],t=[uv.getX(j),uv.getY(j)];for(let a=0;a<4;a++){for(let b=0;b<4;b++)A[a][b]+=r[a]*r[b];B[0][a]+=r[a]*t[0];B[1][a]+=r[a]*t[1]}}
 for(let a=0;a<3;a++)A[a][a]+=1e-9
 const solve=y=>{const m=A.map((r,k)=>[...r,y[k]]);for(let c=0;c<4;c++){let piv=c;for(let r=c+1;r<4;r++)if(Math.abs(m[r][c])>Math.abs(m[piv][c]))piv=r;[m[c],m[piv]]=[m[piv],m[c]];if(Math.abs(m[c][c])<1e-12)return null;for(let r=0;r<4;r++)if(r!==c){const f=m[r][c]/m[c][c];for(let k=c;k<5;k++)m[r][k]-=f*m[c][k]}}return m.map((r,k)=>r[4]/r[k])}
 const cu=solve(B[0]),cv=solve(B[1]);if(!cu||!cv)return null
 let err=0,lo=[1e9,1e9],hi=[-1e9,-1e9]
 for(let j=0;j<n;j++){const x=w[3*j],y=w[3*j+1],z=w[3*j+2],u=uv.getX(j),t=uv.getY(j);err=Math.max(err,Math.abs(cu[0]*x+cu[1]*y+cu[2]*z+cu[3]-u),Math.abs(cv[0]*x+cv[1]*y+cv[2]*z+cv[3]-t));lo[0]=Math.min(lo[0],u);lo[1]=Math.min(lo[1],t);hi[0]=Math.max(hi[0],u);hi[1]=Math.max(hi[1],t)}
 return err<.01*Math.max(hi[0]-lo[0],hi[1]-lo[1],1e-6)?[cu,cv]:null
}
// spec: which parts to glue for this model, e.g. 'canopy0,fin0' (tag+side, any index) or 'all'
function glue(p,spec,o={}){
 if(!spec)return p
 const S=gluePrep(p),want=spec==='all'?null:new Set(spec.split(',')),slit=o.slit??{canopy:.25},report=[]
 for(const cl of S.clusters){
  if(want&&!want.has(cl.tag+cl.side)&&!want.has(cl.key))continue
  const R=glueRoots(S,cl);if(!R)continue
  const pts=R.roots.map(r=>{const w=S.items[r.it].w;return [w[3*r.j],w[3*r.j+1],w[3*r.j+2]]}),st=glueProbe(S,cl,pts)
  const smp=[];pts.forEach((p,k)=>{if(st[k].s==='gap'&&st[k].g<=(slit[cl.tag]??.12))smp.push([p,st[k].g])})
  const Dm=smp.length&&!o.dry?glueStretch(S,cl,R,smp):0
  report.push({key:cl.key,n:pts.length,glued:smp.length,max:+(smp.reduce((a,s)=>Math.max(a,s[1]),0)).toFixed(4)})
 }
 p.userData.glue=report
 return p
}
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
function compact(p){
 p.updateMatrixWorld(true);let sets={}
 p.traverse(m=>{if(!m.isMesh||m.material.vertexColors||m.material.transparent||m.material.map)return
 let a=m.material,key=[a.type,a.color.getHex(),a.metalness,a.roughness,a.side,a.flatShading,a.emissive?.getHex(),Object.keys(m.geometry.attributes).sort().join(':')].join('_')
 let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()
 g.applyMatrix4(m.matrixWorld)
 if(m.matrixWorld.determinant()<0)for(let attr of Object.values(g.attributes)){let n=attr.itemSize,v=attr.array;for(let j=0;j<v.length;j+=3*n)for(let k=j;k<j+n;k++){let t=v[k];v[k]=v[k+n];v[k+n]=t}}
 ;(sets[key]??=[]).push([m,g])})
 for(let a of Object.values(sets)){mesh(p,mergeGeometries(a.map(v=>v[1])),a[0][0].material,0,0,0);for(let [m,g] of a){m.removeFromParent();m.geometry.dispose();g.dispose()}}
 return p
}
let sun=new T.DirectionalLight(0xfff3db,1.8);sun.position.set(-6,9,5);scene.add(sun,new T.HemisphereLight(0xe5f2ff,0xb3a797,.87))
