// Utopia Labs Portal. Aircraft coordinates run from nose (-X) to tail (+X).
if(i===3503){
 const wingAlloy=mat(0xc4c8ce,.71,.57),carbon=mat(0x11151e,.31,.28)
 const onyx=mat(0x060912,.38,.12),alloy=mat(0x68768a,.66,.27)
 const light=color=>new T.MeshBasicMaterial({color,toneMapped:false})
 const ice=light(0xeaffff),red=light(0xff3044)
 // A single rounded profile runs from the pole to the forward shoulder.
 // Quadratic spacing in X gives even sampling around the tightest bend.
 const noseSteps=32
 const heightSlope=t=>.19+.088*t-.011*t*t
 const widthSlope=t=>.515-.045*t*t
 const nose=Array.from({length:noseSteps+1},(_,k)=>{
  const t=k/noseSteps
  return [-2.38+.86*t*t,t*heightSlope(t),t*widthSlope(t),-.07+.06*t*t]
 })
 const bodyRows=[...nose,[-.81,.387,.607,.048],[-.12,.419,.696,.103],[.42,.374,.708,.151],[.99,.247,.62,.175],[1.51,.111,.441,.141],[1.84,.032,.234,.106],[1.92,.012,.06,.1]]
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
 const shell=hull(p,finish,bodyRows,128,36,'aft')
 // Set the exact pole tangent and smooth the highlight across the UV seam.
 const {position,normal}=shell.geometry.attributes
 const surfaceNormal=new T.Vector3()
 for(let k=0;k<4*noseSteps;k++){
  const t=k/(4*noseSteps),x=-2.38+.86*t*t
  const h=heightSlope(t),w=widthSlope(t)
  const dh=.19+.176*t-.033*t*t,dw=.515-.135*t*t
  for(let j=0;j<=128;j++){
   const id=k*129+j,c=Math.cos(pi*j/64),s=Math.sin(pi*j/64)
   position.setXYZ(id,x,-.07+.06*t*t-t*h*c,t*w*s)
   surfaceNormal.set(w*c*(.12*t-dh*c)-h*dw*s*s,-1.72*t*w*c,1.72*t*h*s).normalize()
   normal.setXYZ(id,...surfaceNormal.toArray())
  }
 }
 // Follow the cap in both directions, with a convex white lens.
 const lensPoints=[],lensFaces=[]
 for(let k=-64;k<=64;k++){
  const t=k/64,u=t*t
  const x=-2.38+.42*u
  const q=Math.sqrt(.42/.86)*Math.abs(t),w=q*widthSlope(q),cy=-.07+.06*q*q
  for(let j=0;j<=12;j++){
   const v=j/6-1,dy=.021*v*(1-u)**2
   const dome=(.001+.003*(1-v*v))*(1-u)
   const dx=.86*(dy/heightSlope(q))**2-dome
   lensPoints.push(x+dx,cy+.06/.86*dx+dy,Math.sign(k)*(w+.004*Math.sin(pi*t*t)))
   const id=(k+64)*13+j
   if(k>-64&&j)lensFaces.push(id-14,id-13,id,id-14,id,id-1)
  }
 }
 const lamp=new T.BufferGeometry()
 lamp.setAttribute('position',new T.Float32BufferAttribute(lensPoints,3))
 lamp.setIndex(lensFaces);lamp.computeVertexNormals()
 ice.side=T.DoubleSide
 mesh(p,lamp,ice,0,0,0)
 for(const r of [.025,.045,.078]){
  const halo=new T.MeshBasicMaterial({color:0xe6faff,transparent:true,opacity:.005/r,blending:T.AdditiveBlending,depthWrite:false})
  ball(p,halo,-2.366,-.069,0,r,r*.58,r*1.3)
 }
 const mix=T.MathUtils.lerp,step=T.MathUtils.smoothstep
 // Use the same trailing curve for the alloy lip, drive and inset exhaust.
 const lip=s=>1.38+.438*Math.exp(-3.37*s)
 const outlet=s=>lip(s)-.06-.048*step(s,1.24,1.55)
 const fairing=s=>.122*step(s,1.32,1.61)
 const inset=s=>.038+.018*(1-step(s,0,.52))
 // Closed elliptical sections in the plane normal to each diagonal span.
 // Span, leading and trailing stations, half depth.
 function loft(parent,rows,material,blade=false){
  const upper=blade&&parent.rotation.x<0
  const path=new T.CatmullRomCurve3(rows.map(([s,a,b])=>new T.Vector3(s,a,b)))
  const depth=new T.CatmullRomCurve3(rows.map(([s,,,h])=>new T.Vector3(s,h,0)))
  const points=[],faces=[],n=blade?192:64,m=blade?144:96
  path.curveType=depth.curveType='catmullrom'
  path.tension=depth.tension=.32
  for(let k=0;k<=m;k++){
   const {x:s,y:a,z:b}=path.getPoint(k/m),r=depth.getPoint(k/m).y
   for(let j=0;j<n;j++){
    const angle=2*pi*j/n,t=.5-.5*Math.cos(angle)
    const v=Math.sin(angle)
    const aft=blade?lip(s):outlet(s)
    let x=mix(a,mix(aft,b,step(s,blade?1.48:1.39,blade?2.04:1.62)),t)
    const span=blade?s-.337*(1.38-x)*step(s,1.16,2.22):s
    let y=r*(blade ? .39*v : Math.sign(v)*Math.abs(v)**.29)*(1.21-.54*t),z=span
    // Sweep in physical span so the canted tip and shorter upper blade
    // cannot introduce a kink between the original loft stations.
    if(upper)z-=.29*step(span,.73,2.224)
    if(blade){
     const run=z/(upper?1.61:1.88)
     const leading=-.54+.57*(1-Math.exp(-10*run))+.35*run
     const corner=T.MathUtils.clamp((s-2.04)/.184,0,1)
     const round=.21*(1-Math.sqrt(1-corner*corner))
     const shift=(leading+round-a)*(1-step(t,0,.67))
     x+=shift
     z+=.337*shift*step(s,1.16,2.22)
     // Reduce chord around the trailing edge, easing into the fitted root.
     x+=.17*(1.38-x)*(1-Math.exp(-s/.22))
    }
    // Keep the top of the drive inside the lower blade.
    if(!blade){
     if(y>0)y*=.65
     const rear=step(t,.71,1)
     // Full, rounded underside behind the intake fans.
     if(y<0)y*=1+.32*step(t,.32,.81)*step(s,.08,.46)*(1-step(s,1.15,1.57))
     y*=1-.15*rear
     x+=.092*rear*step(-y,.097,.21)*(1-step(s,1.27,1.58))
     y+=inset(s)*rear+fairing(s)*step(x,.35,.67)
     y=Math.min(y,.133)
     // Tuck the inner drive shoulder beneath the tapered tail.
     z-=.105*(1-step(s,0,.43))*rear
    }
    if(blade&&s<.73){
     // Both blades start on the same curved equator of the spindle.
     // Ease back into the original foil before the fan housings end.
     const {w,cy}=hullAt(bodyRows,x)
     const angle=-parent.rotation.x,cs=Math.cos(angle),sn=Math.sin(angle)
     const weight=1-step(s,0,.73)
     const rise=(cy-.096)*weight
     // Seat the seam just inside the faceted hull to avoid hairline gaps.
     const reach=(w-.381-.001)*weight*Math.exp(-1.45*s)
     y*=1-Math.exp(-6*s)
     y+=cs*rise-sn*reach
     z+=sn*rise+cs*reach
    }
    points.push(x,y,z)
    const u=k*n+j,l=k*n+(j+1)%n
    if(k)faces.push(u-n,u,l,l,l-n,u-n)
   }
  }
  // The two surfaces coincide along the curved root. A flat triangle
  // fan here would cut across the fuselage. Share the edge instead.
  if(blade)for(let j=0;j<6*n;j++){
   const id=faces[j]
   if(id<n&&id>n/2)faces[j]=n-id
  }
  for(let j=1;j<n-1;j++){
   if(!blade)faces.push(0,j,j+1)
   faces.push(m*n,m*n+j+1,m*n+j)
  }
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
   loft(wing,[[0,-.54,1.82,.021],[.125,-.194,1.71,.099],[.26,-.043,1.605,.132],[.46,.067,1.51,.138],[.76,.164,1.415,.112],[1.48,.305,1.38,.058],[2.04,.40,1.392,.036],[2.164,.448,1.382,.025],[2.21,.525,1.33,.016],[2.224,.622,1.255,.005]],wingAlloy,true)
   if(up>0)continue
   // The drive housings tuck under the inner halves of the lower blades.
   const driveDepth=.64
   const drive=group(wing,0,-.149*driveDepth,0)
   drive.scale.y=driveDepth
   // Set the drive face behind the alloy leading edge. Keep the three
   // fan rims aligned with its sweep as the blade narrows toward the tip.
   const face=s=>.205*s+.308
   loft(drive,[[.01,.073,1.56,.13],[.29,face(.29),1.515,.17],[.53,face(.53),1.475,.202],[1.05,face(1.05),1.478,.216],[1.39,face(1.39),1.482,.186],[1.51,.635,1.221,.094],[1.61,.869,1.055,.015]],carbon)
   for(const [index,s] of [.437,.78,1.123].entries()){
    const fan=group(drive,face(s)+.024,-.026,s)
    fan.name="Thrust fan "+(sign===1?"L":"R")+(index+1)
    fan.rotation.y=Math.atan(.205)
    // Preserve circular fan mouths in the shallow drive housing.
    fan.scale.set(1,.78/driveDepth,.78)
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
   // A curved slot with a flared throat and a round outboard end.
   // Each section spans the dark lip, the recessed emitter and the far lip.
   const slot=[],tri=[],colors=[],steps=64
   const profile=[[-1,-.033],[-.86,.019],[-.68,.033],[-.6,.026],[-.52,.019],[0,.016],[.52,.019],[.6,.026],[.68,.033],[.86,.019],[1,-.033]]
   const count=profile.length
   for(let j=0;j<=steps;j++){
    const u=(1-Math.cos(pi*j/steps))/2,s=.195+1.16*u
    const z=s-.105*(1-step(s,0,.43))
    const bend=Math.exp(-((u-.166)**2)/.014)
    const y=inset(s)+fairing(s)-.033-.031*bend+.048*(1-step(u,0,.18))
    const cap=Math.min(1,u/.112,(1-u)/.053)
    const width=(.068+.014*bend-.016*u)*Math.sqrt(cap*(2-cap))
    for(let k=0;k<count;k++){
     const [v,d]=profile[k]
     slot.push(outlet(s)+d,y+width*v,z)
     const color=new T.Color(landed||Math.abs(v)>.6?0x081120:Math.abs(v)>.52?0x509cff:0xf2fcff)
     if(!landed&&Math.abs(v)<=.6)color.lerp(new T.Color(0x82baff),step(u,.72,1)*.78)
     colors.push(color.r,color.g,color.b)
     const n=j*count+k
     if(k&&j)tri.push(n-count-1,n-count,n,n-count-1,n,n-1)
    }
   }
   const nozzle=new T.BufferGeometry()
   nozzle.setAttribute('position',new T.Float32BufferAttribute(slot,3))
   nozzle.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   nozzle.setIndex(tri);nozzle.computeVertexNormals()
   mesh(drive,nozzle,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}),0,0,0)
   if(!landed){
    const center=[]
    for(let j=7;j<=56;j+=2){
     const start=3*(j*count+5)
     center.push(slot.slice(start,start+3))
    }
    for(const r of [.05,.074,.105,.146]){
     const glow=new T.MeshBasicMaterial({color:0x439aff,transparent:true,opacity:.011/r,depthWrite:false,blending:T.AdditiveBlending})
     loop(drive,glow,center,r)
    }
   }
  }
  // Wrap the light around the spindle up to the shared wing junction.
  const lens=Array.from({length:17},(_,j)=>{
   const x=1.92-.124*j/16
   const {w,cy}=hullAt(bodyRows,x)
   return [x+.005,cy-.004,w]
  })
  lens.unshift([1.927,.096,0])
  loop(side,landed?onyx:red,lens,.014)
  if(!landed)loop(side,new T.MeshBasicMaterial({color:0xff1125,transparent:true,opacity:.21,depthWrite:false,blending:T.AdditiveBlending}),lens,.032)
 }
 const frame=group(p)
 for(const child of [...p.children])if(child!==frame)frame.add(child)
 frame.rotation.z=landed?0:.104
 if(landed){
  // Match the lowest point of the curved nose to both lower wing tips.
  const contact=[shell.geometry.attributes.position,lamp.attributes.position]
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
   for(const pos of contact)for(let j=0;j<pos.count;j++)nose=Math.min(nose,pos.getX(j)*s+pos.getY(j)*c)
   floor=tips.reduce((y,t)=>Math.min(y,t.x*s+t.y*c),Infinity)
   if(nose>floor)lo=angle
   else hi=angle
  }
  frame.rotation.z=(lo+hi)/2
  frame.position.y=-1.36-floor
 }
 return p
}
