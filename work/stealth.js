// Guest jets. X runs nose to tail, dimensions taken from the side and plan views.
if(i===3501||i===3502){
 const d=i===3502,skin=d?0x343944:0x919baa,lip=d?0x545962:0xb8c0c8,ink=d?0x15171d:0x515a68
 const black=0x0d1016,red=0xe25031,metal=mat(0x8d8075,.73,.33)
 const coat=mat(W,.31,.42)
 coat.map=paint((c,w,h)=>{
  c.fillStyle=d?'#343944':'#929ca9';c.fillRect(0,0,w,h)
  c.fillStyle=d?'#272933':'#717b89';for(const y of [0,765])c.fillRect(0,y,w,259)
  c.fillStyle=d?'#262931':'#b5bac1';c.fillRect(0,0,245,h)
  for(const s of sides){
   c.save();c.translate(0,s>0?768:256);c.scale(1,s)
   if(d){
    c.fillStyle='#dd5034'
    for(const [x,a] of [[490,90],[606,23]]){
     c.beginPath();c.moveTo(x,-155);c.lineTo(x+a,-155);c.lineTo(x+a+260,50);c.lineTo(x+260,50);c.fill()
    }
    c.beginPath();c.moveTo(247,1);c.lineTo(396,-25);c.lineTo(449,2);c.fill()
   }
   c.strokeStyle=d?'#131721':'#56616e';c.lineWidth=3
   for(const x of [245,472,874,1230,1580,1790]){
    c.beginPath();c.moveTo(x,-256);c.lineTo(x,-122);c.lineTo(x+30,-108);c.lineTo(x+30,116);c.lineTo(x,135);c.lineTo(x,256);c.stroke()
    for(let y=-250;y<256;y+=13)c.strokeRect(x+(Math.abs(y)<115?38:8),y,1,1)
   }
   for(const x of [520,930,1280,1410,1610])for(const y of [-231,-175,95,162]){
    c.beginPath();c.roundRect(x,y,100,46,9);c.stroke()
   }
   c.fillStyle='#e3e6e8';c.font='bold 31px Arial';c.fillText(d?'▽  DARKSTAR':'▽  F-35',d?735:636,-31)
   if(!d){c.fillStyle='#c6ced3';c.fillRect(384,25,185,25);c.beginPath();c.arc(477,37,53,0,2*pi);c.fill()
    c.fillStyle='#636d79';c.font='109px Arial';c.fillText('★',429,71)
    c.fillStyle='#d3dce2';c.font='18px Arial';c.fillText('Lightning II',666,-7)}
   // Skin access doors, fasteners and low-visibility maintenance stencils.
   c.strokeStyle=d?'#141a22':'#505967';c.lineWidth=2.3
   for(const [x,y,w,h] of [[301,17,65,49],[551,43,51,90],[717,59,96,57],[1023,-168,92,92],[1141,-168,89,95],[1299,-126,78,103],[1435,-136,119,85]]){
    c.beginPath();c.moveTo(x+14,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h-11);c.lineTo(x+w-16,y+h);c.lineTo(x,y+h);c.lineTo(x,y+12);c.closePath();c.stroke()
    for(let j=9;j<w-6;j+=11)c.strokeRect(x+j,y+h-7,1,1)
    c.fillStyle='#cbd1da';c.fillRect(x+11,y+15,13,2);c.fillRect(x+11,y+20,20,2)
   }
   c.restore()
  }
 },2048,1024)
 const profile=d?[[-1.9,.02,.02],[-1.6,.31,.34],[-1.2,.595,.601],[-.68,.823,.787],[-.12,1.049,.924],[.37,1.041,.969],[.99,.783,.837],[1.46,.54,.61],[1.71,.23,.32],[1.8,.04,.05]]:
 [[-2,.014,.016],[-1.78,.218,.24],[-1.49,.443,.418],[-.92,.642,.568,-.029],[-.42,.812,.694,.021],[.22,.973,.85,.035],[.78,.929,.817,.027],[1.39,.558,.537,.049],[1.68,.38,.388]]
 const shell=hull(p,coat,profile,144,44)
 // Bring the upper and lower nose surfaces to a shallow chine at mid-height.
 const nosePos=shell.geometry.attributes.position
 for(let j=0;j<nosePos.count;j++){
  const x=nosePos.getX(j),y=nosePos.getY(j),z=nosePos.getZ(j)
  const u=1-T.MathUtils.smoothstep(x,-1.42,-.34)
  const shoulder=T.MathUtils.smoothstep(x,d?-1.53:-1.11,d?-1.04:-.568)*(1-T.MathUtils.smoothstep(x,-.47,.054))
  const tuck=d?.34*(1-T.MathUtils.smoothstep(y,-.32,-.135)):.174*(1-T.MathUtils.smoothstep(y,-.23,.16))
  nosePos.setZ(j,z*(1+u*(.039-.148*Math.abs(y)/hullAt(profile,x).h)-shoulder*tuck))
 }
 if(d){
  cyl(p,red,-1.94,0,0,.02,.16,'x',.124);cyl(p,red,-2.12,0,0,.009,.24,'x',.034)
 }else ball(p,ink,-1.38,-.315,0,.174,.103,.154)
 // Closed intake tunnels. Each section runs around the mouth from
 // the inner shoulder to the outboard lip, then back under the belly.
 const panels=[{g:shell.geometry,side:0}],joins=[]
 const N=64,half=N/2
 function inlet(side,upper=false){
  const outline=upper?
   [[.91,.142],[.94,.291],[1.006,.356],[1.109,.287],[1.149,.092],[1.109,.04],[.968,.068]]:
   d?[[.236,-.258],[.589,-.202],[.989,-.193],[1.082,-.252],[1.033,-.503],[.886,-.723],[.581,-.854],[.378,-.811],[.241,-.609],[.147,-.316]]:
   [[.472,-.441],[.596,-.181],[.676,.149],[.756,.116],[.941,-.012],[.913,-.142],[.76,-.515],[.707,-.551],[.458,-.518]]
  const path=new T.CatmullRomCurve3(outline.map(([z,y])=>new T.Vector3(0,y,z)),true)
  const cy=upper?.184:d?-.46:-.224,cz=upper?1.029:d?.614:.683
  const mouth=upper?-.145:d?-1.042:-.565
  const rows=upper?Array.from({length:81},(_,j)=>[1.755*j/80,1]):
   d?[[0,1],[.23,1.065],[.79,1.13],[1.36,1.14],[1.86,1],[2.46,.61],[2.68,.21]]:
   [[0,1],[.22,1.148],[.595,1.308],[1.04,1.36],[1.44,1.18],[1.806,.92],[2.04,.24]]
  const casing=mat(W,.24,.45)
  casing.map=paint((c,w,h)=>{
   c.fillStyle=d?'#363c47':'#959fad';c.fillRect(0,0,w,h)
   c.strokeStyle=d?'#191e27':'#616b78';c.lineWidth=3
   for(const x of [119,361,709,883]){
    c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()
    for(let y=0;y<h;y+=11)c.strokeRect(x+7,y,1,1)
   }
   for(const x of [169,434,745])for(let y=18;y<h;y+=127){
    c.beginPath();c.roundRect(x,y,85,36,6);c.stroke()
   }
   if(d&&!upper){
    c.strokeStyle='#e65736';c.lineWidth=14
    c.beginPath();c.moveTo(121,113);c.lineTo(238,169);c.lineTo(122,219);c.stroke()
   }
  })
  // Unroll the outside of the duct along the wing chord. The opening
  // narrows to a single sample at the leading and trailing edges.
  const root=[],rim=[],seam=upper?0:d?24:39
  const length=d?1.952:1.613
  const radii=rows.map(([x,r])=>[x,r,0])
  const stations=Array.from({length:half+1},(_,k)=>{
   const u=length*(1-Math.cos(k*pi/half))/2
   return [u,hullAt(radii,u).h]
  })
  function strip(rings,material,cap){
   const n=80,verts=[],uv=[],idx=[]
   rings.forEach(([u,r],k)=>{
    const join=!upper&&material===casing&&k<=half
    const width=join?(d?8:11)*Math.sin(pi*k/half):0
    for(let j=0;j<=n;j++){
     const angle=(seam+width+j*(1-2*width/n)+n)%n/n
     const v=path.getPointAt(angle),f=Math.max(0,u)/rows.at(-1)[0],fade=T.MathUtils.smoothstep(f,0,.8)
     const slope=upper?.84*(v.z-cz):d?.69*(v.z-cz)-.255*(v.y-cy):.68*(v.z-cz)-.296*(v.y-cy)
     const x=mouth+u+slope*r*(1-fade)
     let z=cz+(v.z-cz)*r-fade*(d?.164:.218)
     let y=cy+(v.y-cy)*r+fade*(d?.215:.172)
     if(upper){
      z=cz+(v.z-cz)*r;y=cy+(v.y-cy)*r
      if(material===casing){
       // Ease the triangular inlet into a single round engine barrel.
       // Its last station coincides with the exhaust axis and radius.
       const a=v.z-cz,b=v.y-cy,len=Math.hypot(a,b)
       const blend=T.MathUtils.smoothstep(f,0,.56)
       const radius=.139+.266*(1-(1-f)**3)-.033*f*f*f
       const offset=(1-f)**2*(1+.38*f)
       const scale=radius*T.MathUtils.lerp(1/.139,1/len,blend)
       z=.69+(cz-.69)*offset+a*scale
       y=.049+(cy-.049)*(1-f)**1.6+b*scale
      }
     }
     verts.push(x,y,z);uv.push(u/rows.at(-1)[0],1-(seam+j+width*(1-2*j/n))/n)
     if(join&&(j===0||j===n)){
      const id=j===n?k:(N-k)%N
      root[id]=new T.Vector3(x,y,z);rim[id]=k*(n+1)+j
     }
     const a=k*(n+1)+j
     if(k&&j)idx.push(a-n-2,a,a-1,a-n-2,a-n-1,a)
    }
   })
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
   const normals=g.attributes.normal
   for(let k=0;k<rings.length;k++){
    if(!upper&&material===casing&&k>0&&k<half)continue
    const a=k*(n+1),b=a+n
    const v=new T.Vector3().fromBufferAttribute(normals,a).add(new T.Vector3().fromBufferAttribute(normals,b)).normalize()
    for(const id of [a,b])normals.setXYZ(id,v.x,v.y,v.z)
   }
   material.side=T.DoubleSide
   const part=mesh(side,g,material,0,0,0)
   if(cap)endRing(part,(rings.length-1)*(n+1),n,1,material!==casing)
   if(material===casing)panels.push({g,side:side.scale.z})
   return normals
  }
  casing.map.wrapT=T.RepeatWrapping
  const casingNormals=strip(upper?rows:stations.concat(rows.filter(([u])=>u>length)),casing,true)
  strip([[0,1],[-.018,.978],[-.024,.92],[-.016,.858]],mat(upper?ink:lip,.33,.36))
  strip([[-.016,.858],[.027,.83],[.104,.764],[.16,.67],[.17,.015]],new T.MeshStandardMaterial({color:upper?0x090c12:0x171e29,roughness:1}),true)
  return {root,rim,casingNormals}
 }
 function exhaust(x,y,z,r){
  const g=group(p,x,y,z)
  if(d){
   const bell=mat(W,.65,.4)
   bell.map=paint((c,w,h)=>{
    c.fillStyle='#938377';c.fillRect(0,0,w,h)
    for(let j=0;j<18;j++){
     c.fillStyle='#4e4844';c.fillRect(0,j*h/18,w,3)
    }
    c.fillRect(47,0,4,h)
   },512,1024)
   hull(g,bell,[[-.18,r,r],[-.086,r*.991,r*.991],[.118,r*.879,r*.879],[.18,r*.82,r*.82]],108)
  }else cyl(g,metal,0,0,0,r,.36,'x',r*.82)
  cyl(g,black,.185,0,0,r*.743,.018,'x')
  for(let n=0;n<18;n++){
   const a=group(g);a.rotation.x=n*pi/9
   if(!d)box(a,n%2?metal:0x645d59,0,r*.905,0,.37,.023,r*.285).rotation.z=-.19
   rod(a,0x4a4140,[.196,r*.37,0],[.196,r*.69,.04],.012)
  }
  cyl(g,0x19191b,.2,0,0,r*.36,.02,'x')
 }
 if(!d)exhaust(1.76,0,0,.412)
 for(const s of sides){
  const side=group(p);side.scale.z=s
  const {root,rim,casingNormals}=inlet(side)
  if(d){
   inlet(side,true)
   cyl(side,ink,1.611,.049,.69,.375,.027,'x')
   exhaust(1.774,.049,s*.69,.372)
  }else{
   ball(side,skin,.19,.116,.89,.49,.105,.112)
   poly(side,skin,[[1.06,.35],[1.79,.402],[2.19,1.23],[1.94,1.23],[1.39,.74]],.056).position.y=.063
  }
  // Loft the wing from inside the intake shoulder. The upper and lower
  // fairings have different depths because the ducts sit below the wing.
  const level=d?-.135:0,tip=d?2.08:2.005
  // span, leading edge, trailing edge, upper and lower half thickness
  const sections=d?[
   [1.245,-.102,1.195,.068,.067],[1.51,.072,1.122,.05,.04],
   [tip,.495,.964,.031,.025]
  ]:[
   [1.19,-.08,1.08,.062,.072],[1.46,.084,1.01,.047,.04],
   [tip,.413,.876,.032,.026]
  ]
  const depth=sections.map(([z,,,up,down])=>[z,up,down])
  const chord=sections.map(([z,front,back])=>[z,back-front,front])
  function surface(z,t,top){
   const {h,w}=hullAt(depth,z),line=hullAt(chord,z)
   const camber=Math.pow(Math.max(0,4*t*(1-t)),.46)*(1.12-.29*t)
   // Curl the leading corner forward in plan, fading into the same
   // wing skin at the trailing edge. Round off the outboard section.
   const curl=d?Math.max(0,1-(tip-z)/.155)**3:0
   const end=d?Math.max(0,1-(tip-z)/.038):0
   const thickness=Math.sqrt(Math.max(.025,1-end*end))
   return [line.w+t*line.h-.264*curl*(1-t)**2,level+(top?h:-w)*camber*thickness,z]
  }
  // One continuous airfoil per station, with shared vertices around both edges.
  const pts=[],indices=[],M=80,blendRows=36
  const shoulder=d?1.417:1.358
  // Interpolate from the open duct rim to the first free airfoil.
  // Move along the intake surface at the root and along the foil at exit.
  const rails=root.map((a,j)=>{
   const t=(1-Math.cos(j*2*pi/N))/2,top=j<half
   const b=new T.Vector3(...surface(shoulder,t,top))
   const next=new T.Vector3(...surface(shoulder+.01,t,top))
   const exit=next.sub(b).multiplyScalar((shoulder-a.z)*31)
   const inward=b.clone()
   const delta=b.clone().sub(a),q=Math.sin(j*2*pi/N)
   const run=delta.z
   const start=new T.Vector3(delta.x*.31,-q*(d?.022:.092),run*.37)
   if(q<0)start.set(-.013*q,-q*.13,-.025*q)
   start.lerp(new T.Vector3(.039,0,.009),Math.pow(Math.abs(Math.cos(j*2*pi/N)),12))
   // Continue the slope of the intake lip into the swept leading edge.
   if(d&&t<.25){
    const span=run*.38
    start.lerp(new T.Vector3(.73*span,.008,span),1-T.MathUtils.smoothstep(t,0,.25))
   }
   return new T.CubicBezierCurve3(a,a.clone().add(start),inward.sub(exit),b)
  })
  for(let row=0;row<=M;row++){
   const z=T.MathUtils.lerp(shoulder,tip,(row-blendRows)/(M-blendRows))
   for(let j=0;j<N;j++){
    const t=(1-Math.cos(j*2*pi/N))/2
    pts.push(...(row<blendRows?rails[j].getPoint(row/blendRows).toArray():surface(z,t,j<N/2)))
    const a=row*N+j,b=row*N+(j+1)%N
    if(row)indices.push(a-N,a,b,b,b-N,a-N)
   }
  }
  for(let j=1;j<N-1;j++){
   const end=N*M
   indices.push(end,end+j+1,end+j)
  }
  const foil=new T.BufferGeometry()
  foil.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  foil.setIndex(indices);foil.computeVertexNormals()
  panels.push({g:foil,side:s})
  joins.push({foil,rim,casingNormals})
  mesh(side,foil,mat(skin,.24,.45),0,0,0)
  for(const fraction of [.105,.824]){
   loop(side,ink,Array.from({length:20},(_,j)=>surface(T.MathUtils.lerp(shoulder,tip-.04,j/19),fraction,true)),.004)
  }

  // Segmented control surfaces and navigation lights.
  if(!d){
   ball(side,new T.MeshBasicMaterial({color:s===1?0xff5130:0x4affb7}),.697,.036,1.953,.041,.014,.025)
   const star=group(side,.518,.041,1.591)
   star.rotation.x=-.032
   cyl(star,0x687382,0,0,0,.104,.007)
   const emblem=paint((c,w,h)=>{
    c.translate(w/2,h/2);c.fillStyle='#d1d8df'
    for(let k=0;k<10;k++){
     const r=k%2?41:112;c.lineTo(r*Math.cos(k*pi/5),r*Math.sin(k*pi/5))
    }
    c.fill();c.fillRect(-14,-128,28,57);c.fillRect(-14,71,28,57)
   },256,256)
   mesh(star,new T.PlaneGeometry(.21,.21),new T.MeshBasicMaterial({map:emblem,alphaTest:.5}),0,.007,0).rotation.x=-pi/2
  }
  const tail=group(side,d?.593:.87,d?.314:.216,d?.744:.583)
  tail.rotation.x=d?.304:.405
  const fin=poly(tail,skin,d?[[0,0],[.755,.84],[1.11,.84],[1.143,.203],[.906,0]]:[[0,0],[.65,1.136],[1.081,1.136],[.86,.18],[.98,0]],.055,true)
  rod(tail,ink,[.744,.145,.043],[d?.88:.94,d?.79:1.073,.039],.007)
  rod(tail,ink,[.163,.117,.038],[.87,.117,.041],.006)
  rod(tail,ink,[.161,.147,.039],[.729,d?.751:1.054,.037],.005)
  if(d)label(tail,'01',.714,.546,.052,.174,.161,'#ea5839')
  else{
   rod(tail,0xe8e1ac,[.26,.362,.044],[.436,.683,.044],.014)
   for(let j=0;j<2;j++)box(side,0xe1dc9b,-.178+.161*j,-.144,1.05,.104,.034,.019)
   for(let j=0;j<3;j++){
    const z=[1.326,1.686,2.011][j],y=[-.309,-.241,0][j]
    if(j<2)box(side,skin,.501,y/2,z,.39,-y,.047)
    const m=group(side,.452+j*.103,y,z)
    cyl(m,lip,0,0,0,.048,.844,'x')
    cyl(m,lip,-.49,0,0,.008,.14,'x',.048)
    for(const x of [-.318,.14])cyl(m,x<0?ink:0xc79956,x,0,0,.05,.034,'x')
    for(let k=0;k<4;k++){
     const vane=group(m);vane.rotation.x=pi*(k+.5)/2
     poly(vane,ink,[[.237,.037],[.375,.148],[.438,.148],[.386,.037]],.013,true)
    }
   }
  }
 }
 // Lower the cockpit floor inside the sill.
 const hood=[[-1.426,.018,.045,.421],[-1.23,.309,.356,.372],[-.973,.677,.469,.32],[-.627,.825,.527,.455],[-.362,.745,.51,.583],[-.128,.518,.467,.701],[.136,.167,.305,.856],[.29,.012,.03,.943]]
 if(d)for(const row of hood){
  row[1]*=.82;row[2]*=.97;row[3]+=.024
 }
 // The opening is defined by the sill even at shallow viewing angles.
 const a=shell.geometry.attributes.position
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),z=a.getZ(j)
  if(x<=-1.426||x>=.29)continue
  const q=hullAt(hood,x),y=a.getY(j)
  const edge=T.MathUtils.smoothstep(q.w-Math.abs(z),-.115,.035)
  if(y>0)a.setY(j,T.MathUtils.lerp(y,Math.min(y,q.cy-.037),edge))
  if(y>0&&y<q.cy)a.setY(j,T.MathUtils.lerp(y,q.cy-.021,edge*T.MathUtils.smoothstep(y,.05,q.cy)))
 }
 shell.geometry.computeVertexNormals()
 // Carry the painted spine up to the rear bow, closing the gap behind the seat.
 const rear=d?-.232:-.164
 const q0=hullAt(hood,rear)
 const deck=hull(p,skin,[[rear,q0.h,q0.w+.021,q0.cy],[.039,.348,.499,.782],[.339,.191,.434,d?.862:.791],[.692,.088,.284,d?.847:.738]],80)
 const deckPos=deck.geometry.attributes.position
 for(let j=0;j<deckPos.count;j++){
  const z=deckPos.getZ(j)
  if(deckPos.getY(j)<q0.cy)deckPos.setY(j,q0.cy-.08)
  deckPos.setZ(j,z*(d?.96:1))
 }
 deck.geometry.computeVertexNormals()
 const pane=glass.clone()
 pane.color.set(d?0xffae48:0x73c2e6);pane.opacity=d?.36:.275;pane.metalness=.29;pane.clearcoat=1
 const glazing=[...hood.filter(r=>r[0]<rear),[rear,q0.h,q0.w,q0.cy]]
 const canopy=hull(p,pane,glazing,80,42,'ports'),b=canopy.geometry.attributes.position
 for(let j=0;j<b.count;j++){
  const x=b.getX(j),q=hullAt(glazing,x)
  if(b.getY(j)<q.cy)b.setY(j,q.cy-.013)

 }
 canopy.geometry.computeVertexNormals()
 for(const s of sides){
  loop(p,black,glazing.map(([x,h,w,y])=>[x,y,w*s]),.044)
  loop(p,skin,glazing.map(([x,h,w,y])=>[x,y-.008,(w+.021)*s]),.029)
  loop(p,d?0xe0ad63:lip,glazing.map(([x,h,w,y])=>[x,y+.035,(w+.013)*s]),.01)
 }
 for(const x of d?[rear]:[-1.116,rear]){
  const q=hullAt(glazing,x)
  loop(p,ink,Array.from({length:23},(_,j)=>[x,q.cy+q.h*Math.sin(pi*j/22),q.w*Math.cos(pi*j/22)]),x===rear?.037:.021)
 }
 ball(p,black,-.691,.431,0,.618,.081,.426)
 for(const s of sides){
  const seat=group(p,-.289,d?.651:.711,.243*s);seat.rotation.z=-.24
  box(seat,black,0,0,0,.177,.605,.109)
  box(seat,ink,-.022,.03,.061*s,.095,.481,.022)
  for(let j=-1;j<=1;j++)cyl(seat,lip,-.013,.154*j,.078*s,.018,.011,'z')
 }
 hull(p,0x303238,[[-1.319,.071,.163,.467],[-1.157,.121,.243,.479],[-1.041,.122,.243,.475]]).rotation.z=-.012
 for(const s of sides)rod(p,ink,[-1.197,.546,.21*s],[-1.059,.572,.22*s],.015)
 for(let j=-1;j<=1;j++)box(p,black,-1.011,.537,j*.132,.018,.102,.113)
 for(let j=-1;j<=1;j++)box(p,0x7bafba,-.998,.542,j*.132,.01,.072,.09)
 const pilot=group(p,d?-.654:-.602,d?.793:.878,0);pilot.rotation.y=.645
 const suit=d?0x3e423a:0x6a754c,helm=d?0x3d4142:0xfaf9f0
 ball(pilot,suit,0,-.35,0,.21,.216,.291)
 ball(pilot,helm,0,0,0,.29,.309,.306)
 ball(pilot,black,-.133,-.024,0,.192,.219,.286)
 ball(pilot,0xffc58f,-.186,-.058,0,.164,.186,.244)
 for(const s of sides){
  cyl(pilot,ink,-.011,-.052,.285*s,.081,.052,'z')
  cyl(pilot,helm,-.011,-.052,.315*s,.059,.019,'z')
  ball(pilot,0xffedde,-.316,-.026,s*.103,.03,.074,.057)
  ball(pilot,0x38251f,-.329,-.027,s*.099,.027,.067,.045)
  ball(pilot,black,-.347,-.021,s*.099,.013,.042,.03)
  rod(pilot,suit,[-.062,-.328,s*.224],[-.247,-.426,s*.193],.065)
  rod(pilot,0xaba489,[-.125,-.269,.164*s],[-.208,-.451,.085*s],.019)
  box(pilot,steel,-.193,-.391,.12*s,.024,.044,.063)
  loop(pilot,ink,[[.24,.107,s*.12],[.063,.291,s*.087],[-.124,.258,s*.075],[-.205,.186,s*.064]],.005)
  ball(pilot,W,-.36,-.001,s*.092,.009,.018,.015)
  rod(pilot,ink,[-.121,-.29,.186*s],[-.187,-.461,.098*s],.031)
 }
 if(d){
  ball(pilot,ink,-.339,-.136,0,.075,.088,.128)
  loop(pilot,black,[[-.401,-.132,0],[-.46,-.266,0],[-.323,-.385,.147]],.028)
  for(let n=0;n<4;n++)cyl(pilot,ink,-.442,-.173-n*.022,.009,.036,.014)
 }else{
  ball(pilot,0x8d352a,-.334,-.134,0,.019,.046,.066)
  ball(pilot,0xff987d,-.348,-.15,0,.009,.017,.044)
  const visor=glass.clone();visor.color.set(0x323740);visor.opacity=.41
  ball(pilot,visor,-.214,-.004,0,.171,.152,.269)
 }
 {
  rod(pilot,suit,[-.099,-.399,-.198],[-.283,-.108,-.266],.06)
  ball(pilot,suit,-.293,-.084,-.268,.047,.064,.062)
  for(let j=-2;j<=2;j++)rod(pilot,suit,[-.295,-.065,-.268+j*.018],[-.318,.027-.009*j*j,-.27+j*.039],.013)
 }
 // Sweep oblique cross sections across the shell, casing and wing. Smooth
 // their combined outer contour so each part follows the same fillet.
 function fairShoulder(sign){
  const n=192,scale=60,diag=Math.SQRT1_2
  const field=new Float32Array(n*n).fill(-1)
  for(const {g,side} of panels){
   if(side<0)continue
   const pos=g.attributes.position,idx=g.index.array
   const xs=[],us=[],hs=[]
   for(let j=0;j<pos.count;j++){
    const z=pos.getZ(j),y=pos.getY(j)*sign
    xs.push(pos.getX(j)*scale+88)
    us.push((z-y)*diag*scale+47)
    hs.push((z+y)*diag)
   }
   for(let j=0;j<idx.length;j+=3){
    const a=idx[j],b=idx[j+1],c=idx[j+2]
    const x=xs[a],u=us[a],dx=xs[b]-x,du=us[b]-u,ex=xs[c]-x,eu=us[c]-u
    const det=dx*eu-ex*du
    if(Math.abs(det)<1e-7)continue
    const right=Math.min(n-1,Math.max(x,xs[b],xs[c]))
    const end=Math.min(n-1,Math.max(u,us[b],us[c]))
    for(let row=Math.max(0,Math.ceil(Math.min(u,us[b],us[c])));row<=end;row++){
     for(let col=Math.max(0,Math.ceil(Math.min(x,xs[b],xs[c])));col<=right;col++){
      const s=((col-x)*eu-(row-u)*ex)/det,t=(dx*(row-u)-du*(col-x))/det
      if(s<-.0001||t<-.0001||s+t>1.0001)continue
      const id=row*n+col
      field[id]=Math.max(field[id],hs[a]+s*(hs[b]-hs[a])+t*(hs[c]-hs[a]))
     }
    }
   }
  }
  function blur(src,stride,r){
   const dst=src.slice()
   for(let row=r;row<n-r;row++)for(let col=r;col<n-r;col++){
    const id=row*n+col
    let sum=0,count=0
    for(let k=-r;k<=r;k++){
     const value=src[id+k*stride]
     if(value>0){sum+=value;count++}
    }
    if(count)dst[id]=sum/count
   }
   return dst
  }
  let fair=field
  for(let i=0;i<3;i++)fair=blur(blur(fair,n,sign>0?10:7),1,5)
  const sample=(grid,x,u)=>{
   const a=Math.floor(x),b=Math.floor(u),i=a+b*n
   return (1-u+b)*((1-x+a)*grid[i]+(x-a)*grid[i+1])+(u-b)*((1-x+a)*grid[i+n]+(x-a)*grid[i+n+1])
  }
  const step=T.MathUtils.smoothstep
  for(const {g} of panels){
   const pos=g.attributes.position
   for(let j=0;j<pos.count;j++){
    const x=pos.getX(j),y=pos.getY(j)*sign,z=Math.abs(pos.getZ(j))
    if(x< -1.16||x>1.42||z<.31||z>1.48||y<-.21||y>.81)continue
    const u=(z-y)*diag*scale+47,col=x*scale+88
    const depth=sample(field,col,u)-(z+y)*diag
    const front=d?-1.042+.69*(z-.614)-.255*(sign*y+.46):-.565+.68*(z-.683)-.296*(sign*y+.224)
    const start=d?-.145+.84*(z-1.029):front
    const clear=step(x-front,.175,.47)*(d&&sign>0?1-step(y,-.16,.025)*(1-step(x-start,.046,.29)):1)
    const mask=clear*step(z,.31,.53)*(1-step(z,d?.83:.89,d?1.085:1.226))*step(y,d&&sign>0?-.21:-.03,d&&sign>0?-.085:.105)*(1-step(y,.54,.81))*(1-step(x,.79,1.42))
    const weight=mask*(1-step(depth,.012,.136))*(1-step(-depth,.007,.052))
    if(weight<=0)continue
    const rise=sample(fair,col,u)-sample(field,col,u)
    const height=.92*weight*Math.max(0,Math.min(.12,rise))*diag
    pos.setY(j,(y+height)*sign)
    pos.setZ(j,(z+height)*Math.sign(pos.getZ(j)))
   }
   g.computeVertexNormals()
  }
 }
 fairShoulder(1)
 fairShoulder(-1)
 for(const {foil,rim,casingNormals} of joins){
  // Keep the texture split but use the same normal on both sides of it.
  const normals=foil.attributes.normal
  for(let j=0;j<N;j++){
   const a=new T.Vector3().fromBufferAttribute(normals,j)
   const b=new T.Vector3().fromBufferAttribute(casingNormals,rim[j])
   const v=a.add(b).normalize()
   normals.setXYZ(j,v.x,v.y,v.z)
   casingNormals.setXYZ(rim[j],v.x,v.y,v.z)
   if(j===0||j===half)casingNormals.setXYZ(rim[j]-80,v.x,v.y,v.z)
  }
 }
 // Shape the Lightning's barrel in aircraft coordinates. Identical points
 // on the two sides of each texture boundary receive identical offsets.
 if(!d){
  const smooth=T.MathUtils.smoothstep
  function roundBody(v){
   const {x,y,z}=v
   const belly=1-smooth(x,.62,1.67),width=1-smooth(Math.abs(z),1.03,1.88)
   const crown=smooth(y,0,.52)
   v.z+=z*.158*width*belly*(1-.91*crown)
   v.y+=width*belly*(.091*crown+.17*Math.min(y,0))
   v.x+=.086*(1-smooth(x,-2,-1.25))-.157*smooth(x,.28,1.44)
   return v
  }
  p.updateMatrixWorld(true)
  p.traverse(m=>{
   if(!m.isMesh)return
   const inv=m.matrixWorld.clone().invert(),pos=m.geometry.attributes.position,norm=m.geometry.attributes.normal
   const worldNormals=new T.Matrix3().getNormalMatrix(m.matrixWorld)
   const localNormals=new T.Matrix3().getNormalMatrix(inv)
   const v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),n=new T.Vector3()
   for(let k=0;k<pos.count;k++){
    v.fromBufferAttribute(pos,k).applyMatrix4(m.matrixWorld)
    n.fromBufferAttribute(norm,k).applyNormalMatrix(worldNormals)
    a.set(Math.abs(n.x)<.9?1:0,Math.abs(n.x)<.9?0:1,0).cross(n).normalize()
    b.crossVectors(n,a)
    roundBody(a.multiplyScalar(.0001).add(v))
    roundBody(b.multiplyScalar(.0001).add(v))
    roundBody(v)
    n.crossVectors(a.sub(v),b.sub(v)).applyNormalMatrix(localNormals)
    v.applyMatrix4(inv)
    pos.setXYZ(k,v.x,v.y,v.z);norm.setXYZ(k,n.x,n.y,n.z)
   }
  })
 }
 return p
}
