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
   c.strokeStyle=d?'#131721':'#56616e';c.lineWidth=2
   for(const x of [245,472,874,1230,1580,1790]){
    c.beginPath();c.moveTo(x,-256);c.lineTo(x,-122);c.lineTo(x+30,-108);c.lineTo(x+30,116);c.lineTo(x,135);c.lineTo(x,256);c.stroke()
    for(let y=-250;y<256;y+=13)c.strokeRect(x+(Math.abs(y)<115?38:8),y,1,1)
   }
   for(const x of [520,930,1280,1410,1610])for(const y of [-231,-175,95,162]){
    c.beginPath();c.roundRect(x,y,100,46,9);c.stroke()
   }
   c.fillStyle='#e3e6e8';c.font='bold 24px Arial';c.fillText(d?'▽  DARKSTAR':'▽  F-35',d?748:660,-45)
   if(!d){c.fillRect(470,-4,156,12);c.font='82px Arial';c.fillText('★',509,20)}
   c.restore()
  }
 },2048,1024)
 const profile=d?[[-1.9,.02,.02],[-1.6,.31,.34],[-1.2,.56,.6],[-.68,.784,.859],[-.12,.932,.997],[.37,.945,1],[.99,.783,.837],[1.46,.54,.61],[1.71,.23,.32],[1.8,.04,.05]]:
 [[-2,.014,.016],[-1.78,.213,.231],[-1.49,.36,.376],[-.92,.487,.53],[-.42,.637,.679,.038],[.22,.831,.855,.102],[.78,.745,.764,.084],[1.39,.474,.491,.049],[1.68,.38,.388]]
 const shell=hull(p,coat,profile,96)
 if(d){
  cyl(p,red,-1.94,0,0,.02,.16,'x',.124);cyl(p,red,-2.12,0,0,.009,.24,'x',.034)
 }else ball(p,ink,-1.38,-.315,0,.174,.103,.154)
 // Recess the throat into a sloping rounded inlet, with a continuous rim.
 function duct(x,y,z,h,w,end,angle,s){
  const g=group(p,x,y,z),shape=[[0,h,w],[.19,h*1.18,w*1.22],[end*.55,h*1.24,w*1.33],[end,h*.52,w*.54,.12]]
  function form(m){
   const a=m.geometry.attributes.position
   for(let j=0;j<a.count;j++){
    const u=a.getX(j),v=a.getY(j)/h,t=a.getZ(j)/w,k=Math.max(0,1-u/.7)
    const corner=n=>Math.sign(n)*Math.abs(n)**(1-k*(d?.23:.54))
    a.setXYZ(j,u+k*(angle*t*s-.126*v),h*(corner(v)+.09*k*t*t),w*(corner(t)+s*(d?.19:-.36)*v*k))
   }
   m.geometry.computeVertexNormals()
  }
  const ductPaint=mat(skin,.23,.39)
  if(d){
   ductPaint.color.set(W)
   ductPaint.map=paint((c,w,h)=>{
    c.fillStyle='#343944';c.fillRect(0,0,w,h)
    c.strokeStyle='#dc5031';c.lineWidth=9
    const y=s===1?384:128
    c.beginPath();c.moveTo(209,y-32);c.lineTo(323,y);c.lineTo(209,y+32);c.stroke()
   })
  }
  form(hull(g,ductPaint,shape,64))
  form(hull(g,lip,[[-.017,h*.96,w*.96],[.03,h*1.04,w*1.04]],64))
  form(hull(g,black,[[-.024,h*.86,w*.84],[.01,h*.88,w*.88]],64))
 }
 function exhaust(x,y,z,r){
  const g=group(p,x,y,z)
  cyl(g,metal,0,0,0,r,.36,'x',r*.82)
  cyl(g,black,.185,0,0,r*.743,.018,'x')
  for(let n=0;n<18;n++){
   const a=group(g);a.rotation.x=n*pi/9
   box(a,n%2?metal:0x645d59,0,r*.905,0,.37,.023,r*.285).rotation.z=-.19
   rod(a,0x4a4140,[.196,r*.37,0],[.196,r*.69,.04],.012)
  }
  cyl(g,0x19191b,.2,0,0,r*.36,.02,'x')
 }
 if(!d)exhaust(1.76,0,0,.412)
 for(const s of sides){
  const side=group(p);side.scale.z=s
  if(d){
   duct(-.942,-.501,.626*s,.301,.363,2.26,.344,s)
   hull(side,skin,[[-.07,.16,.178,.173],[.28,.34,.359,.166],[.98,.387,.405,.1],[1.63,.345,.353,.046]]).position.z=.69
   const scoop=group(side,-.132,.181,.981)
   scoop.rotation.y=.451
   hull(scoop,skin,[[0,.148,.114],[.192,.261,.187],[.68,.294,.281],[1,.201,.19]])
   ball(scoop,black,-.004,0,0,.014,.12,.091)
   for(let j=0;j<3;j++)box(side,ink,.59+.092*j,.115,1.074,.062,.076,.012)

   exhaust(1.774,.049,s*.69,.372)
  }else{
   duct(-.492,-.199,.735*s,.32,.222,1.94,.158,s)
   ball(side,skin,.19,.116,.89,.49,.105,.112)
   poly(side,skin,[[1.06,.35],[1.79,.402],[2.19,1.23],[1.94,1.23],[1.39,.74]],.056).position.y=.063
  }
  // Loft the wing from inside the intake shoulder. The upper and lower
  // fairings have different depths because the ducts sit below the wing.
  const level=d?-.135:0,tip=d?2.08:2.005
  // span, leading edge, trailing edge, upper and lower half thickness
  const sections=d?[
   [.42,-1.18,1.285,.39,.42],[.73,-.82,1.31,.324,.381],
   [.95,-.484,1.282,.225,.269],[1.075,-.26,1.245,.132,.151],
   [1.245,-.102,1.195,.068,.067],[1.51,.072,1.122,.05,.04],
   [tip,.495,.964,.031,.025]
  ]:[
   [.44,-.395,1.264,.324,.385],[.74,-.327,1.194,.267,.358],
   [.92,-.235,1.152,.178,.261],[1.025,-.173,1.123,.112,.157],
   [1.19,-.08,1.08,.062,.072],[1.46,.084,1.01,.047,.04],
   [tip,.413,.876,.032,.026]
  ]
  const depth=sections.map(([z,,,up,down])=>[z,up,down])
  const chord=sections.map(([z,front,back])=>[z,back-front,front])
  function surface(z,t,top){
   const {h,w}=hullAt(depth,z),line=hullAt(chord,z)
   const camber=Math.pow(Math.max(0,4*t*(1-t)),.46)*(1.12-.29*t)
   return [line.w+t*line.h,level+(top?h:-w)*camber,z]
  }
  // One closed airfoil per station, with shared vertices around both edges.
  const pts=[],indices=[],N=64,M=80
  for(let row=0;row<=M;row++){
   const z=T.MathUtils.lerp(sections[0][0],tip,row/M)
   for(let j=0;j<N;j++){
    const t=(1-Math.cos(j*2*pi/N))/2
    pts.push(...surface(z,t,j<N/2))
    const a=row*N+j,b=row*N+(j+1)%N
    if(row)indices.push(a-N,a,b,b,b-N,a-N)
   }
  }
  for(let j=1;j<N-1;j++){
   const end=N*M
   indices.push(0,j,j+1,end,end+j+1,end+j)
  }
  const foil=new T.BufferGeometry()
  foil.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  foil.setIndex(indices);foil.computeVertexNormals()
  mesh(side,foil,skin,0,0,0)
  for(const fraction of [.105,.824]){
   loop(side,ink,Array.from({length:20},(_,j)=>surface(T.MathUtils.lerp(1.21,tip-.04,j/19),fraction,true)),.004)
  }
  if(d)ball(side,skin,.707,-.175,2.086,.42,.043,.054).rotation.z=.2
  const tail=group(side,d?.593:.87,d?.314:.216,d?.744:.583)
  tail.rotation.x=d?.304:.405
  const fin=poly(tail,skin,d?[[0,0],[.755,.84],[1.11,.84],[1.143,.203],[.906,0]]:[[0,0],[.65,1.136],[1.081,1.136],[.86,.18],[.98,0]],.055,true)
  rod(tail,ink,[.744,.145,.043],[d?.88:.94,d?.79:1.073,.039],.007)
  rod(tail,ink,[.163,.117,.038],[.87,.117,.041],.006)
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
 const hood=[[-1.426,.018,.045,.366],[-1.23,.324,.329,.39],[-.973,.624,.458,.413],[-.627,.804,.515,.469],[-.362,.766,.493,.55],[-.128,.523,.435,.706],[.136,.161,.277,.838],[.29,.012,.03,.928]]
 if(d)for(const row of hood)row[1]*=.855
 const a=shell.geometry.attributes.position
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),z=a.getZ(j)
  if(x<=-1.426||x>=.29)continue
  const q=hullAt(hood,x),y=a.getY(j)
  if(y>q.cy-.05)a.setY(j,T.MathUtils.lerp(y,q.cy-.05,T.MathUtils.smoothstep(q.w-Math.abs(z),0,.118)))
 }
 shell.geometry.computeVertexNormals()
 const pane=glass.clone()
 pane.color.set(d?0xffae48:0x9cd6ed);pane.opacity=d?.265:.205;pane.metalness=.14
 const canopy=hull(p,pane,hood,80,42),b=canopy.geometry.attributes.position
 for(let j=0;j<b.count;j++){
  const x=b.getX(j),q=hullAt(hood,x)
  if(b.getY(j)<q.cy)b.setY(j,q.cy-.012)
 }
 canopy.geometry.computeVertexNormals()
 for(const s of sides){
  loop(p,ink,hood.map(([x,h,w,y])=>[x,y,w*s]),.035)
  loop(p,lip,hood.map(([x,h,w,y])=>[x,y+.023,w*s]),.012)
 }
 for(const x of d?[-.129]:[-1.196,-.128]){
  const q=hullAt(hood,x)
  loop(p,ink,Array.from({length:23},(_,j)=>[x,q.cy+q.h*Math.sin(pi*j/22),q.w*Math.cos(pi*j/22)]),.019)
 }
 ball(p,black,-.691,.431,0,.618,.081,.426)
 box(p,ink,-.284,d?.637:.694,0,.135,.64,.556).rotation.z=-.23
 box(p,ink,-1.117,.502,0,.194,.189,.433).rotation.z=.18
 for(let j=-1;j<=1;j++)box(p,black,-1.011,.537,j*.132,.018,.102,.113)
 for(let j=-1;j<=1;j++)box(p,0x7bafba,-.998,.542,j*.132,.01,.072,.09)
 const pilot=group(p,-.655,d?.79:.874,0);pilot.rotation.y=.353
 const suit=d?0x3e423a:0x6a754c,helm=d?0x3d4142:0xfaf9f0
 ball(pilot,suit,0,-.35,0,.21,.216,.291)
 ball(pilot,helm,0,0,0,.29,.309,.306)
 ball(pilot,black,-.133,-.024,0,.192,.219,.286)
 ball(pilot,0xffc58f,-.186,-.058,0,.164,.186,.244)
 for(const s of sides){
  cyl(pilot,ink,-.011,-.052,.285*s,.081,.052,'z')
  cyl(pilot,helm,-.011,-.052,.315*s,.059,.019,'z')
  ball(pilot,0x38251f,-.321,-.027,s*.099,.027,.067,.044)
  ball(pilot,W,-.344,-.001,s*.092,.009,.018,.015)
  rod(pilot,ink,[-.121,-.29,.186*s],[-.187,-.461,.098*s],.031)
 }
 if(d){
  ball(pilot,ink,-.339,-.136,0,.075,.088,.128)
  loop(pilot,black,[[-.401,-.132,0],[-.46,-.266,0],[-.323,-.385,.147]],.028)
 }else{
  ball(pilot,0x8d352a,-.334,-.134,0,.019,.046,.066)
  rod(pilot,suit,[-.099,-.399,-.198],[-.325,-.161,-.258],.06)
  ball(pilot,suit,-.341,-.128,-.248,.047,.064,.062)
  for(let j=-2;j<=2;j++)rod(pilot,suit,[-.343,-.108,-.25+j*.018],[-.363,-.046+.009*j*j,-.25+j*.04],.013)
 }
 return p
}
