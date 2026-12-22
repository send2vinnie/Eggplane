// Volkswagen T4 expedition van. The nose faces -X, driver side +Z.
if(i===3504){
 const cream=mat(0xfffbed,.16,.27),yellow=mat(0xffd642,.19,.34)
 const trim=mat(0x29292a,.2,.52),rubber=mat(0x302b28,.06,.68),black=mat(0x090a0d,.03,.57)
 const hub=mat(0x61574b,.56,.48),rim=mat(0x60574d,.47,.49),chrome=mat(0xbec3c5,.75,.27),steel=mat(0x545659,.58,.4)
 const amber=mat(0xf08015,.22,.2),red=mat(0xbb2219,.24,.25),lamp=mat(0xe2eff1,.46,.16)
 const tint=mat(0x293c48,.41,.14),olive=mat(0x626439,.2,.43),wood=mat(0x966538,.14,.52)
 const hide=mat(0x372922,.15,.55),line=mat(0x574a39,.14,.51)
 const round=(g,c,x,y,z,w,h,d,r=.025)=>mesh(g,new RoundedBoxGeometry(w,h,d,3,r),c,x,y,z)
 const hoop=(g,c,x,y,z,r,d)=>mesh(g,new T.TorusGeometry(r,d,12,64),c,x,y,z)
 const plate=(g,c,pts,z,depth,r=.012)=>{
  const sh=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
  const geo=new T.ExtrudeGeometry(sh,{depth:depth-2*r,bevelSize:r,bevelThickness:r,bevelSegments:4})
  return mesh(g,geo,c,0,0,z-depth/2+r)
 }
 const both=[-1,1],axles=[-1.25,1.27],wy=-.933
 const wheels=new WeakSet()
 const axleX=x=>x*.921, axleY=-.902
 const wheel=(g,x,y,z,bike=false)=>{
  const a=group(g,x,y,z)
  if(bike)a.scale.setScalar(.45)
  else{
   a.userData.wheel=true
   a.position.set(axleX(x),axleY,z*1.08)
   // The illustration shows a taller sidewall and a broad contact patch.
   a.scale.set(1.06,1.06,1.31)
  }
  hoop(a,rubber,0,0,0,.304,.114)
  if(bike)cyl(a,rubber,0,0,0,.351,.279,'z')
  else cyl(a,black,0,0,0,.239,.064,'z')
  const block=bike?new T.BoxGeometry(.073,.042,.105):new RoundedBoxGeometry(.069,.048,.112,1,.008)
  for(let j=0;j<32;j++)for(let k=-1;k<=1;k++){
   const q=group(a);q.rotation.z=(j+.32*(k===0))*pi/16
   const tread=mesh(q,block,rubber,0,k?.373:.406,k*.076)
   tread.rotation.x=-k*.45;tread.rotation.y=k?.23*k:-.25
  }
  for(const sign of both){
   const face=group(a);face.scale.z=sign
   hoop(face,rubber,0,0,.123,.293,.025)
   if(!bike){
    // Hollow tire bead and rolled steel barrel. The face sits deep inside the lip.
    const revolve=(material,profile)=>mesh(face,new T.LatheGeometry(
     profile.map(([radius,depth])=>new T.Vector2(radius,depth)),80
    ).rotateX(pi/2),material,0,0,0)
    revolve(rubber,[[.365,0],[.365,.089],[.353,.122],[.328,.14],[.287,.149],
     [.259,.146],[.231,.132],[.229,0],[.365,0]])
    hoop(face,rubber,0,0,.146,.265,.006)
    revolve(rim,[[.236,0],[.236,.121],[.24,.132],[.237,.14],[.228,.141],
     [.219,.133],[.214,.101],[.207,.081],[.195,.071],[.194,.045],[.213,0],[.236,0]])
    const dish=new T.Shape()
    dish.absarc(0,0,.201,0,2*pi,false)
    for(let n=0;n<10;n++){
     const angle=n*pi/5,hole=new T.Path()
     hole.absarc(.155*Math.cos(angle),.155*Math.sin(angle),.032,0,2*pi,true)
     dish.holes.push(hole)
    }
    mesh(face,new T.ExtrudeGeometry(dish,{depth:.015,bevelThickness:.004,
     bevelSize:.004,bevelSegments:2,curveSegments:16}),rim,0,0,.049)
    cyl(face,hub,0,0,.074,.104,.023,'z')
    hoop(face,black,0,0,.085,.101,.004)
    cyl(face,rim,0,0,.089,.054,.026,'z')
    for(let n=0;n<5;n++){
     const angle=n*2*pi/5
     cyl(face,steel,.079*Math.cos(angle),.079*Math.sin(angle),.092,.013,.018,'z')
    }
    continue
   }
   hoop(face,chrome,0,0,.146,.228,.018)
   cyl(face,steel,0,0,.142,.22,.024,'z')
   for(let n=0;n<10;n++){
    const q=group(face);q.rotation.z=n*pi/5
    cyl(q,black,0,.168,.156,.035,.009,'z')
    if(n%2===0)cyl(q,chrome,0,.082,.186,.016,.022,'z')
   }
   cyl(face,hub,0,0,.163,.107,.037,'z')
   cyl(face,steel,0,0,.184,.058,.02,'z')
  }
 }
 // Recessed wheel wells and full-width two-tone body.
 const lower=[[-1.97,-.176],[-1.97,-.747]]
 for(const x of axles)for(let j=0;j<=48;j++){
  const a=pi*(1-j/48)
  lower.push([x+.515*Math.cos(a),wy+.515*Math.sin(a)])
 }
 lower.push([1.96,-.758],[1.96,-.176])
 plate(p,yellow,lower,0,1.96,.035)
 round(p,trim,0,-.785,0,3.86,.245,1.45,.065)
 for(const x of axles){
  cyl(p,steel,x,wy,0,.066,1.95,'z')
  ball(p,trim,x,wy,0,.16,.13,.19)
  plate(p,trim,lower.slice(x<0?2:51,x<0?51:100),0,1.59)
  for(const s of both)wheel(p,x,wy,s*.986)
 }
 plate(p,cream,[[-1.975,-.118],[-1.92,-.052],[-1.56,.159],[-1.24,.18],[-.94,.099],[1.94,.099],[1.96,-.118]],0,1.954,.035)
 plate(p,cream,[[-.28,.075],[-.242,.721],[1.716,.721],[1.849,.462],[1.92,.075]],0,1.902,.045)
 round(p,cream,.498,.766,0,2.625,.134,1.895,.066)
 // Cab interior, dashboard and laminated windscreen.
 round(p,trim,-1.2,.144,0,.527,.113,1.824)
 round(p,0x383d3c,-.277,.421,0,.04,.583,1.8)
 round(p,trim,-1.262,.179,0,.234,.105,1.705)
 const glazing=new T.MeshPhysicalMaterial({color:0x48606a,transparent:true,opacity:.40,roughness:.12,depthWrite:false,side:T.DoubleSide})
 const screen=group(p,-1.101,.468,0);screen.rotation.z=-.795
 round(screen,glazing,0,0,0,.027,.86,1.786,.013)
 for(const y of [-.402,.402])round(screen,trim,-.008,y,0,.048,.042,1.795)
 for(const sign of both)round(screen,trim,-.011,0,sign*.873,.044,.817,.039)
 for(const s of both){
  const side=group(p);side.scale.z=s
  round(side,trim,-.475,.227,.483,.142,.575,.53,.063).rotation.z=-.115
  round(side,trim,-.415,.56,.483,.148,.206,.365,.056)
  rod(side,cream,[-1.412,.15,.933],[-.797,.775,.908],.053)
  rod(side,trim,[-1.406,.18,.885],[-.813,.749,.875],.026)
  rod(side,trim,[-.846,.706,.927],[-.246,.706,.942],.022)
  rod(side,trim,[-1.34,.132,.955],[-.27,.132,.955],.023)
  rod(side,trim,[-.296,.13,.949],[-.271,.701,.94],.025)
  if(s<0)plate(side,glazing,[[-1.316,.152],[-.808,.69],[-.298,.69],[-.298,.152]],.944,.012,.003)
  const wiper=group(side,-1.383,.239,.41)
  rod(wiper,trim,[0,0,-.33],[.041,.042,.32],.019)
  rod(wiper,trim,[-.022,-.043,-.24],[0,.014,.065],.012)
  round(side,trim,-.235,.026,.989,.062,.169,.048)
  rod(side,line,[-.21,-.36,.987],[1.91,-.36,.987],.007)
  loop(side,line,[[-1.92,-.048,.871],[-1.57,.164,.874],[-1.34,.182,.874]],.005)
  loop(side,line,[[-1.239,.109,.983],[-1.25,-.13,.987],[-1.23,-.286,.988]],.006)
  for(const x of [-.212,.866])rod(side,line,[x,x>0?-.51:-.841,.986],[x,.104,.986],.005)

  round(side,trim,-1.212,.218,1.116,.262,.223,.163,.056)
  round(side,steel,-1.082,.218,1.116,.018,.177,.125)
  rod(side,trim,[-1.201,.14,.943],[-1.205,.202,1.104],.031)
  loop(side,trim,[[-.694,-.855,.862],[-.61,-.91,1.058],[.614,-.91,1.058],[.702,-.855,.862]],.037)
  round(side,rubber,0,-.886,1.032,1.147,.034,.125)
  if(s<0){
   round(side,trim,-.115,.026,.989,.056,.164,.044)
   round(side,trim,1.386,-.086,.994,.961,.042,.025)
  }
  // Inset cargo panels, asymmetric sliding window and round portholes.
  for(const [x,w] of [[.328,1.01],[1.364,.855]]){
   const window=s<0&&x<1
   round(side,window?trim:0xc1bba9,x,.403,.953,w,.568,.021,.01)
   round(side,window?tint:cream,x,.403,.965,w-.04,.524,.01)
   if(window)round(side,trim,x,.403,.98,.025,.52,.018)
  }
  cyl(side,trim,1.399,.433,.976,.181,.037,'z')
  cyl(side,tint,1.399,.433,.996,.149,.022,'z')
  hoop(side,steel,1.399,.433,1.008,.147,.007)

 }
 // Front fascia, radiator, headlamps and brush guard.
 const bumperY=-.688, bumperHeight=.254
 round(p,trim,-2.009,bumperY,0,.195,bumperHeight,2.046,.064)
 round(p,trim,1.986,bumperY,0,.202,bumperHeight,2.045,.054)
 round(p,black,-2.014,-.257,0,.058,.206,1.09)
 for(let j=0;j<4;j++)box(p,trim,-2.047,-.32+j*.045,0,.021,.016,1.078)
 round(p,black,-2.014,-.446,0,.044,.075,.962)
 const vent=group(p,-1.644,.167,0)
 vent.rotation.z=.525
 round(vent,black,0,0,0,.135,.031,1.086,.014)
 for(const x of [-.038,0,.038])round(vent,steel,x,.017,0,.012,.011,1.021,.005)
 round(p,trim,-.815,.658,0,.055,.102,.282)
 rod(p,trim,[-.815,.658,0],[-.79,.716,0],.014)
 for(const s of both){
  const a=group(p);a.scale.z=s
  round(a,trim,-2.012,-.246,.724,.068,.211,.384)
  round(a,chrome,-2.048,-.246,.714,.042,.186,.327,.018)
  round(a,lamp,-2.068,-.246,.714,.023,.159,.305,.01)
  // Fluted glass over the headlamp reflector, with an amber corner lens.
  round(a,steel,-2.081,-.243,.714,.009,.135,.276,.004)
  for(let j=-8;j<=8;j++){
   const z=.714+j*.016
   const depth=.057-.035*(j/8)**2
   rod(a,j%3?lamp:chrome,[-2.088,-.299,z],[-2.088,-.239+depth,z],.006)
  }
  loop(a,0xf7fcff,[[-2.093,-.277,.592],[-2.095,-.253,.684],[-2.093,-.274,.825]],.009)
  round(a,amber,-1.98,-.247,.933,.179,.211,.118)
  for(let j=-4;j<=4;j++)round(a,j%2?0xd8711b:0xffa52c,-2.072,-.247+j*.017,.933,.009,.009,.083,.004)
  round(a,black,-2.104,bumperY-.025,.749,.03,.096,.219)
  round(a,lamp,-2.123,bumperY-.027,.749,.017,.057,.155)
  cyl(a,rubber,-2.126,-.584,.268,.126,.12,'x')
  cyl(a,chrome,-2.192,-.584,.268,.106,.023,'x')
  ball(a,0xffdf69,-2.211,-.584,.268,.032,.093,.093)
  hoop(a,hub,-2.218,-.584,.268,.096,.009).rotation.y=pi/2
  for(let j=-3;j<=3;j++)rod(a,0xe1b44a,[-2.238,-.627,.268+.018*j],[-2.238,-.541,.268+.018*j],.003)
  round(a,red,1.98,-.351,.895,.077,.325,.169)
  round(a,amber,1.999,-.311,.895,.064,.075,.171)
  round(a,red,2.09,-.684,.826,.021,.067,.155)
  hoop(a,chrome,2.014,-.848,.646,.048,.013).rotation.y=pi/2
 }
 loop(p,trim,[[-2.073,-.839,-.684],[-2.147,-.741,-.526],[-2.168,-.371,-.4],[-2.17,-.346,0],[-2.168,-.371,.4],[-2.147,-.741,.526],[-2.073,-.839,.684]],.039)
 rod(p,trim,[-2.155,-.746,-.507],[-2.155,-.746,.507],.033)
 round(p,chrome,-2.104,-.841,0,.232,.179,1.012,.052).rotation.z=.33
 for(let j=-2;j<=2;j++)round(p,trim,-2.221,-.835,j*.159,.025,.086,.034)
 const badge=(x,y,s)=>{
  cyl(p,black,x,y,0,.098,.025,'x')
  hoop(p,chrome,x+s*.015,y,0,.083,.009).rotation.y=pi/2
  for(const path of [[[-.041,.063],[0,-.004],[.041,.063]],[[-.071,.026],[-.033,-.055],[0,.002],[.033,-.055],[.071,.026]]])
   for(let j=1;j<path.length;j++)rod(p,chrome,...path.slice(j-1,j+1).map(([z,h])=>[x+s*.019,y+h,z]),.008)
 }
 badge(-2.07,-.25,-1)
 round(p,trim,1.935,.405,0,.052,.582,1.738,.024).rotation.z=.23
 round(p,tint,1.964,.407,0,.031,.515,1.65,.014).rotation.z=.23
 rod(p,trim,[2.035,.143,.2],[1.996,.322,-.121],.015)
 round(p,red,1.876,.718,0,.036,.052,.344)
 badge(1.985,-.044,1)
 round(p,trim,2.019,-.269,0,.068,.05,.722)
 round(p,trim,2.009,-.368,0,.048,.176,.626)
 round(p,cream,2.036,-.379,0,.014,.123,.552)
 loop(p,trim,[[-1.553,.011,-.944],[-1.488,.144,-.997],[-.957,.705,-.991],[-.945,.855,-.991]],.057)
 round(p,trim,-.968,.856,-.991,.225,.157,.185,.04)
 round(p,black,-1.081,.863,-.991,.018,.122,.153)
 for(let j=-2;j<=2;j++)box(p,steel,-1.092,.863,-.991+j*.027,.008,.107,.006)
 for(let j=-2;j<=2;j++)box(p,black,-1.092,.863+j*.02,-.99,.009,.006,.141)
 // Open driver's window, helmet, raised goggles and a leather-gloved V sign.
 const skin=mat(0xe9a576,.02,.53),suit=mat(0xeee4ce),glove=mat(0x49342b)
 const driver=group(p,-.596,.456,.868);driver.scale.setScalar(1.01);driver.rotation.y=-.72
 ball(driver,suit,0,-.262,-.018,.224,.17,.134)
 ball(driver,cream,0,.019,0,.219,.231,.191)
 ball(driver,hide,0,-.011,.061,.201,.209,.155)
 ball(driver,skin,0,-.021,.096,.174,.174,.151)
 for(const s of both){
  ball(driver,hide,s*.196,0,.03,.036,.111,.092)
  ball(driver,black,s*.066,-.009,.235,.013,.015,.009)
  loop(driver,hide,[[s*.04,-.005,.239],[s*.067,.004,.235],[s*.092,-.006,.222]],.004)
  ball(driver,cream,s*.062,-.004,.243,.004)
  loop(driver,hide,[[s*.031,.03,.238],[s*.067,.045,.229],[s*.107,.032,.211]],.008)
  ball(driver,hide,s*.085,.134,.159,.095,.064,.041)
  ball(driver,chrome,s*.085,.134,.18,.08,.054,.029)
  ball(driver,0x6e5941,s*.085,.133,.195,.069,.046,.024)
  ball(driver,0xf4da9c,s*.075,.145,.216,.031,.008,.004)
  rod(driver,0xc3923b,[s*.148,-.153,.061],[s*.095,-.263,.103],.018)
 }
 ball(driver,skin,0,-.043,.246,.019,.018,.017)
 loop(driver,hide,[[-.062,-.078,.221],[0,-.104,.231],[.065,-.072,.225]],.006)
 loop(p,suit,[[-.554,.261,.915],[-.392,.117,1.108],[-.289,.317,1.214]],.075)
 rod(p,hide,[-.316,.269,1.19],[-.289,.321,1.215],.081)
 rod(p,0xd9ab41,[-.529,.224,.965],[-.513,.193,.998],.08)
 const hand=group(p,-.267,.39,1.228);hand.rotation.y=-.51
 ball(hand,glove,0,0,0,.072,.093,.05)
 for(const s of both)loop(hand,glove,[[s*.022,.047,0],[s*.037,.108,0],[s*.064,.176,0]],.023)
 for(const dx of [-.04,.006,.046])ball(hand,glove,dx,.002,.045,.024,.038,.022)
 hoop(p,trim,-.938,.266,.496,.171,.016).rotation.y=pi/2
 loop(p,suit,[[-.67,.227,.639],[-.747,.234,.424],[-.893,.372,.453]],.056)
 ball(p,glove,-.925,.387,.45,.063)
 // Bend the assembled panels together so glazing, lamps and trim follow the coachwork.
 // Keep wheels circular and roof cargo rigid.
 const curve=(x,y,z,out)=>{
  const hood=T.MathUtils.smoothstep(y,-.54,-.33)*Math.max(0,-x-1.05) * Math.max(0,1-Math.abs(y-.04)*1.4)
  const h=Math.max(0,y+.08),corner=Math.min(1,Math.abs(z))
  const end=Math.max(0,Math.abs(x)-1.27)
  const crown=Math.max(0,y-.15)
  return out.set(
   x*(.969-.059*y*y)-Math.sign(x)*end*end*.24*corner**4,
   y*1.075+.064+.075*T.MathUtils.smoothstep(y,.11,.7)+.064*hood*(1-corner**2)-crown*(.115*corner**4+.053*(x-.45)**2),
   z*(1.136-.087*y*y-.15*h*h-.18*end*end))
 }
 const refine=new TessellateModifier(.135,12)
 p.updateMatrixWorld(true)
 const pos=new T.Vector3(),offset=new T.Vector3(),normal=new T.Vector3()
 const jac=new T.Matrix3()
 p.traverse(m=>{
  if(m.userData.wheel||wheels.has(m.parent)){wheels.add(m);return}
  if(!m.isMesh)return
  let g=m.geometry.clone().applyMatrix4(m.matrixWorld)
  g.computeBoundingSphere()
  if(g.boundingSphere.radius>.15)g=refine.modify(g)
  const {position:a,normal:n}=g.attributes
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i)
   curve(x,y,z,pos)
   a.setXYZ(i,pos.x,pos.y,pos.z)
   for(let k=0;k<3;k++){
    curve(x+(k===0 ? .0001 : 0),y+(k===1 ? .0001 : 0),z+(k===2 ? .0001 : 0),offset)
    offset.sub(pos).multiplyScalar(10000).toArray(jac.elements,3*k)
   }
   normal.fromBufferAttribute(n,i).applyNormalMatrix(jac.invert().transpose())
   n.setXYZ(i,normal.x,normal.y,normal.z)
  }
  m.geometry=g.applyMatrix4(m.matrixWorld.clone().invert())
 })
 // Sweep the sloping shoulder from the body seam to a rolled lip above the tread.
 // Each section point gives the radius from the axle and the outward distance.
 const section=[
  [.637,-.17],[.637,-.038],[.628,.016],[.611,.053],
  [.577,.102],[.539,.146],[.523,.158],[.505,.163],
  [.493,.159],[.485,.146],[.474,.095],[.464,-.17],[.637,-.17]
 ].map(([r,d])=>new T.Vector2(r,d))
 const shell=new T.LatheGeometry(section,96,pi/2,pi).rotateX(pi/2)
 const liner=new T.LatheGeometry([[.49,-.18],[.49,.137],[.46,.137],[.46,-.18],[.49,-.18]].map(([r,d])=>new T.Vector2(r,d)),96,pi/2,pi).rotateX(pi/2)
 const cap=new T.ShapeGeometry(new T.Shape(section.slice(0,-1))).rotateX(pi/2)
 // Pull both feet back into the sill, fading out smoothly at the crown.
 const recess=a=>.15*Math.cos(a)**6
 const slope=a=>-.9*Math.cos(a)**5*Math.sin(a)
 for(const g of [shell,liner]){
  const {position,normal}=g.attributes
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),a=Math.atan2(y,x)
   position.setZ(i,position.getZ(i)-recess(a))
   const n=new T.Vector3().fromBufferAttribute(normal,i)
   const k=n.z*slope(a)/(x*x+y*y)
   n.set(n.x-y*k,n.y+x*k,n.z).normalize()
   normal.setXYZ(i,n.x,n.y,n.z)
  }
 }
 cap.translate(0,0,-recess(0))
 for(const x of axles)for(const sign of both){
  const flare=group(p,axleX(x),axleY,sign*1.08)
  flare.scale.z=sign
  mesh(flare,shell,trim,0,0,0)
  mesh(flare,liner,rubber,0,0,0)
  for(const end of both)mesh(flare,cap,trim,0,0,0).scale.x=end
  for(let j=0;j<7;j++){
   const a=.14+j*(pi-.28)/6
   const bolt=cyl(flare,black,.581*Math.cos(a),.581*Math.sin(a),.105-recess(a),.017,.015)
   bolt.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),
    new T.Vector3(Math.cos(a),Math.sin(a),.78)
     .addScaledVector(new T.Vector3(-Math.sin(a),Math.cos(a),0),.78*slope(a)/.581).normalize())
  }
 }
 // Floor pan, longitudinal rails, fuel tank and transaxle below the curved shell.
 round(p,trim,0,-.988,0,1.44,.083,2.02,.03)
 for(const s of both){
  round(p,black,0,-.993,s*.695,3.55,.098,.097)
  for(const x of axles){
   const X=axleX(x)
   rod(p,steel,[X,-.94,s*.91],[X-.245,-1.016,s*.59],.034)
   rod(p,steel,[X,-.94,s*.91],[X+.245,-1.016,s*.59],.034)
   cyl(p,trim,X,-.941,s*.744,.095,.136,'z')
  }
 }
 for(let j=0;j<9;j++)round(p,steel,-.605+j*.15,-1.033,0,.021,.02,1.32,.009)
 round(p,trim,.115,-1.033,-.343,.843,.136,.475,.068)
 for(const x of [-.11,.34])round(p,steel,x,-1.035,-.343,.046,.145,.493)
 round(p,steel,-1.178,-1.019,0,.45,.183,.482,.06)
 round(p,trim,-1.182,-1.11,0,.34,.047,.352)
 cyl(p,steel,-.785,-1.052,0,.097,.436,'x',.161)
 for(const x of [-.975,-.762,-.589])cyl(p,chrome,x,-1.052,0,.111+(-x-.589)*.169,.027,'x')
 cyl(p,steel,.237,-1.055,0,.038,1.574,'x')
 for(const x of [-.494,.89])cyl(p,trim,x,-1.055,0,.079,.121,'x')
 ball(p,steel,1.166,-.999,0,.219,.158,.193)
 round(p,steel,1.619,-.948,0,.416,.124,1.128,.045)
 for(let j=-3;j<=3;j++)round(p,black,1.653,-1.011,j*.149,.177,.022,.075)
 loop(p,chrome,[[-1.19,-1.034,.209],[-.859,-1.08,.441],[-.427,-1.077,.468],[.522,-1.074,.468],[1.14,-1.038,.579],[1.598,-1.075,.593],[1.902,-.961,.805]],.036)
 for(const [x,r,l] of [[-.48,.065,.271],[.276,.092,.464]])cyl(p,steel,x,-1.079,.467,r,l,'x')
 round(p,steel,-1.605,-.962,0,.517,.076,1.033,.034)
 for(let j=-2;j<=2;j++)round(p,trim,-1.589,-1.004,j*.177,.254,.02,.046)
 const rackStart=p.children.length
 // Rack, camping equipment and tie-downs.
 for(const s of both){
  rod(p,trim,[-.714,.929,s*.779],[1.794,.929,s*.779],.025)
  for(const x of [-.488,.468,1.532])round(p,trim,x,.845,s*.745,.105,.206,.069)
 }
 for(let j=0;j<10;j++)rod(p,steel,[-.686+j*.27,.919,-.773],[-.686+j*.27,.919,.773],.017)
 const pack=(x,y,z,w,h,d,c)=>{
  round(p,c,x,y,z,w,h,d,.061)
  for(const s of both)round(p,hide,x+w*.279*s,y,z,.025,h+.013,d+.012,.011)
 }
 pack(1.35,1.071,.263,.705,.234,.547,0x948358)
 cyl(p,olive,1.354,1.323,.29,.146,.696,'x')
 for(const x of [1.145,1.563])cyl(p,hide,x,1.323,.29,.15,.029,'x')
 for(const r of [.044,.087,.122])hoop(p,trim,1.005,1.323,.29,r,.006).rotation.y=pi/2
 cyl(p,wood,-.264,1.108,-.707,.082,.867,'x')
 for(const r of [.028,.053,.073])hoop(p,hide,-.698,1.108,-.707,r,.005).rotation.y=pi/2
 for(const x of [-.515,.031])cyl(p,hide,x,1.108,-.707,.086,.022,'x')
 pack(1.248,1.086,-.423,.773,.282,.386,0x777145)
 pack(.399,1.065,-.531,.392,.215,.3,wood)
 round(p,olive,-.29,1.137,-.51,.364,.39,.206)
 loop(p,hide,[[-.431,1.008,-.63],[-.436,1.321,-.622],[-.316,1.36,-.551],[-.304,1.351,-.409],[-.307,.95,-.369]],.012)
 for(const s of both)rod(p,olive,[-.423,1.14+s*.13,-.617],[-.147,1.14-s*.13,-.617],.011)
 round(p,olive,-.296,1.341,-.51,.176,.063,.069)
 cyl(p,trim,-.416,1.344,-.503,.046,.034)
 for(const s of both)rod(p,hide,[-.446,.984,-.51+s*.108],[-.141,1.291,-.51+s*.108],.011)
 // Separate shovel and pickaxe secured along the driver's roof rail.
 const forged=mat(0x989794,.54,.37)
 const shovel=group(p,-.368,1.034,.817)
 plate(shovel,forged,[[-.402,0],[-.35,-.076],[-.26,-.113],[0,-.113],[0,.113],[-.26,.113],[-.35,.076]],0,.032,.009)
 cyl(shovel,wood,.32,0,0,.025,.69,'x')
 cyl(shovel,steel,-.026,0,.013,.034,.214,'x')
 for(const s of both)rod(shovel,trim,[.644,0,0],[.773,s*.082,0],.018)
 rod(shovel,trim,[.773,-.082,0],[.773,.082,0],.023)
 const pick=group(p,.88,1.011,.82)
 cyl(pick,wood,.415,0,0,.031,.96,'x')
 for(let j=0;j<6;j++)cyl(pick,hide,.661+j*.036,0,0,.034,.021,'x')
 const blade=[]
 for(const edge of [1,-1])for(let j=0;j<=40;j++){
  const t=edge*(j/20-1)
  blade.push([.132*t*t+edge*.048*(1-t*t),t*.277])
 }
 plate(pick,forged,blade,0,.044,.005)
 cyl(pick,steel,0,0,0,.053,.079,'z')
 cyl(pick,wood,0,0,.041,.029,.01,'z')
 for(const x of [-.162,.223,1.186,1.497])round(p,trim,x,.987,.815,.044,.147,.092,.016)
 // Olive minibike, with knobby tires, fork, engine fins and exhaust.
 const moto=group(p,0,.952,0);moto.scale.setScalar(1.045)
 for(const x of [-.424,.619])wheel(moto,x,.196,0,true)
 for(const s of both){
  const z=s*.094
  rod(moto,chrome,[.537,.486,z],[.843,.501,z],.012)
  rod(moto,steel,[.838,.501,z],[.63,.298,z],.012)
  rod(moto,steel,[-.424,.196,z],[-.212,.676,z],.022)
  rod(moto,olive,[-.336,.4,z],[-.24,.631,z],.031)
  rod(moto,steel,[.619,.196,z],[.101,.193,z],.027)
  rod(moto,trim,[.619,.196,z],[.514,.47,z],.024)
  for(let j=0;j<8;j++)cyl(moto,chrome,.592-j*.01,.272+j*.021,z,.033,.01).rotation.z=.36
  rod(moto,hide,[-.192,.602,z],[-.448,-.018,s*.714],.012)
  rod(moto,hide,[.531,.482,z],[.721,-.018,s*.714],.012)
  loop(moto,steel,[[-.218,.643,0],[-.229,.752,s*.123],[-.2,.758,s*.201]],.015)
  cyl(moto,trim,-.2,.758,s*.239,.024,.118,'z')
  ball(moto,amber,-.331,.562,s*.113,.027)
  ball(moto,0xbf8845,.005,.534,s*.131,.033,.033,.009)
 }
 for(const x of [-.424,.619])loop(moto,olive,Array.from({length:12},(_,j)=>[x+.235*Math.sin((j-5.5)*.176),.196+.235*Math.cos((j-5.5)*.176),0]),.025)
 rod(moto,trim,[-.213,.567,0],[.041,.178,0],.042)
 rod(moto,trim,[-.188,.484,0],[.704,.466,0],.037)
 ball(moto,olive,.005,.523,0,.226,.122,.136)
 round(moto,hide,.425,.537,0,.498,.118,.24,.057)
 round(moto,olive,.36,.391,0,.226,.137,.185)
 cyl(moto,chrome,.111,.247,0,.11,.22,'z')
 cyl(moto,steel,.111,.247,0,.075,.232,'z')
 for(let j=0;j<6;j++)box(moto,steel,-.039,.262+j*.026,0,.135,.014,.162)
 cyl(moto,trim,-.313,.579,0,.094,.125,'x')
 cyl(moto,chrome,-.383,.579,0,.082,.025,'x')
 ball(moto,lamp,-.403,.579,0,.029,.067,.067)
 loop(moto,steel,[[-.074,.302,-.056],[-.109,.194,-.137],[.166,.153,-.149],[.541,.33,-.152]],.019)
 cyl(moto,chrome,.482,.342,-.156,.043,.376,'x').rotation.z=1.91
 ball(moto,red,.75,.469,0,.044,.026,.049)
 for(const item of p.children.slice(rackStart))item.position.y+=.142
 // Seat the new tread radius on the platform before the shared ground pass.
 for(const part of p.children)part.position.y-=.006
 return p
}
