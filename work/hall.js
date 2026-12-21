const hall=group(scene),white=mat(0xe1e7eb),beam=mat(0x9caeb9,.33),navy=mat(0x283b4c),light=new T.MeshBasicMaterial({color:0xffffff})
scene.background=new T.Color(0xddeaf2);scene.fog=new T.Fog(0xdce9f1,10,36)
let sky=new T.MeshBasicMaterial({map:paint((c,w,h)=>{let gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#84b7dd');gr.addColorStop(.7,'#effaff');gr.addColorStop(1,'#abc3d1');c.fillStyle=gr;c.fillRect(0,0,w,h)})})
box(hall,0xabb9c4,0,-2.11,0,80,.12,80)
for(let j=-12;j<=12;j++){
 box(hall,beam,j*2,-2.045,0,.015,.01,50);box(hall,beam,0,-2.045,j*2,50,.01,.015)
}
for(let k=0;k<4;k++){
 let wall=group(hall);wall.rotation.y=pi*k/2
 box(wall,sky,0,3,-12,25,12,.1)
 box(wall,white,0,-1.39,-11.85,24,1.42,.2)
 box(wall,navy,0,-.71,-11.67,24,.08,.14)
 for(let j=-6;j<=6;j++){
 let x=j*2
 box(wall,beam,x,3,-11.78,.09,11,.13)
 if(j%3==0){
 box(wall,white,x,3,-11.5,.37,11,.6)
 for(let t of sides)rod(wall,white,[x,2,-11.25],[x+t*2.9,6,-11.25],.135)
 }}
 for(let y=1;y<8;y+=1.84)box(wall,white,0,y,-11.69,24,.078,.12)
 for(let j of [-1,1]){let x=j*4
 box(wall,navy,x,3.73,-11.19,1.75,4.95,.08);box(wall,Y,x,1.33,-11.13,1.75,.16,.04)
 label(wall,'0'+(k*2+(j+3)/2),x,2.36,-11.11,1.17,1,'#ffffff')
 label(wall,'H A N G A R',x,3.18,-11.1,1.23,.18,'#ffffff')}
}
const roof=group(scene)
for(let x=-12;x<=12;x+=3){
 for(let y of [5.5,6.55])box(roof,beam,x,y,0,.23,.2,25)
 for(let z=-12;z<12;z+=2)rod(roof,beam,[x,z%4?5.5:6.55,z],[x,z%4?6.55:5.5,z+2],.074)
 box(roof,light,x,5.34,0,.18,.09,22)
 box(roof,white,x,6.8,0,2.37,.18,25)
}
compact(roof)
roof.rotation.y=.23
function shadow(x,y,z,w,h,alpha){let map=paint((c,a,b)=>{let g=c.createRadialGradient(a/2,b/2,0,a/2,b/2,b/2);g.addColorStop(0,'rgba(14,24,38,'+alpha+')');g.addColorStop(1,'rgba(24,35,47,0)');c.fillStyle=g;c.fillRect(0,0,a,b)},128,128)
mesh(hall,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z).rotation.x=-pi/2}
shadow(0,-2.03,0,10,10,.84)
cyl(hall,navy,0,-1.795,0,3.26,.48)
cyl(hall,Y,0,-1.57,0,3.28,.066)
cyl(hall,0xcdd6db,0,-1.45,0,3.31,.175)
for(let r of [2.78,3.14])mesh(hall,new T.TorusGeometry(r,.011,6,160),beam,0,-1.361,0).rotation.x=pi/2
for(let j=0;j<120;j++){let g=group(hall);g.rotation.y=j*pi/60;box(g,j%10?beam:navy,0,-1.358,2.97,.021,.01,j%10?.074:.21)}
shadow(.12,-1.35,.1,5.6,4.1,.57)
compact(hall)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true
sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-3.6,right:3.6,bottom:-3.6,top:3.6,near:4,far:21})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.bias=-.0003
sun.shadow.normalBias=.012
sun.shadow.intensity=.62
hall.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.receiveShadow=true})
// Museum furniture: brass stanchions with velvet rope behind the plinth and a reading plaque.
{
 const brass=mat(0xc9a24b,.85,.26),rope=mat(0x7c1426,.05,.62),base=mat(0x2a3440,.6,.3)
 const posts=[]
 for(let a=-1.05;a<=1.051;a+=.35){const t=pi+a,x=4.35*Math.sin(t),z=4.35*Math.cos(t);posts.push([x,z])
  cyl(hall,base,x,-2.03,z,.2,.06);cyl(hall,brass,x,-1.55,z,.045,.98);ball(hall,brass,x,-1.03,z,.075)}
 for(let k=0;k<posts.length-1;k++){const [a,b]=[posts[k],posts[k+1]]
  loop(hall,rope,[[a[0],-1.1,a[1]],[(a[0]+b[0])/2,-1.38,(a[1]+b[1])/2],[b[0],-1.1,b[1]]],.028)}
}
const plaque=group(scene,-3.25,-2.05,-3.9);plaque.rotation.y=.42
cyl(plaque,mat(0x2a3440,.6,.3),0,.03,0,.28,.06);cyl(plaque,mat(0xc9a24b,.85,.26),0,.5,0,.035,.94)
const plaqueBoard=group(plaque,0,1.02,0);plaqueBoard.rotation.x=-.75
box(plaqueBoard,0x1c2733,0,0,-.02,.98,.62,.04)
let plaqueFace=mesh(plaqueBoard,new T.PlaneGeometry(.92,.56),new T.MeshBasicMaterial({color:0xffffff}),0,0,.002)
window.setPlaque=(code,name,title)=>{
 plaqueFace.material.map?.dispose()
 plaqueFace.material.map=paint((c,w,h)=>{c.fillStyle='#f4efe2';c.fillRect(0,0,w,h);c.strokeStyle='#b08a3c';c.lineWidth=10;c.strokeRect(14,14,w-28,h-28)
  c.fillStyle='#ffc637';c.fillRect(48,52,190,58);c.fillStyle='#122538';c.font='bold 38px monospace';c.fillText(code,62,95)
  c.font='bold 64px Arial';let n=name;while(c.measureText(n).width>w-100)n=n.slice(0,-1);c.fillText(n,48,190)
  c.font='32px Arial';c.fillStyle='#405365';c.fillText(title,48,250)
  c.font='bold 22px monospace';c.fillStyle='#8a6d2e';c.fillText(['YMT','F35','DST','PTL','T4'].includes(code)?'SPECIAL EXHIBIT  ·  特別展示':'HASEGAWA  ·  たまごひこーき',48,300)},1024,620)
 plaqueFace.material.needsUpdate=true
}
