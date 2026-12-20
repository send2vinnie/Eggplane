// Guest model. The bow faces -X and the bridge is above the waterline.
if(i===2199){
 const steel=mat(0x64728a,.41,.43),edge=mat(0x909daf,.52,.38),dark=mat(0x30394b,.48,.48),iron=mat(0x171e2c,.43,.5),black=mat(0x080c16,.18,.55),red=mat(0xc12322,.26,.4),brass=mat(0xbf9862,.57,.4)
 const lit=c=>new T.MeshBasicMaterial({color:c}),green=lit(0xbded43),blue=lit(0x32beff)
 const ring=(g,m,x,y,z,r,d)=>{const a=mesh(g,new T.TorusGeometry(r,d,10,72),m,x,y,z);a.rotation.y=pi/2;return a}
 const rows=[[-1.9,.413,.472,-.055],[-1.78,.587,.625,-.084],[-1.56,.772,.798,-.128],[-1.18,.921,.976,-.172],[-.56,1.05,1.112,-.184],[.06,1.075,1.154,-.177],[.66,1.008,1.062,-.158],[1.17,.817,.856,-.129],[1.49,.578,.592,-.099],[1.617,.41,.423,-.077]]
 const plating=mat(0xffffff,.29,.5)
 plating.map=paint((c,w,h)=>{
  let seed=2199
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let j=0;j<16;j++){
   const y=j*128
   c.fillStyle=j>=4&&j<12?'#647189':'#bd1f20';c.fillRect(0,y,w,129)
   for(let x=-75*(j%2);x<w;x+=184){
    c.fillStyle='rgba(5,10,21,'+rnd()*.12+')';c.fillRect(x,y,184,128)
    c.strokeStyle='#111623df';c.lineWidth=3;c.strokeRect(x,y,184,128)
    c.strokeStyle='#ffffff4a';c.lineWidth=1;c.strokeRect(x+2,y+2,180,124)
    for(let a of [6,177])for(let b of [6,121]){c.fillStyle='#151829aa';c.fillRect(x+a,y+b,3,3)}
    if(rnd()<.29)for(let k=0;k<6;k++){c.fillStyle='#151928b0';c.fillRect(x+20+k*9,y+13,7,18)}
   }
  }
  for(let j=0;j<85000;j++){c.fillStyle=j%2?'#ffffff0d':'#06081612';c.fillRect(rnd()*w,rnd()*h,2+rnd()*5,2)}
 },2048,2048)
 // Continuous swept shell. The upper edge of the mouth projects past the lower jaw.
 const sweep=(x,t)=>x-.208*t*Math.exp(-Math.pow((x+1.9)/.39,2))
 const shell=hull(p,plating,rows,128,46,'aft'),geo=shell.geometry,pos=geo.attributes.position
 for(let j=0;j<pos.count;j++)pos.setX(j,sweep(pos.getX(j),-Math.cos(2*pi*(j%129)/128)))
 geo.computeVertexNormals()
 const mouth=(a,t)=>[-1.9-.208*Math.cos(a)+t*(.491+.208*Math.cos(a)),-.055+(.413-.163*t)*Math.cos(a),(.472-.222*t)*Math.sin(a)]
 const wall=[],ix=[]
 for(let j=0;j<=128;j++){
  for(let t of [0,1])wall.push(...mouth(j*pi/64,t))
  let k=j*2;if(j)ix.push(k-2,k-1,k,k,k-1,k+1)
 }
 const inner=new T.BufferGeometry();inner.setAttribute('position',new T.Float32BufferAttribute(wall,3));inner.setIndex(ix);inner.computeVertexNormals()
 iron.side=T.DoubleSide;mesh(p,inner,iron,0,0,0)
 cyl(p,black,-1.403,-.055,0,.254,.026,'x')
 for(let j=0;j<32;j++)rod(p,dark,mouth(j*pi/16,0),mouth(j*pi/16,1),.009)
 loop(p,edge,Array.from({length:97},(_,j)=>mouth(j*pi/48,0)),.016)
 for(let t of [.16,.205,.247])ring(p,iron,-1.423,-.055,0,t,.009)
 // Raised bow with a circular fairlead.
 const prow=group(p,-2.031,.627,0)
 const lip=new T.Shape()
 lip.moveTo(-.144,.051);lip.quadraticCurveTo(-.19,-.046,-.075,-.287)
 lip.lineTo(.54,-.123);lip.lineTo(.605,.079);lip.quadraticCurveTo(.278,.002,.112,.092)
 lip.bezierCurveTo(.184,-.175,-.139,-.155,-.093,.054);lip.closePath()
 const stem=new T.ExtrudeGeometry(lip,{depth:.109,bevelSize:.021,bevelThickness:.019,bevelSegments:4})
 mesh(prow,stem,steel,0,0,-.0545)
 for(let s of sides){
  for(let k=0;k<2;k++)cyl(prow,iron,.206+.083*k,.013,s*.078,.031,.015,'z')
  for(let j=0;j<4;j++){
   const x=-.52+j*.143
   const {h,w,cy}=hullAt(rows,x),t=.806
   const vent=group(p,x,cy+h*t,s*w*Math.sqrt(1-t*t))
   vent.rotation.x=s*.92
   box(vent,dark,0,0,0,.105,.143,.024)
   for(let k=-1;k<=1;k++)box(vent,iron,k*.029,0,.014*s,.018,.118,.009)
  }
 }
 ball(p,red,-.915,-1.119,0,.411,.207,.348)
 // Stepped armoured decks and the two forward batteries.
 const tier=(g,m,x,y,z,r,h,k=1,depth=1,n=12)=>{
  const a=mesh(g,new T.CylinderGeometry(r*k,r,h,n),m,x,y,z);a.scale.z=depth;return a
 }
 // Continuous forecastle and walkways. Each station gives longitudinal
 // position, deck height, half-beam and depth to the lower armour belt.
 const deck=[[-2.005,.592,.104,.198],[-1.875,.631,.265,.261],[-1.666,.695,.437,.304],[-1.432,.749,.546,.302],[-1.185,.78,.604,.273],[-.86,.78,.659,.244],[-.719,.796,.698,.237],[-.559,.883,.738,.295],[-.309,.925,.774,.327],[.174,.944,.78,.343],[.563,.924,.728,.326],[.921,.82,.588,.302],[1.274,.68,.398,.249],[1.451,.523,.215,.21]]
 const deckPaint=mat(0xffffff,.28,.51)
 deckPaint.map=paint((c,w,h)=>{
  c.fillStyle='#8592a4';c.fillRect(0,0,w,h)
  for(let j=0;j<12;j++)for(let k=-1;k<13;k++){
   const x=168*k+(j%2)*84,y=j*64
   c.strokeStyle='#434e62';c.lineWidth=2;c.strokeRect(x,y,168,64)
   c.strokeStyle='#b3c0cc';c.lineWidth=1;c.strokeRect(x+2,y+2,164,60)
   c.fillStyle='#4b5467';for(let t of [7,160])for(let u of [7,57])c.fillRect(x+t,y+u,3,3)
  }
 },2048,768)
 function strip(m,section,flip=false){
  const pts=[],uv=[],indices=[]
  deck.forEach(([x,y,w,h],j)=>{
   for(const [dy,z] of section(w,h)){pts.push(x,y+dy,z);uv.push((x+2.005)/3.456,.5+z/1.6)}
   const n=2*j
   if(j)indices.push(n-2,n-1,n,n,n-1,n+1)
  })
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(flip?indices.reverse():indices);g.computeVertexNormals()
  mesh(p,g,m,0,0,0)
 }
 strip(deckPaint,w=>[[0,-w],[0,w]])
 strip(dark,(w,h)=>[[-h,-w*.79],[-h,w*.79]],true)
 for(let s of sides){
  strip(edge,w=>[[0,s*w],[-.038,s*(w+.016)]],s<0)
  strip(steel,(w,h)=>[[-.038,s*(w+.016)],[-h,s*w*.79]],s<0)
  loop(p,edge,deck.map(([x,y,w])=>[x,y+.013,s*(w-.009)]),.016)
  loop(p,dark,deck.map(([x,y,w])=>[x,y-.054,s*(w+.006)]),.009)
  for(let j of [3,4,5,7,8,9,10]){
   const [x,y,w]=deck[j]
   const slit=group(p,x,y-.097,s*(w-.023))
   slit.rotation.x=-s*.48
   box(slit,iron,0,0,0,.138,.052,.018)
   for(let k=-2;k<=2;k++)box(slit,edge,k*.025,0,s*.013,.006,.047,.009)
  }
 }
 for(const [x,y,w,h] of [deck[0],deck.at(-1)]){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([[0,w],[-.038,w+.016],[-h,w*.79],[-h,-w*.79],[-.038,-w-.016],[0,-w]].flatMap(([a,b])=>[x,y+a,b]),3))
  const faces=[0,1,2,0,2,3,0,3,4,0,4,5]
  g.setIndex(x<0?faces.reverse():faces);g.computeVertexNormals();mesh(p,g,steel,0,0,0)
 }
 const mounts=[[-1.081,.798,.379,.129],[-.41,.986,.434,.225],[.298,.959,.498,.129]]
 for(const [x,y,r,depth] of mounts){
  tier(p,dark,x,y-depth/2,0,r,depth,1,.94);tier(p,steel,x,y,0,r,.051,.97,.94)
 }
 const forecastle=p.children.slice()
 function battery([x,platform],elevation){
  // Seat the rotating ring on the top plate with a slight overlap.
  const y=platform+.051/2
  const g=group(p,x,y,0)
  cyl(g,iron,0,.018,0,.298,.055)
  tier(g,steel,0,.143,0,.365,.242,.723,1.055,8).rotation.y=pi/8
  tier(g,edge,0,.268,0,.266,.018,.98,1.05,8).rotation.y=pi/8
  for(const s of sides){
   box(g,dark,.036,.12,s*.312,.116,.058,.016)
   for(let k=0;k<3;k++)box(g,edge,k*.033,.116,s*.323,.007,.042,.012)
  }
  for(let s of sides){
   for(let j=0;j<4;j++)box(g,edge,-.17+j*.09,.061,s*.313,.062,.013,.013)
   box(g,dark,.103,.281,s*.104,.124,.014,.087)
   box(g,steel,.103,.292,s*.104,.105,.011,.069)
  }
  for(let a of [-1,0,1]){
   const b=group(g,-.208,.146,a*.141);b.rotation.z=-elevation
   ball(b,iron,0,0,0,.081,.079,.064)
   cyl(b,dark,-.164,0,0,.046,.324,'x',.059)
   cyl(b,edge,-.412,0,0,.029,.291,'x',.04)
   for(const x of [-.292,-.327,-.558])cyl(b,iron,x,0,0,x<-.5?.037:.049,.02,'x')
   cyl(b,black,-.57,0,0,.024,.008,'x')
  }
 }
 battery(mounts[0],.192);battery(mounts[1],.26)
 // Bridge decks, lit window strips, signal yards and paired lattice arrays.
 const tower=group(p,.345,.974,0)
 tier(tower,steel,0,.218,0,.452,.49,.64,1.1,10)
 for(const [y,r] of [[.101,.495],[.314,.414],[.495,.367],[.699,.297]]){
  tier(tower,dark,0,y,0,r,.054,.96,1.14)
  tier(tower,edge,0,y+.034,0,r,.022,.99,1.14)
  if(y>.4){
   tier(tower,iron,0,y+.101,0,r*.82,.13,.95,1.13,32)
   for(let j=-6;j<=6;j++){
    let a=j*.23
    box(tower,green,-r*.66*Math.cos(a),y+.102,r*.75*Math.sin(a),r*.325,.065,.14*r).rotation.y=a
   }
   tier(tower,steel,0,y+.185,0,r*.997,.056,.76,1.14)
  }
 }
 cyl(tower,dark,0,.934,0,.109,.128);cyl(tower,edge,0,1.045,0,.042,.164)
 for(const s of sides){
  box(tower,steel,.052,.352,s*.459,.261,.142,.31)
  rod(tower,dark,[0,.138,s*.439],[0,.654,s*.799],.021)
  rod(tower,edge,[0,.654,s*.54],[0,.654,s*1.037],.012)
  rod(tower,dark,[-.254,.654,s*.801],[.169,.654,s*.801],.014)
  ball(tower,steel,0,.66,s*.801,.059,.043,.043)
  rod(tower,dark,[0,.939,0],[0,.976,s*.59],.019)
  const radar=group(tower,0,.998,s*.501);radar.rotation.x=-s*.084
  for(let j=-6;j<=6;j++)box(radar,brass,0,0,j*.034,.014,.136,.008)
  for(let j=-2;j<=2;j++)box(radar,j===0?brass:dark,0,j*.033,0,.015,.009,.423)
  cyl(tower,edge,0,.946,s*.102,.021,.237)
 }
 for(let s of sides){
  for(let j=0;j<2;j++){
   const y=.167+.209*j,z=s*(.433-.067*j)
   box(tower,dark,.007,y,z,.427,.075,.125)
   for(let k=-2;k<=2;k++)box(tower,edge,k*.075,y+.043,z,.041,.009,.095)
  }
  const g=group(p,.71,.716,s*.59)
  cyl(g,iron,0,0,0,.156,.095)
  tier(g,steel,0,.083,0,.139,.123,.83,1,8)
  for(let k of [-1,1])rod(g,edge,[0,.094,k*.037],[-.263,.154,k*.037],.022)
 }
 // Sloping funnel with fluted jacket and concentric grille.
 const stack=group(p,1.017,.722,0);stack.rotation.z=-.305
 for(const [y,r,h,m] of [[0,.337,.31,steel],[.232,.29,.29,dark],[.441,.24,.257,iron],[.642,.258,.154,red],[.726,.229,.02,black]])cyl(stack,m,0,y,0,r,h)
 for(let j=0;j<24;j++)cyl(stack,steel,.241*Math.cos(j*pi/12),.452,.241*Math.sin(j*pi/12),.012,.199)
 for(let k=-4;k<=4;k++)box(stack,dark,k*.045,.741,0,.016,.019,2*Math.sqrt(.046-k*k*.002))
 // Bilge blisters, armour sponsons and painted anchors.
 for(const s of sides){
  ball(p,red,.69,-.787,s*.774,.39,.139,.166)
  for(const x of [-.522,.752]){
   let z=hullAt(rows,x).w-.047
   ball(p,dark,x,.112,s*z,.219,.079,.069)
   box(p,steel,x,.129,s*(z+.043),.317,.044,.046)
   for(let j=-2;j<=2;j++)box(p,black,x+.048*j,.129,s*(z+.069),.027,.018,.008)
  }
  const anchor=mat(0xffffff);anchor.transparent=true;anchor.side=T.DoubleSide;anchor.depthWrite=false
  anchor.map=paint(c=>{
   c.strokeStyle=c.fillStyle='white';c.lineWidth=13;c.beginPath();c.arc(128,38,23,0,2*pi);c.moveTo(128,60);c.lineTo(128,222);c.moveTo(84,95);c.lineTo(172,95);c.moveTo(38,155);c.quadraticCurveTo(128,279,218,155);c.stroke()
   for(let x of [1,-1]){c.beginPath();c.moveTo(128+x*103,129);c.lineTo(128+x*57,157);c.lineTo(128+x*96,187);c.fill()}
  },256,256)
  const ag=new T.PlaneGeometry(1,1,24,24),ap=ag.attributes.position
  for(let j=0;j<ap.count;j++){
   const x=-1.351+.32*ap.getX(j),y=.166+.367*ap.getY(j),{h,w,cy}=hullAt(rows,x),t=(y-cy)/h
   ap.setXYZ(j,sweep(x,t),y,s*(w*Math.sqrt(1-t*t)+.007))
  }
  ag.computeVertexNormals();mesh(p,ag,anchor,0,0,0)
 }
 const engine=group(p,1.59,-.077,0)
 cyl(engine,dark,.039,0,0,.458,.198,'x')
 cyl(engine,red,.182,0,0,.439,.142,'x',.469)
 cyl(engine,iron,.29,0,0,.376,.144,'x',.419)
 ring(engine,edge,.36,0,0,.362,.025)
 for(let j=0;j<32;j++){
  const g=group(engine);g.rotation.x=j*pi/16
  box(g,steel,.368,.275,0,.027,.146,.014)
  if(j%8===4){
   rod(g,dark,[-.333,.301,0],[.201,.893,0],.062)
   rod(g,edge,[.023,.893,0],[.443,.893,0],.038)
   ball(g,steel,.225,.893,0,.212,.048,.073)
  }
 }
 cyl(engine,blue,.37,0,0,.194,.014,'x')
 ring(engine,lit(0x97faff),.381,0,0,.144,.021)
 ball(engine,lit(0xf4ffff),.393,0,0,.031,.101,.101)
 // Nested translucent shells give the ion stream depth from every angle.
 // Vertex alpha fades each layer independently, including in the GLB.
 function plasma(radius,length,color,alpha,order){
  const xyz=[],rgba=[],tri=[],steps=40,n=48
  for(let j=0;j<=steps;j++){
   const t=j/steps
   for(let k=0;k<=n;k++){
    const a=2*pi*k/n,noise=Math.sin(7*a+5*t)+.47*Math.sin(13*a-9*t)+.3*Math.sin(23*a+3*t)
    const r=radius*(1+.2*Math.sin(8*t)*Math.exp(-3*t))*Math.pow(1-t,.68)*(1+.08*noise*t)
    xyz.push(.379+length*t*(1+.078*noise),r*Math.cos(a),r*Math.sin(a))
    rgba.push(...color.toArray(),alpha*Math.pow(1-t,1.22)*(.87+.13*noise))
    const b=j*(n+1)+k
    if(j&&k)tri.push(b-n-2,b-n-1,b,b-n-2,b,b-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
  g.setIndex(tri);g.computeVertexNormals()
  const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide})
  mesh(engine,g,m,0,0,0).renderOrder=order
 }
 plasma(.324,1.21,new T.Color(0x175cff),.29,1)
 plasma(.251,1.08,new T.Color(0x008aff),.68,2)
 plasma(.187,.89,new T.Color(0x29deff),.85,3)
 plasma(.129,.702,new T.Color(0xe4ffff),1,4)
 // Give the forecastle a rising sheer ahead of the first barbette.
 // Deform in ship space so the lip, hawse holes, lining and shell stay joined.
 p.updateMatrixWorld(true)
 const worldToShip=p.matrixWorld.clone().invert(),v=new T.Vector3()
 for(const section of forecastle)section.traverse(m=>{
  if(!m.isMesh)return
  const local=new T.Matrix4().multiplyMatrices(worldToShip,m.matrixWorld)
  const inv=local.clone().invert(),g=m.geometry,a=g.attributes.position
  let moved=false
  for(let j=0;j<a.count;j++){
   v.fromBufferAttribute(a,j).applyMatrix4(local)
   if(v.x>=-1.34)continue
   const run=(-v.x-1.34)/.84
   const lift=.369*run*run*T.MathUtils.smoothstep(v.y,-.45,.46)
   if(!lift)continue
   v.y+=lift
   v.applyMatrix4(inv)
   a.setXYZ(j,v.x,v.y,v.z)
   moved=true
  }
  if(moved){a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}
 })
 return p
}
