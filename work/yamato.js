// Guest model. The bow faces -X and the bridge is above the waterline.
if(i===2199){
 const steel=mat(0x788698,.41,.43),edge=mat(0x909daf,.52,.38),dark=mat(0x30394b,.48,.48),iron=mat(0x171e2c,.43,.5),black=mat(0x080c16,.18,.55),red=mat(0xb23f33,.26,.4),brass=mat(0xbf9862,.57,.4)
 const lit=c=>new T.MeshBasicMaterial({color:c}),green=lit(0xffe596),blue=lit(0x32beff)
 const ring=(g,m,x,y,z,r,d)=>{const a=mesh(g,new T.TorusGeometry(r,d,10,72),m,x,y,z);a.rotation.y=pi/2;return a}
 const rows=[[-1.9,.394,.454,.078],[-1.78,.508,.559,.041],[-1.56,.686,.677,-.049],[-1.18,.921,.976,-.172],[-.56,1.05,1.112,-.184],[.06,1.075,1.154,-.177],[.66,1.008,1.062,-.158],[1.17,.817,.856,-.129],[1.49,.578,.592,-.099],[1.617,.41,.423,-.077]]
 const plating=mat(0xffffff,.29,.5)
 plating.map=paint((c,w,h)=>{
  let seed=2199
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let j=0;j<8;j++){
   const y=j*128
   c.fillStyle=j<5?'#788595':'#b63c31';c.fillRect(0,y,w,129)
   for(let x=-75*(j%2);x<w;x+=184){
    c.fillStyle='rgba(5,10,21,'+rnd()*.12+')';c.fillRect(x,y,184,128)
    c.strokeStyle='#111623df';c.lineWidth=3;c.strokeRect(x,y,184,128)
    c.strokeStyle='#ffffff4a';c.lineWidth=1;c.strokeRect(x+2,y+2,180,124)
    for(let a of [6,177])for(let b of [6,121]){c.fillStyle='#151829aa';c.fillRect(x+a,y+b,3,3)}
    if(rnd()<.08)for(let k=0;k<6;k++){c.fillStyle='#151928b0';c.fillRect(x+20+k*9,y+13,7,18)}
   }
  }
  for(let j=0;j<85000;j++){c.fillStyle=j%2?'#ffffff0d':'#06081612';c.fillRect(rnd()*w,rnd()*h,2+rnd()*5,2)}
 },2048,1024)
 // Continuous swept shell. The upper edge of the mouth projects past the lower jaw.
 const sweep=(x,t)=>x-.114*t*Math.exp(-Math.pow((x+1.9)/.39,2))
 const shell=hull(p,plating,rows,128,84,'aft'),geo=shell.geometry,pos=geo.attributes.position
 // The chin curls back under the gun, then sweeps forward again to form
 // the red bulb. Keep it in the same skin, with no intersecting ellipsoids.
 const keel=new T.CatmullRomCurve3([[-1.786,-.316],[-1.715,-.415],[-1.788,-.527],[-1.851,-.682],[-1.785,-.879],[-1.471,-1.043],[-1.01,-1.145],[-.56,-1.234]].map(([x,y])=>new T.Vector3(x,y,0)))
 // Upper frames turn over the gunwale and descend to the timber deck.
 // The two sides and the planking share the same longitudinal stations.
 const deck=[[-1.9,.555,.118],[-1.81,.568,.242],[-1.65,.607,.385],[-1.432,.676,.49],[-1.185,.739,.577],[-.86,.747,.64],[-.719,.766,.66],[-.559,.856,.682],[-.309,.902,.713],[.174,.918,.723],[.563,.89,.666],[.921,.793,.547],[1.274,.664,.362],[1.451,.518,.176],[1.617,.325,.08]]
 const step=T.MathUtils.smoothstep,mix=T.MathUtils.lerp
 const frames=[]
 let stem
 function wrapFrame(x,q,base){
  const {h:floor,w}=hullAt(deck,x)
  const amount=Math.sin(Math.min(1,Math.max(0,(x+1.9)/.105))*pi/2)*(1-step(x,1.41,1.617))
  const front=1-step(x,-1.78,-.806)
  const notch=Math.sqrt(Math.max(0,1-((x+1.609)/.071)**2))
  const rise=.035+.142*front-.093*notch+.037*Math.exp(-((x+.59)**2)/.019)
  const crest=floor+rise,beam=w+.068
  const a=12*pi/64,startY=q.cy+q.h*Math.sin(a),startZ=q.w*Math.cos(a)
  for(let j=45;j<=83;j++){
   const id=base+j,k=Math.min(j,128-j),side=j<64?1:-1
   let y,z
   if(k<=53){
    const t=(k-44)/9
    y=mix(startY,crest-.023,t)
    const tangent=-q.w*Math.tan(a)/q.h*(crest-.023-startY)
    z=mix(startZ,beam,t*t*(3-2*t))+tangent*t*(1-t)**2
   }else if(k===54){y=crest-.004;z=beam-.008}
   else if(k===55){y=crest;z=w+.016}
   else if(k===56){y=crest-.013;z=w}
   else {y=floor;z=w*(64-k)/7}
   // The rim curves around the nose in plan, with a scallop on the centreline.
   const r=Math.abs(z)/beam
   const bow=1-step(x,-1.79,-1.33)
   // Follow the sweep below the shoulder and turn into a rounded stem.
   const face=x-bow*(.138-.084*Math.min(1,r*r))
   const px=mix(pos.getX(id),face,step(k,44,54))
   // Roll the sides into one rounded stem. Cut the centre fairlead
   // down into that rim, with a short return to the recessed deck.
   const cap=1-step(x,-1.812,-1.763)
   const scallop=Math.sqrt(Math.max(0,1-(z/.086)**2))
   if(k>=56)y=mix(y,crest-.099*scallop,cap)
   if(k<=54)y-=.019*cap*step(k,44,52)
   pos.setXYZ(id,mix(pos.getX(id),px,amount),mix(pos.getY(id),y,amount),mix(pos.getZ(id),side*z,amount))
  }
  if(x<=-1.812)stem=base
  if(x>=-1.763&&x<=1.425)frames.push(base)
 }
 const uv=geo.attributes.uv
 for(let j=0;j<pos.count;j++){
  const x=pos.getX(j),t=-Math.cos(2*pi*(j%129)/128)
  const f=T.MathUtils.clamp((x+1.9)/1.34,0,1)
  const q=hullAt(rows,x),k=keel.getPoint(f)
  const blend=x>=-.56?0:Math.pow(Math.max(0,-t),2.75)
  const px=sweep(x,t)+(k.x-sweep(x,-1))*blend
  const py=pos.getY(j)+(k.y-q.cy+q.h)*blend
  pos.setXYZ(j,px,py,pos.getZ(j)*(1+.29*blend*Math.sin(pi*f)))
  if(j%129===128)wrapFrame(x,q,j-128)
 }
 // Fair the bow across and along the frames. Pin the cannon aperture,
 // fairleads and deck edge, so all their mating vertices stay coincident.
 const smooth=pos.array.slice()
 for(let pass=0;pass<20;pass++){
  smooth.set(pos.array)
  for(let row=1;row<79;row++)for(let j=10;j<=118;j++){
   const id=row*129+j,k=Math.min(j,128-j)
   const weight=.78*step(k,10,25)*(1-step(k,49,54))*(1-step(row,36,79))
   for(let c=3*id;c<3*id+3;c++){
    const along=smooth[c-387]+smooth[c+387]
    const across=smooth[c-3]+smooth[c+3]
    pos.array[c]=mix(smooth[c],.34*along+.16*across,weight)
   }
  }
 }
 geo.computeVertexNormals()
 const mouth=(a,t)=>[-1.9-.114*Math.cos(a)+t*(.179+.114*Math.cos(a)),.078+(.394-.083*t)*Math.cos(a),(.454-.133*t)*Math.sin(a)]
 const wall=[],ix=[]
 for(let j=0;j<=128;j++){
  for(let t of [0,1])wall.push(...mouth(j*pi/64,t))
  let k=j*2;if(j)ix.push(k-2,k-1,k,k,k-1,k+1)
 }
 const inner=new T.BufferGeometry();inner.setAttribute('position',new T.Float32BufferAttribute(wall,3));inner.setIndex(ix);inner.computeVertexNormals()
 const liner=mat(0x233b52,.48,.42);liner.side=T.DoubleSide;mesh(p,inner,liner,0,0,0)
 cyl(p,blue,-1.711,.078,0,.324,.024,'x')
 ball(p,lit(0xddffff),-1.731,.078,0,.045,.245,.245)
 for(let j=0;j<32;j++)rod(p,dark,mouth(j*pi/16,0),mouth(j*pi/16,1),.009)
 for(const [depth,color,radius] of [[0,edge,.021],[.15,dark,.012],[.83,blue,.009]])loop(p,color,Array.from({length:129},(_,j)=>mouth(j*pi/64,depth)),radius)
 ring(p,lit(0x69edff),-1.739,.078,0,.268,.018)
 ball(p,red,-.57,-1.157,0,.366,.156,.289)
 // Stepped armoured decks and the two forward batteries.
 const tier=(g,m,x,y,z,r,h,k=1,depth=1,n=12)=>{
  const a=mesh(g,new T.CylinderGeometry(r*k,r,h,n),m,x,y,z);a.scale.z=depth;return a
 }
 const deckPaint=mat(0xffffff,.28,.51)
 deckPaint.map=paint((c,w,h)=>{
  for(let j=0;j<32;j++){
   const y=j*24
   c.fillStyle=['#c69866','#d4a871','#bc8f5e','#cda574','#d2a06c'][j%5]
   c.fillRect(0,y,w,24)
   c.fillStyle='#795236';c.fillRect(0,y,w,2)
   for(let x=(j*137)%386;x<w;x+=386)c.fillRect(x,y,2,24)
  }
 },2048,768)
 // Replace the central triangles with timber, reusing the exact shell
 // positions. This keeps the recessed floor joined through the bow lift.
 const first=frames[0],last=frames.at(-1),keep=[],wood=[],pts=[]
 const indices=geo.index.array
 for(let i=0;i<indices.length;i+=3){
  const tri=[indices[i],indices[i+1],indices[i+2]]
  if(tri.every(k=>k>=first&&k<last+129&&k%129>=57&&k%129<=71)){
   for(const k of tri){
    const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k)
    wood.push(pts.length/3);pts.push(x,y,z)
   }
  }else keep.push(...tri)
 }
 geo.setIndex(keep)
 const timber=new T.BufferGeometry()
 timber.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 timber.setIndex(wood);timber.computeVertexNormals()
 mesh(p,timber,deckPaint,0,0,0)
 for(const j of [54,74]){
  const rail=frames.map(base=>new T.Vector3().fromBufferAttribute(pos,base+j))
  mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(rail),220,.009,8),edge,0,0,0)
 }
 // Line the curved centre cut with dark metal.
 const fairlead=[]
 for(let j=61;j<=67;j++){
  const v=new T.Vector3().fromBufferAttribute(pos,stem+j)
  fairlead.push([v.x-.006,v.y+.004,v.z])
 }
 loop(p,iron,fairlead,.015)
 const mounts=[[-1.081,.769,.379,.129],[-.41,.986,.434,.225],[.298,.959,.498,.129]]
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
 const tower=group(p,.158,.974,0)
 tower.scale.set(.843,.932,.867)
 // Faceted command decks and trapezoidal forward window bays.
 function armour(g,m,x,y,z,w,h,d,taper=1){
  const boxGeo=new T.BoxGeometry(w,h,d),a=boxGeo.attributes.position
  for(let j=0;j<a.count;j++)if(a.getY(j)>0){a.setX(j,a.getX(j)*taper);a.setZ(j,a.getZ(j)*taper)}
  boxGeo.computeVertexNormals();return mesh(g,boxGeo,m,x,y,z)
 }
 armour(tower,steel,0,.312,0,.649,.736,.682,.6)
 for(const [y,w] of [[.443,.708],[.839,.563]]){
  armour(tower,dark,0,y,0,.64*w,.135,w*.75,1.39)
  armour(tower,steel,0,y+.15,0,.93*w,.188,w*1.08,.81)
  for(let j=-2;j<=2;j++){
   const frame=group(tower,-w*.425,y+.147,j*w*.166)
   frame.rotation.z=-.3
   box(frame,iron,0,0,0,.034,.147,w*.156)
   box(frame,green,-.019,0,0,.009,.112,w*.119)
  }
  armour(tower,edge,0,y+.249,0,w*.77,.032,w*.922)
 }
 armour(tower,steel,0,.747,0,.451,.239,.486,.79)
 for(let j=-1;j<=1;j++)box(tower,dark,-.208,.747,j*.111,.035,.072,.069).rotation.z=-.166
 cyl(tower,dark,0,1.121,0,.13,.088)
 cyl(tower,edge,0,1.194,0,.119,.084,'y',.104)
 box(tower,green,-.113,1.195,0,.023,.047,.136)
 cyl(tower,iron,0,1.299,0,.009,.146);ball(tower,edge,0,1.382,0,.027)
 for(const s of sides){
  for(let j=0;j<3;j++){
   const y=.08+.172*j,z=s*(.376-.046*j)
   armour(tower,steel,.043,y,z,.314,.129,.182,.91)
   for(let k=-2;k<=2;k++)box(tower,dark,.034+k*.03,y,z+s*.089,.012,.078,.009)
  }
  box(tower,steel,.067,.594,s*.405,.247,.146,.193)
  box(tower,green,-.058,.596,s*.408,.012,.072,.114)
  rod(tower,edge,[0,.784,s*.18],[.111,.762,s*.942],.017)
  ball(tower,dark,.111,.762,s*.942,.083,.016,.024)
  rod(tower,dark,[0,.991,0],[0,.991,s*.611],.029)
  const radar=group(tower,0,1.114,s*.536)
  box(radar,dark,0,0,0,.071,.147,.512)
  for(let j=-8;j<=8;j++)box(radar,edge,-.037,0,j*.027,.015,.103,.013)
  box(tower,dark,0,.979,s*.562,.066,.204,.102)
  rod(tower,edge,[0,1.171,s*.077],[.053,1.337,s*.138],.009)
 }
 // Sloping funnel with fluted jacket and concentric grille.
 const stack=group(p,.609,.905,0);stack.rotation.z=-.305;stack.scale.setScalar(.81)
 for(const [y,r,h,m] of [[0,.337,.31,steel],[.232,.29,.29,dark],[.441,.24,.257,iron],[.642,.258,.154,red],[.726,.229,.02,black]])cyl(stack,m,0,y,0,r,h)
 for(let j=0;j<24;j++)cyl(stack,steel,.241*Math.cos(j*pi/12),.452,.241*Math.sin(j*pi/12),.012,.199)
 for(let k=-4;k<=4;k++)box(stack,dark,k*.045,.741,0,.016,.019,2*Math.sqrt(.046-k*k*.002))
 // Bilge blisters, armour sponsons and painted anchors.
 for(const s of sides){
  ball(p,red,.69,-.787,s*.774,.39,.139,.166)
  for(const x of [-.48]){
   let z=hullAt(rows,x).w-.047
   ball(p,steel,x,.028,s*z,.205,.112,.14)
   box(p,dark,x,.028,s*(z+.122),.31,.055,.024)
   for(let j=-1;j<=1;j++)box(p,green,x+.092*j,.028,s*(z+.136),.075,.032,.012)
  }
  for(let j=0;j<5;j++){
   const x=-1.103+.101*j,q=hullAt(rows,x),y=.314
   const z=q.w*Math.sqrt(1-((y-q.cy)/q.h)**2)
   box(p,dark,x,y,s*z,.052,.074,.021).rotation.x=-s*.50
  }
  const anchor=mat(0xffffff);anchor.transparent=true;anchor.side=T.DoubleSide;anchor.depthWrite=false
  anchor.map=paint(c=>{
   c.strokeStyle=c.fillStyle='#ffcc61';c.lineWidth=13;c.beginPath();c.arc(128,38,23,0,2*pi);c.moveTo(128,60);c.lineTo(128,222);c.moveTo(84,95);c.lineTo(172,95);c.moveTo(38,155);c.quadraticCurveTo(128,279,218,155);c.stroke()
   for(let x of [1,-1]){c.beginPath();c.moveTo(128+x*103,129);c.lineTo(128+x*57,157);c.lineTo(128+x*96,187);c.fill()}
  },256,256)
  const ag=new T.PlaneGeometry(1,1,24,24),ap=ag.attributes.position
  for(let j=0;j<ap.count;j++){
   const x=-1.351+.163*ap.getX(j),y=.166+.367*ap.getY(j),{h,w,cy}=hullAt(rows,x),t=(y-cy)/h
   ap.setXYZ(j,sweep(x,t),y,s*(w*Math.sqrt(1-t*t)+.007))
  }
  ag.computeVertexNormals();forecastle.push(mesh(p,ag,anchor,0,0,0))
 }
 const engine=group(p,1.59,-.077,0)
 cyl(engine,dark,.039,0,0,.458,.198,'x')
 cyl(engine,dark,.182,0,0,.439,.142,'x',.469)
 cyl(engine,steel,.29,0,0,.376,.144,'x',.419)
 ring(engine,edge,.36,0,0,.362,.025)
 for(let j=0;j<32;j++){
  const g=group(engine);g.rotation.x=j*pi/16
  box(g,steel,.368,.275,0,.027,.146,.014)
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
 // Aft barbette and stern-facing triple turret.
 tier(p,steel,1.249,.7,0,.328,.238,.87)
 const rear=group(p,1.249,.818,0)
 tier(rear,iron,0,.019,0,.245,.049)
 armour(rear,steel,0,.127,0,.431,.189,.455,.71)
 for(let j=-1;j<=1;j++){
  const tube=group(rear,.114,.122,j*.114);tube.rotation.z=.323
  cyl(tube,dark,.185,0,0,.046,.372,'x',.033)
  cyl(tube,black,.374,0,0,.026,.009,'x')
 }
 const gold=mat(0xe9b44a,.42,.34)
 for(const s of sides){
  const flank=group(p);flank.scale.z=s
  // Swept wings, gold tip tanks and the smaller pair of stern planes.
  const wing=group(flank,0,-.047,0);wing.rotation.x=.098
  poly(wing,steel,[[-.193,.899],[.507,2.16],[.843,2.16],[.745,.895]],.061)
  ball(wing,gold,.675,0,2.159,.339,.072,.075)
  for(let j=0;j<2;j++)rod(wing,dark,[.415+j*.183,.055,1.145],[.649+j*.123,.055,2.105],.006)
  const tail=group(flank,0,-.102,0);tail.rotation.x=.279
  poly(tail,steel,[[1.211,.334],[1.826,1.167],[2.02,1.167],[1.678,.301]],.04)
  ball(tail,edge,1.941,0,1.17,.224,.039,.053)
  const fin=group(flank,1.446,.21,.28);fin.rotation.x=.385
  poly(fin,steel,[[-.15,0],[.284,.884],[.453,.884],[.251,0]],.035,true)
  ball(fin,edge,.368,.884,0,.203,.045,.072)
  // Elevated secondary gun galleries with staggered rows of domes.
  armour(flank,steel,.31,.562,.736,1.01,.539,.379,.806)
  for(let row=0;row<2;row++)for(let j=0;j<(row?3:4);j++){
   const gun=group(flank,-.04+j*.226+row*.107,row?.622:.843,row?.926:.792)
   cyl(gun,dark,0,0,0,.109,.042)
   ball(gun,edge,0,.031,0,.095,.095,.096)
   rod(gun,iron,[0,.076,.028],[.098,.185,.221],.018)
  }
  rod(flank,steel,[.694,.848,.338],[.993,1.338,1.076],.033)
  ball(flank,edge,.993,1.338,1.076,.155,.027,.046)
  rod(flank,edge,[.909,1.338,1.076],[1.115,1.338,1.26],.014)
  ball(flank,red,.204,-1.011,.607,.442,.164,.229)
  const skid=group(flank,.56,-.994,.369);skid.rotation.x=-.489
  poly(skid,red,[[-.154,0],[.009,-.414],[.106,-.414],[.104,.042]],.021,true)
  ball(skid,red,.042,-.416,0,.172,.024,.053)
  const aux=group(flank,1.307,-.681,.389);aux.rotation.z=.262
  cyl(aux,red,0,0,0,.134,.481,'x')
  cyl(aux,brass,.281,0,0,.117,.121,'x')
  cyl(aux,black,.348,0,0,.076,.017,'x')
 }

 // Give the forecastle a rising sheer ahead of the first barbette.
 // Deform in ship space so the rim, planks, lining and shell stay joined.
 p.updateMatrixWorld(true)
 const worldToShip=p.matrixWorld.clone().invert(),v=new T.Vector3()
 for(const section of forecastle)section.traverse(m=>{
  if(!m.isMesh)return
  const local=new T.Matrix4().multiplyMatrices(worldToShip,m.matrixWorld)
  const inv=local.clone().invert(),g=m.geometry,a=g.attributes.position
  let moved=false
  for(let j=0;j<a.count;j++){
   v.fromBufferAttribute(a,j).applyMatrix4(local)
   if(v.x>=-.83)continue
   const run=Math.max(0,(-v.x-1.34)/.84)
   const lift=.285*run*run*T.MathUtils.smoothstep(v.y,-.45,.46)
   // Sweep the whole upper hull forward from the chin. The cannon
   // travels with the bow, leaving a gentle rake up to the deck rim.
   const reach=step(-v.x,.83,1.84)
   const fore=step(-v.x,1.06,1.65)
   const chin=step(-v.y,.31,.485)*(1-step(-v.y,.485,.79))
   const rake=.117*step(v.y,.07,.68)
   v.x-=.32*reach+fore*(.316-.056*chin+rake)
   v.y+=lift+.073*fore*step(v.y,.21,.74)
   v.applyMatrix4(inv)
   a.setXYZ(j,v.x,v.y,v.z)
   moved=true
  }
  if(moved){a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()}
 })
 // Project only after the final bow lift and rake. Both flanks share
 // the same stations and waterline, independent of the local hull radius.
 const station=x=>(x+2.96)/4.72
 for(let j=0;j<pos.count;j++){
  uv.setXY(j,station(pos.getX(j)),3/8+(pos.getY(j)+.306)/(8*.33))
 }
 // Project planks in plan so the butt joints stay square on the raised bow.
 const boards=timber.attributes.position
 const grain=new T.BufferAttribute(new Float32Array(boards.count*2),2)
 for(let j=0;j<boards.count;j++){
  grain.setXY(j,station(boards.getX(j)),.5+boards.getZ(j)/1.6)
 }
 timber.setAttribute('uv',grain)
 const ship=group(p,0,-.035,0)
 for(const child of [...p.children])if(child!==ship)ship.add(child)
 ship.scale.set(1.12,.874,.91)
 return p
}
