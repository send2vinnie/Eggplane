// Utopia Labs Portal. Aircraft coordinates run from nose (-X) to tail (+X).
if(i===3503){
 const wingAlloy=mat(0xc4c8ce,.71,.57),carbon=mat(0x11151e,.31,.28)
 const onyx=mat(0x060912,.38,.12),alloy=mat(0x68768a,.66,.27)
 const light=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const ice=light(0xeaffff),red=light(0xff3044)
 const bodyRows=[[-2.38,.004,.008,-.07],[-2.14,.098,.22,-.055],[-1.52,.267,.47,-.01],[-.81,.387,.607,.048],[-.12,.419,.696,.103],[.42,.374,.708,.151],[.99,.247,.62,.175],[1.51,.111,.441,.141],[1.84,.032,.234,.106],[1.92,.012,.06,.1]]
 const landed=edition==="PTL-L"
 // The middle half of the hull UV wraps over the entire canopy.
 const finish=mat(0xffffff,.26,.2)
 const bands=(belly,canopy)=>paint((c,w,h)=>{
  c.fillStyle=belly;c.fillRect(0,0,w,h)
  c.fillStyle=canopy;c.fillRect(0,h/4,w,h/2)
 },16,256)
 finish.map=bands('#11141c','#020305')
 // Green controls roughness, blue controls metalness. Keep the lower
 // shell unchanged and let the glass reflect the environment directly.
 const surface=bands('#ffffff','#ff6000')
 surface.colorSpace=T.NoColorSpace
 finish.roughnessMap=finish.metalnessMap=surface
 finish.clearcoatRoughnessMap=surface
 const shell=hull(p,finish,bodyRows,128,36)
 ball(p,ice,-2.364,-.068,0,.027,.009,.031)
 const mix=T.MathUtils.lerp,step=T.MathUtils.smoothstep
 // Closed elliptical sections in the plane normal to each diagonal span.
 // Span, leading and trailing stations, half depth.
 function loft(parent,rows,material,blade=false){
  const path=new T.CatmullRomCurve3(rows.map(([s,a,b])=>new T.Vector3(s,a,b)))
  const depth=new T.CatmullRomCurve3(rows.map(([s,,,h])=>new T.Vector3(s,h,0)))
  const points=[],faces=[],n=64,m=96
  path.curveType=depth.curveType='catmullrom'
  path.tension=depth.tension=.32
  for(let k=0;k<=m;k++){
   const {x:s,y:a,z:b}=path.getPoint(k/m),r=depth.getPoint(k/m).y
   for(let j=0;j<n;j++){
    const angle=2*pi*j/n,t=.5-.5*Math.cos(angle)
    const v=Math.sin(angle)
    const x=mix(a,b,t)
    const span=blade?s-.337*(1.38-x)*step(s,1.16,2.22):s
    let y=r*(blade?v:Math.sign(v)*Math.abs(v)**.29)*(1.21-.54*t),z=span
    // Keep the top of the drive inside the lower blade.
    if(!blade&&y>0)y*=.65
    if(blade){
     // Draw the two leading edges into a shared, knife-thin chine.
     const angle=-parent.rotation.x,cs=Math.cos(angle),sn=Math.sin(angle)
     const root=1-step(s,0,.73)
     const beam=.361-.224*step(x,1.03,1.86)-.196*(1-step(x,-1.24,-.22))
     const offset=root*beam*Math.exp(-3.35*s)
     y-=sn*offset
     z+=cs*offset
    }
    points.push(x,y,z)
    const u=k*n+j,l=k*n+(j+1)%n
    if(k)faces.push(u-n,u,l,l,l-n,u-n)
   }
  }
  for(let j=1;j<n-1;j++)faces.push(0,j,j+1,m*n,m*n+j+1,m*n+j)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(faces);g.computeVertexNormals()
  mesh(parent,g,material,0,0,0)
 }
 for(const sign of [-1,1]){
  const side=group(p);side.scale.z=sign
  const root=group(side,0,.096,.381)
  for(const up of [1,-1]){
   const wing=group(root);wing.rotation.x=up>0?-.577:.746
   loft(wing,[[0,-1.22,1.82,.021],[.125,-.31,1.71,.099],[.26,-.064,1.605,.132],[.46,.067,1.51,.138],[.76,.164,1.415,.112],[1.48,.305,1.38,.058],[2.04,.40,1.392,.036],[2.164,.448,1.382,.025],[2.21,.525,1.33,.016],[2.224,.622,1.255,.005]],wingAlloy,true)
   if(up>0)continue
   // The drive housings tuck under the inner halves of the lower blades.
   const drive=group(wing,0,-.149,0)
   loft(drive,[[.01,-.242,1.56,.13],[.29,.006,1.515,.17],[.53,.054,1.475,.202],[1.05,.179,1.478,.216],[1.39,.261,1.482,.186],[1.54,.403,1.44,.109],[1.62,.77,1.212,.022]],carbon)
   for(const [index,s] of [.48,.847,1.214].entries()){
    const fan=group(drive,.24*s-.045,-.026,s)
    fan.name="Thrust fan "+(sign===1?"L":"R")+(index+1)
    fan.rotation.y=.235
    cyl(fan,carbon,.088,0,0,.129,.186,"x")
    mesh(fan,new T.TorusGeometry(.117,.014,10,48),carbon,-.041,0,0).rotation.y=pi/2
    mesh(fan,new T.TorusGeometry(.105,.004,8,48),alloy,-.044,0,0).rotation.y=pi/2
    cyl(fan,alloy,0,0,0,.116,.042,'x')
    cyl(fan,onyx,-.024,0,0,.11,.015,'x')
    for(let j=0;j<12;j++){
     const hub=group(fan);hub.rotation.x=j*pi/6
     ball(hub,0x303643,-.035,.065,0,.009,.036,.012).rotation.x=.36
    }
    ball(fan,0xa5abb7,-.045,0,0,.036,.034,.034)
   }
   if(landed)continue
   const strip=[[1.53,0,.28],[1.49,0,.61],[1.493,0,1.02],[1.496,0,1.386]]
   loop(drive,ice,strip,.037)
   for(const r of [.052,.077,.113,.16]){
    const glow=new T.MeshBasicMaterial({color:0x469dff,transparent:true,opacity:.018/r,depthWrite:false,blending:T.AdditiveBlending})
    loop(drive,glow,strip,r)
   }
  }
  if(!landed)loop(side,red,[[1.923,.1,0],[1.871,.108,.226],[1.736,.119,.337],[1.658,.124,.39]],.014)
 }
 const frame=group(p)
 for(const child of [...p.children])if(child!==frame)frame.add(child)
 frame.rotation.z=landed?0:.104
 if(landed){
  // Match the lowest point of the curved nose to both lower wing tips.
  const pos=shell.geometry.attributes.position
  const tips=[]
  frame.updateMatrixWorld(true)
  const v=new T.Vector3()
  frame.traverse(m=>{
   if(!m.isMesh)return
   const a=m.geometry.attributes.position
   for(let j=0;j<a.count;j++){
    v.fromBufferAttribute(a,j).applyMatrix4(m.matrixWorld)
    if(v.y< -1)tips.push(v.clone())
   }
  })
  let lo=.1,hi=.65,floor
  for(let pass=0;pass<20;pass++){
   const angle=(lo+hi)/2,s=Math.sin(angle),c=Math.cos(angle)
   let nose=Infinity
   for(let j=0;j<pos.count;j++)nose=Math.min(nose,pos.getX(j)*s+pos.getY(j)*c)
   floor=tips.reduce((y,t)=>Math.min(y,t.x*s+t.y*c),Infinity)
   if(nose>floor)lo=angle
   else hi=angle
  }
  frame.rotation.z=(lo+hi)/2
  frame.position.y=-1.36-floor
 }
 return p
}
