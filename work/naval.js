// TH17 and TH21. The cockpit sill follows the shoulder of each airframe.
if(is(17,21)){
 const red=edition==='SP373', proto=edition==='60502',yellow=edition==='SP351',mobius=edition==='SP350',variant=red||proto||yellow||mobius
 const su=i===21
 let lead=su?0x385579:0x77797b, main=su?0x7094b4:0x898b8d, pale=su?0xabbec8:0xc5c9c9, deep=su?0x354e67:0x39393c
 if(variant)[lead,main,pale,deep]=red?[0xb41229,0xe52536,0xffc320,0x75111c]:proto?[0xbaa44e,0xe3cb6e,0xf7e59f,0x48463d]:yellow?[0x484b51,0x828a8e,0xb4cbcf,0x42484c]:[0x455569,0x748399,0x9cabb6,0x364356]
 const lacquer=mat(main,.30,.39), graphite=mat(0x303339,.54,.39), edge=mat(pale,.34,.34), ink=mat(0x293139,.2,.6)
 const hullPts=su?[
 [-2.08,.003,.003,-.32],[-1.99,.15,.18,-.31],[-1.74,.315,.321,-.257],[-1.31,.515,.486,-.147],[-.92,.605,.665,-.083],[-.56,.641,.783,-.045],[-.2,.774,.842,.026],[.12,1,.874,.215],[.31,1.017,.859,.246],[.53,.915,.776,.196],[.77,.68,.69,.07],[1.1,.363,.589,.003],[1.49,.237,.455,.026],[1.87,.143,.218,.061],[2.23,.071,.11,.085],[2.31,.002,.002,.083]]:
 [[-2.28,.003,.003,-.25],[-1.98,.211,.193,-.217],[-1.61,.393,.392,-.16],[-1.16,.55,.581,-.121],[-.72,.633,.724,-.087],[-.36,.746,.801,.004],[-.115,.929,.869,.188],[.15,.961,.875,.198],[.53,.815,.856,.135],[.97,.54,.741,.044],[1.32,.357,.651,.018],[1.7,.221,.387,0],[1.9,.006,.006,0]]
 // Dorsal spine behind the canopy: height and lift of the hump from the part fit.
 {const bk=K('back',1),by=K('backY',0),bx=K('backX',su?.2:.15)
  hullPts.forEach(r=>{const w=Math.exp(-Math.pow((r[0]-bx)/.45,2));r[1]*=1+(bk-1)*w;r[3]=(r[3]??0)+by*w})}
 const x0=hullPts[0][0],x1=hullPts.at(-1)[0]
 let coating=paint((c,w,h)=>{
  c.scale(w/(x1-x0),h/6.283);c.translate(-x0,0)
  c.fillStyle=su?'#80a8c8':'#929393';c.fillRect(-3,0,6,6.29)
  function path(d,col,line=0){let q=new Path2D(d);c.fillStyle=c.strokeStyle=col;c.lineWidth=line;if(line)c.stroke(q);else c.fill(q)}
  for(let k=0;k<2;k++){
   c.save()
   if(k){c.translate(0,6.283);c.scale(1,-1)}
   if(variant){
    c.fillStyle='#'+main.toString(16);c.fillRect(-2.4,0,5,3.16)
    if(yellow){
     path('M-1.59 0H2V1.16L1.3 1.45L1.25 1.14L.61 1.1L.19 2.42L-.22 2.04L-.47 2.75L-1.59 2.39Z','#52535b')
     path('M-1.08 3.18L-.88 2.66L-.6 2.38L-.59 1.46L-.43 .91L-.12 1.82L-.26 1.65L-.39 2.62L-.67 3.18Z M.04 3.2L.37 2.16L-.07 1.43L.19 1.34L.76 2.12L.71 2.72L.54 3.2Z','#abc0c5')
     path('M-.28 3.17L.02 2.26L-.3 1.4','#ec4255',.011)
    }
    if(mobius){
     path('M-.36 3.22L-.53 2.91L-.22 2.66L-.18 2.44L.33 2.57L.44 2.25L.84 2.6L.94 3.22Z M.11 1.36L.47 1.41L.3 1.58L.05 1.57Z','#465566')
     path('M-.17 1.18L-.04 1.49L-.23 1.56Z M.16 1.24L-.08 2.12L.2 2.2 M-.28 2.57L-.25 2.81L.09 2.91','#bcc6d6',.013)
     path('M-2.4 0H-1.91V3.16H-2.4Z','#8292a5')
     path('M-1.91 1.14V2.05L-1.84 2.1V3.28 M-1.83 1.37 H-1.36 V1.88H-1.83Z M-1.63 1.37V1.73L-1.56 1.76V1.4 M-.97 1.12V2','#344252',.009)
    }else{
     path('M-2.4 0H-1.54V3.24H-2.4Z',proto?'#4e5356':'#f8f6f4')
     path('M-1.54 0V3.24 M-1.42 1.03H-.25 M.02 1.6L.22 1.68',red?'#902333':'#716956',.009)
     c.save();c.translate(red?-1.016:-.948,red?1.748:1.69);c.scale(k?1:-1,-1.33)
     c.font='900 '+(proto?.214:yellow?.365:.422)+'px Arial';c.textAlign='center'
     c.lineWidth=.014;c.strokeStyle=yellow?'#faf4b0':'#681c22';c.fillStyle=red?'#ffffff':yellow?'#69645e':'#af3521'
     const serial=red?'02':yellow?'013':'552'
     c.strokeText(serial,0,.114);c.fillText(serial,0,.114)
     if(red){c.font='bold .087px Arial';c.fillText('HAKU   RINFA',0,.438);c.fillStyle='#ffd550';c.fillText('✿',0,-.244)}
     c.restore()
     if(red){
      c.save();c.translate(-.256,1.823);c.scale(k?1:-1,-1.17)
      const disc=(x,y,a,b,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,pi*2);c.fill()}
      disc(0,-.075,.282,.333,'#fff9e0');disc(0,-.075,.268,.321,'#252134')
      for(let side of [-1,1]){
       disc(.235*side,-.17,.07,.109,'#251e31')
       disc(.212*side,-.225,.053,.043,'#ffce5c')
       disc(.178*side,.055,.07,.167,'#271c2b')
      }
      disc(0,.265,.123,.14,'#ffdf92');disc(0,.256,.107,.126,'#a11231')
      disc(0,-.032,.173,.172,'#ffd0b0');disc(-.024,-.169,.21,.1,'#322339')
      for(let side of [-1,1]){
       disc(.073*side,.005,.033,.061,'#461b32');disc(.073*side-.008,-.024,.014,.015,'#ffffff')
       disc(.132*side,.071,.023,.014,'#ff988b')
       disc(.104*side,.422,.048,.071,'#292033');disc(.122*side,.231,.058,.044,'#ffd6bb')
      }
      disc(0,.081,.023,.011,'#b41932')
      path('M-.188 -.11 Q-.018 -.037 .13 -.07 Q.018 -.116 .015 -.182Z','#281d32')
      c.restore()
     }
    }
   }else if(su){
    path('M-2.4 0H2.4V2.16 Q1.8 2.1 1.1 1.12 Q.67 .58 .15 1.78 T-.81 2.07 T-1.37 3.21H-2.4Z','#abd0e5')
    path('M-1.6 .66 H-.23 Q.1 2.1 -.21 2.69 Q-.4 3.16 -.4 3.15 H-1.6 Z','#3b5a7f')
    path('M-.63 2.29 Q-.27 2.13 -.15 1.87 C.11 1.35 -.58 .34 .1 0 L-.62 .07Z','#3b5a7f')
    path('M.37 .2 Q.55 1 .53 1.5 Q.5 2.2 .84 2.55 T1.22 3.31 H1.7 Q1.39 2.22 1 1.91 T.84 .72Z','#43688f')
    path('M.02 1.3 C.17 1.85 -.12 2.07 .18 2.15 Q.55 2.18 .37 2.98 L.08 3.28 H-.38Z','#79afd2')
    path('M.22 1.18 Q.13 2.24 .22 2.36 T.38 2.41','#253e66',.013);c.setLineDash([.036,.02])
    path('M.23 1.18 Q.14 2.24 .23 2.36 T.38 2.41','#ee3649',.011);c.setLineDash([])
    c.fillStyle='#d8e1e5';c.fillRect(-.532,1.67,.324,.201)
    path('M-.53 1.67 L-.21 1.87 M-.53 1.87 L-.21 1.67','#255b9c',.022)
    c.save();c.translate(-.922,1.655);c.scale(k?1:-1,-1.225)
    c.font='900 .328px Arial';c.textAlign='center';c.lineJoin='round'
    for(let [line,col] of [[.044,'#edf3fa'],[.021,'#141823']]){c.strokeStyle=col;c.lineWidth=line;c.strokeText('80',0,.116)}
    c.fillStyle='#a70c27';c.fillText('80',0,.116);c.restore()
    path('M-2.4 0H-1.54V3.24H-2.4Z','#e2e5e6')
    path('M-1.54 0V3.24 M-1.42 1.03H-.25 M.02 1.6L.22 1.68','#4e6070',.009)
   }else{
    path('M-.27 3.24 Q-.33 2.45 .01 2.52 T.54 2.68 Q.82 2.74 .69 2.92 T.98 3.28Z','#434448')
    path('M-.39 1.3 Q-.17 1 .26 1.34 T.33 1.89 Q.28 2.04 -.1 1.66Z','#4b4b4d')
    path('M-2.4 0H-1.91V3.28H-2.4Z','#c1c8c8')
    path('M-1.91 1.14V2.05L-1.84 2.1V3.28 M-1.83 1.37 H-1.36 V1.88H-1.83Z M-1.63 1.37V1.73L-1.56 1.76V1.4 M-.97 1.12V2 M.1 2.9L.36 2.66H.45 M-.037 1.7L.02 1.89L-.13 1.81Z','#393a3b',.012)
    path('M-.03 1.735L-.014 1.855L-.104 1.81Z','#434952')
    for(let j=0;j<3;j++)path('M'+(.71+j*.13)+' 2.05l-.1 .26 .08 .12 -.17 .27 .05 .075 -.13 .365 .04 .08','#696b6d',.011)
   }
   c.restore()
  }
 },2048,2048)
 const hullMesh=hull(p,new T.MeshStandardMaterial({map:coating,metalness:su?.21:.36,roughness:.39}),hullPts,144,52)   // finer rings for the turtle deck below
 // Glass, coaming and front bow are separate surfaces, with a continuous crown.
 const rows=su?[[-1.44,.25,.284,.018],[-1.3,.39,.564,.253],[-1.08,.415,.956,.446],[-.76,.476,1.235,.56],[-.49,.585,1.307,.545],[-.24,.785,1.325,.466],[.015,1.025,1.269,.286],[.139,1.171,1.18,.078]]:
 [[-1.59,.224,.235,.031],[-1.48,.273,.504,.257],[-1.29,.283,.743,.39],[-1.065,.376,1.027,.481],[-.823,.526,1.134,.478],[-.546,.761,1.162,.394],[-.324,.923,1.15,.31],[-.136,1.056,1.117,.124],[-.103,1.094,1.1,.047]]
 {const cx=K('cx',0),cl=K('cl',1),cy=K('cy',0),ch=K('ch',1),cw=K('cw',1),r0=rows[0][0]
  rows.forEach(r=>{r[0]=r0+(r[0]-r0)*cl+cx;r[1]+=cy;r[2]=r[1]+(r[2]-r[1])*ch;r[3]*=cw})}
 function interpolate(t,a,b,c,d){let m=(c-a)*.5,n=(d-b)*.5;return (2*b-2*c+m+n)*t*t*t+(-3*b+3*c-2*m-n)*t*t+m*t+b}
 function dome(t,u){
  let j=Math.min(rows.length-2,Math.floor(t)),d=t-j
  let [x,base,top,r]=rows[j].map((v,n)=>interpolate(d,rows[Math.max(j-1,0)][n],v,rows[j+1][n],rows[Math.min(j+2,rows.length-1)][n]))
  return [x,base+Math.cos(u)*(top-base),r*Math.sin(u)]
 }
 const n=rows.length-1
 // Turtle deck. The part fit moved the canopy forward, shortened it and lowered the hump behind it, which left
 // the back of the glass standing almost half a unit above the spine, with the coaming skirts, the seat back
 // and a slot between them showing from behind. On the kits the glass ends on the spine, so the top of the
 // hull is raised under the rear of the canopy up to its sill (a deck behind the seat), swallows the tip of the
 // glass and the ends of the sill rails, and runs back from there onto the hump. The hull's own vertices move,
 // so the painted skin carries on over the deck with no seam, and the lift is smooth across and along the hull.
 // The morph keeps the centre it had before, so the fitted proportions do not change.
 {
  const g=hullMesh.geometry,pos=g.attributes.position,v=new T.Vector3(),ring=145
  g.computeBoundingBox();hullMesh.userData.morphBox=g.boundingBox.clone()
  const S=Array.from({length:241},(_,k)=>dome(k*n/240,pi/2))   // sill line: x, height, half-width
  const C=Array.from({length:241},(_,k)=>dome(k*n/240,0))   // crown of the glass: x, height
  const crownAt=x=>{let k=1;while(k<C.length-1&&C[k][0]<x)k++;const a=C[k-1],b=C[k],t=Math.min(1,Math.max(0,(x-a[0])/((b[0]-a[0])||1)));return a[1]+(b[1]-a[1])*t}
  const sillAt=x=>{let k=1;while(k<S.length-1&&S[k][0]<x)k++;const a=S[k-1],b=S[k],t=Math.min(1,Math.max(0,(x-a[0])/((b[0]-a[0])||1)));return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
  const surf=(x,z)=>{const q=hullAt(hullPts,x);return q.cy+q.h*Math.sqrt(Math.max(0,1-(z/q.w)**2))}
  const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},bump=s=>s>=1?0:(1-s*s)**2
  const cl0=K('cl',1),cr=su?-1.44:-1.59,headX=cr+((su?-.621:-.855)-cr)*cl0+K('cx',0),seatX=headX+.315*cl0
  const [xEnd,,rEnd]=S.at(-1),deck=x=>Math.max(sillAt(x)[0]-.012+.03*sm(xEnd-.2,xEnd,x),(crownAt(x)+.01)*sm(xEnd-.05,xEnd-.015,x))   // rises over the last of the glass and hoods its tip
  // crest behind the glass: a Hermite curve from the tip of the glass down onto the hull top, meeting it tangentially
  const run=su?.85:.8,x1=xEnd+run,y0=deck(xEnd),y1=surf(x1,0),m0=-.35,m1=(surf(x1+.01,0)-surf(x1-.01,0))/.02
  const crest=x=>{const t=Math.min(1,Math.max(0,(x-xEnd)/run)),t2=t*t,t3=t2*t;return Math.max(surf(x,0),(2*t3-3*t2+1)*y0+(t3-2*t2+t)*run*m0+(3*t2-2*t3)*y1+(t3-t2)*run*m1)}
  for(let j=0;j<pos.count;j++){
   v.fromBufferAttribute(pos,j);const x=v.x,az=Math.abs(v.z)
   if(x<headX-.1||x>x1)continue
   const q=hullAt(hullPts,x);if(v.y<=q.cy)continue
   let lift=0
   if(x<=xEnd){
    // under the glass: the sides rise to the sill; behind the seat the deck fills right across
    const [,r]=sillAt(x),Lr=Math.max(0,deck(x)-surf(x,r)),wf=Math.max(.25,.58-r),fill=sm(seatX-.05,seatX+.15,x)
    lift=Lr*(az>=r?bump((az-r)/wf):Math.max(fill,bump((r-az)/.14)))*sm(headX-.1,headX+.15,x)
   }else{
    // behind the glass: a rounded spine, as wide as the deck, narrowing its flat top to nothing
    const s=x-xEnd,rp=rEnd*(1-sm(0,.1,s)),W=.58+.06*s/run,Lc=crest(x)-surf(x,0)
    lift=Lc*(az<=rp?1:bump((az-rp)/(W-rp)))
   }
   lift*=sm(.15,.45,(v.y-q.cy)/q.h)   // only the top of the hull moves, never its sides
   if(lift>0)pos.setY(j,v.y+lift)
  }
  g.computeVertexNormals()
  const nr=g.attributes.normal   // hull() rings share their first and last vertex: average the seam again
  for(let j=0;j<nr.count;j+=ring){const a=new T.Vector3().fromBufferAttribute(nr,j).add(new T.Vector3().fromBufferAttribute(nr,j+ring-1)).normalize();nr.setXYZ(j,...a.toArray());nr.setXYZ(j+ring-1,...a.toArray())}
 }
 function skin(fn,a,b,col,N=40,M=42){
  let ps=[],ix=[]
  for(let j=0;j<=N;j++)for(let k=0;k<=M;k++){
   let f=ps.length/3
   ps.push(...fn(a+(b-a)*j/N,(k/M-.5)*pi))
   if(k&&j)ix.push(f-M-2,f-M-1,f,f-M-2,f,f-1)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals()
  return mesh(p,g,col,0,0,0)
 }
 let shell=new T.MeshPhysicalMaterial({color:su?0x71869d:0x414953,transparent:true,opacity:su?.315:.54,metalness:.34,roughness:.17,clearcoat:.76,depthWrite:false})
 PART='canopy'
 skin(dome,0,n,shell)
 for(let s of sides){
  const sill=t=>dome(t,s*pi/2)
  // the rails dip over the last bay so that they run into the turtle deck instead of ending on top of it
  let samples=Array.from({length:43},(_,k)=>{const t=k*n/42,q=sill(t),d=Math.min(1,Math.max(0,t-(n-1)));q[1]-=.045*d*d*(3-2*d);return q})
  loop(p,ink,samples,.031);loop(p,su?lead:edge,samples.map(([x,y,z])=>[x,y-.012,z+s*.014]),.023)
  skin((t,u)=>{let [x,y,z]=sill(t),a=u/pi+.5;return [x,y-a*.23,z*(1-a)]},0,n,mat(su?lead:main),36,3).material.side=T.DoubleSide
 }
 // The frame closes over the front end of the bubble. At the back the sill rails run into the raised spine
 // (turtle deck above), as on the kit: no hoop over the tip of the glass.
 loop(p,ink,Array.from({length:17},(_,k)=>dome(0,(k/16-.5)*pi)),.031)
 if(su)for(let t of [2.31,5.31])loop(p,0x8197ab,Array.from({length:29},(_,k)=>dome(t,(k/28-.5)*pi)),.016)
 PART=''
 // The pilot keeps his place inside the canopy when the part fit moves or shortens it.
 const cr0=su?-1.44:-1.59,ccl=K('cl',1),px=cr0+((su?-.621:-.855)-cr0)*ccl+K('cx',0),py=(su?.827:.719)+K('cy',0),r=su?.333:.303
 box(p,0x26313c,px+.315*ccl,py-.26,0,.16,.538,.51*Math.min(1,K('cw',1)+.05)).rotation.z=-.35
 let head=aviator(p,px,py,0,r*K('pilotS',1),mobius?0xe42e34:variant?0xeff1f1:su?0xe6e2d9:0x9da1a6,0x10161e,variant?0x465355:su?0xdc4c22:0x42484a)
 if(mobius)for(let j of [-1,1])loop(head,W,[[-.72,.52,j*.405],[-.27,.818,j*.457],[.28,.829,j*.435],[.7,.541,j*.405]],.059)
 if(su){
  for(let s of sides){
   const ox=x=>cr0+(x-cr0)*ccl+K('cx',0),oy=K('cy',0)
   box(p,0xcb411a,ox(-.577),.522+oy,.195*s,.405,.214,.106).rotation.z=-.45
   loop(p,0x51483e,[[ox(-.368),.797+oy,.284*s],[ox(-.561),.655+oy,.305*s],[ox(-.728),.503+oy,.267*s]],.035)
  }
  for(let k=-1;k<=1;k++)for(let s of sides){let th=.88+.278*k
   ball(head,0x40434c,-.544,Math.sin(th)*.821+.058,s*Math.cos(th)*.821,.083)}
  ball(p,edge,-1.387,.393,0,.062,.065,.058)
  onto(rod(p,W,[.37,1.196,0],[.4,1.375,0],.026),[0,-1,0],'move',.03,.4)  // mast sits on the lowered spine
 }else{
  for(let s of sides)loop(head,0x333539,[[-.76,.575,s*.39],[-.27,.674,s*.696],[.25,.692,s*.706],[.61,.594,s*.585]],.023)
 }
 let shroud=group(p,px-.435*ccl+.25*(1-ccl),py-.305,0);shroud.rotation.z=.48;shroud.scale.set(ccl,1,Math.min(1,K('cw',1)*.95))  // panel shrinks and backs off with a shorter, narrower canopy
 box(shroud,su?0x687887:0x2e343b,0,0,0,.231,.21,.48)
 for(let s of sides)box(shroud,su?0x596675:0x343737,.014,-.016,.249*s,.212,.21,.063).rotation.x=-s*.17
 box(shroud,su?0x8393a3:0x383a3c,.017,.116,0,.161,.024,.351)
 for(let k=0;k<4;k++)cyl(shroud,0x13161b,.121,.021,(k-1.5)*.094,.034,.014,"x")
 const surface=(par,c,pts,h,y,vert=false)=>{
  if(h<=.01){
   // a painted panel, camouflage patch or tip band, as on the kit: a thin film lying on the skin under it,
   // not a raised slab with rounded edges (a fin's film is bedded where its side is known)
   let sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z))),geo=new T.ExtrudeGeometry(sh,{depth:.0015,bevelEnabled:false});geo.translate(0,0,-.00075)
   let m=mesh(par,geo,c,0,y,0);if(!vert){m.rotation.x=pi/2;onto(m,[0,-(Math.sign(y)||1),0],'skin',-.001,.08)}
   return m
  }
  let q=poly(par,c,pts,h,vert);q.position.y=y;return q
 }
 for(let s of sides){
  let g=group(p);g.scale.z=s
  let wing=part(group(g,0,su?-.157:.04,0),'wing')
  let outline=su?[[-.79,.52],[.48,2.081],[.943,2.081],[.918,.57]]:[[-1.1,.47],[.559,2.024],[.945,1.94],[1.45,1.316],[.989,.406]]
  surface(wing,edge,outline,.052,0)
  let panel=su?[[-.73,.52],[.503,2.037],[.91,2.037],[.87,.57]]:[[-.97,.47],[.601,1.972],[.924,1.881],[1.39,1.306],[.951,.406]]
  const films=[surface(wing,lacquer,panel,.01,.031)],lines=[]
  const patches=su?[[[-.46,.897],[.268,.541],[.34,.95],[.215,1.21],[.418,1.519],[.365,1.89],[.22,1.693],[.078,1.357]],[ [.497,.673],[.891,.782],[.892,1.19],[.719,1.23],[.64,1.1] ]]:
  [[[-.52,.801],[-.403,.711],[.17,.662],[.772,.836],[.561,1.174],[.809,1.488],[.74,1.73],[.48,1.681],[.303,1.382],[.32,1.201],[-.14,1.073]]]
  if(yellow||red)films.push(surface(wing,0xffc51a,[[.064,1.605],[.498,2.078],[.94,2.078],[.92,1.595]],.01,.052))
  if(red)films.push(surface(wing,0xffc51a,[[-.12,1.15],[.304,1.465],[.907,1.54],[.884,1.268],[.53,1.338]],.01,.054))
  if(!proto&&!red)for(let pat of patches)films.push(surface(wing,su?lead:deep,pat,.001,.043))
  // Hinge and walk lines are printed on the kit: they are painted into every film they cross (below), so they
  // lie flat on the cambered skin instead of standing off it as straight rods.
  let line=(v,w)=>lines.push([v,w])
  if(su){
   line([.688,.747],[.761,2.022])
   let insignia=group(wing,.59,.065,1.596);insignia.rotation.x=-pi/2
   if(red||yellow){
    onto(cyl(wing,red?0xd62037:0xb51c27,.596,.077,1.82,.134,.002),[0,-1,0],'skin',-.001,.06)   // a printed disc under the number
    label(insignia,red?'✿':'13',0,-.225,.032,.192,.149,red?'#ffcf30':'#eeeeea',0)
    if(red)label(insignia,'HAKU   RINFA',-.03,.267,.051,.48,.075,'#b61335',0)
    if(yellow){
     films.push(surface(wing,pale,[[-.165,1.11],[.151,1.241],[.218,1.158],[.414,1.506],[.318,1.423],[.22,1.551]],.003,.063))
     films.push(surface(wing,lead,[[.337,.814],[.693,.928],[.849,1.141],[.631,1.088],[.356,1.27],[.432,1.075]],.003,.056))
    }
   }
   // the wing star is a printed decal: white-edged red star films bedded on the skin, not bevelled slabs
   if(!yellow&&!red)for(let k of [1,.846])onto(surface(insignia,k==1?W:R,Array.from({length:10},(_,j)=>[.224*k*Math.sin(j*pi/5)*(j%2?.421:1),.224*k*Math.cos(j*pi/5)*(j%2?.421:1)]),.001,0,true),[0,0,-1],'skin',-.001,.1).position.z=.01*(2-k)
   PART='store'
   for(let z of [1.54,1.905]){
    box(wing,main,.58,-.125,z,.508,.19,.066)
    cyl(wing,W,.44,-.256,z,.054,.914,'x')
    cyl(wing,W,-.06,-.256,z,.006,.123,'x',.053)
    for(let j=0;j<4;j++){let t=group(wing,.44,-.256,z);t.rotation.x=j*pi/2;box(t,W,.328,.077,0,.177,.078,.016);box(t,W,-.214,.069,0,.113,.063,.012)}
   }
   PART=''
   let canard=surface(g,pale,[[-.88,.55],[-.57,1.04],[-.437,1.05],[-.43,.55]],.013,-.252)
   canard.rotation.x-=.10;part(canard,'canard')
  }else{
   line([.93,1.854],[1.365,1.318]);line([1.094,1.653],[.775,1.333])  // walk lines lie on the panel, just inside its trailing edge
   if(mobius){
    let chevron=group(wing,.688,.076,1.463)
    for(let j=0;j<4;j++)surface(chevron,0xd0dae3,[[.151-j*.062,0],[.232-j*.062,.142],[.187-j*.062,.142],[.106-j*.062,0],[.187-j*.062,-.142],[.232-j*.062,-.142]],.001,j*.002)
   } else if(s===1)badge(wing,17,.586,.069,1.424,.142,1,true)
   onto(cyl(wing,R,.671,.066,1.858,.033,.002),[0,-1,0],'skin',-.001,.06)   // printed light dot
   {const tag=onto(group(wing,1,0,1.529),[0,-1,0],'skin',-.001,.08);tag.rotation.y=-.77;box(tag,ink,0,.078,0,.319,.002,.094);box(tag,pale,0,.0795,0,.243,.002,.029)}  // formation light strip: printed, flat on the skin
  }
  if(lines.length)for(const f of films)paintOn(f,[-1.0,.38,1.42,2.1],(c,ink)=>{c.strokeStyle=ink('#293139');c.lineWidth=.01;c.lineCap='round';for(const [v,w] of lines){c.beginPath();c.moveTo(...v);c.lineTo(...w);c.stroke()}},1024)
  // Duct mouths and paired jet pipes.
  let duct=group(g,0,(su?-.389:-.256)+K('inY',0),su?.785:.822);duct.scale.y=K('inH',1)
  let lip=(su?-.51:-.737)+K('inX',0)
  let mouth=part(group(duct,lip,0,0),'intake');mouth.rotation.z=K('inRake',su?.01:.13);mouth.rotation.y=K('inCant',su?-.02:.21)
  box(duct,lead,lip+.593,0,0,1.162,.43,.437)
  box(mouth,0x121820,su?.072:-.005,0,0,.035,.376,.379)
  for(let k of sides){box(mouth,main,0,0,.225*k,.17,.462,.041);box(mouth,pale,0,.219*k,0,.17,.038,.432)}  // lip frame belongs to the intake, as on the kit
  if(su)for(let j=0;j<9;j++)box(mouth,j%2?Y:B,-.097,.208,-.176+.044*j,.012,.036,.042)
  if(su){
   let cover=group(mouth,.023,-.009,0)
   box(cover,main,0,0,0,.046,.382,.395)
   for(let j=0;j<8;j++)box(cover,lead,-.023,-.153+j*.042,0,.028,.01,.384)
   box(duct,main,.816,.346,0,1.054,.231,.449)
  }else{
   box(duct,main,.132,.081,0,.996,.375,.452)
  }
  let pipe=part(group(g,0,su?.108:-.044,su?.73:.459),'nozzle')
  if(su){
   // The engine fairing runs back to wherever the fitted nozzle now starts (the nozzle parts span x 1.351..1.835
   // and are moved about their centre by the nozzle knobs), so no daylight opens between fairing and nozzle.
   const nozFront=1.593+(1.351-1.593)*K('nozzleL',1)+K('nozzleX',0),tail=Math.max(1.356,nozFront+.04)
   PART='body';hull(pipe,lacquer,[[.19,.206,.194,-.14],[.724,.397,.361,-.03],[1.18,.317,.33],[tail,.315,.332]]);PART=''
   for(let j=0;j<3;j++)cyl(pipe,j==1?steel:graphite,1.431+.158*j,0,0,.328-.026*j,.16,'x',.305-.026*j)
   cyl(pipe,0x15181c,1.821,0,0,.235,.016,'x')
   for(let k=0;k<20;k++){let st=group(pipe);st.rotation.x=k*pi/10;rod(st,ink,[1.375,.33,0],[1.835,.255,0],.008)}
  }else{
   box(pipe,graphite,1.449,0,0,.642,.342,.664)
   for(let k of sides){let seg=box(pipe,0x453e3d,1.677,.165*k,0,.44,.068,.676);seg.rotation.z=-k*.18}
   box(pipe,0x121113,1.781,0,0,.026,.208,.603)
  }
  let fin=part(group(g,su?1.14:.897,su?.132:.042,su?.936:.875),'fin')
  fin.rotation.x=su?.052:.379
  const shape=su?[[-.384,0],[.153,1.024],[.338,1.024],[.486,0]]:[[-.531,0],[.051,1.004],[.466,.96],[.561,.021]]
  const finSkin=surface(fin,su?lacquer:edge,shape,.043,0,true)
  // The rudder hinge is a dark printed line, as on the kit: painted into the fin skin and into the camouflage film over it.
  const hinge=(c,ink)=>{c.strokeStyle=ink('#293139');c.lineWidth=.01;c.lineCap='round';c.beginPath();c.moveTo(.309,.07);c.lineTo(.199,.935);c.stroke()}
  // Fin tips are painted over the rounded tip on the kit (white, yellow on the Yellow 13 jet), not capped with a block.
  paintOn(finSkin,[-.6,-.08,.64,1.1],(c,ink)=>{hinge(c,ink);if(su&&!red){c.fillStyle=ink(yellow?'#ffca10':'#fafafa');c.fillRect(.08,su?.956:2,.34,.2)}})
  for(let sign of sides){
   const patch=su?[[-.19,.295],[.098,.86],[.321,.861],[.399,.212],[.266,.36]]:[[-.372,.072],[.067,.877],[.319,.835],[.381,.126]]
   const film=onto(surface(fin,su?lead:deep,patch,.001,0,true),[0,0,-sign],'skin',-.001,.08);film.position.z=.029*sign
   paintOn(film,[-.4,.05,.42,.9],hinge)
   if(su&&!yellow&&!red){
    // a printed star: a flat film on the camouflage, not a bevelled slab
    onto(surface(fin,R,Array.from({length:10},(_,j)=>[.19+.105*Math.sin(j*pi/5)*(j%2?.43:1),.786+.105*Math.cos(j*pi/5)*(j%2?.43:1)]),.001,0,true),[0,0,-sign],'skin',-.001,.08).position.z=.049*sign
   }
   if(variant){
    if(yellow){
     const camo=onto(surface(fin,0xa5babf,[[-.161,.244],[.005,.605],[.113,.504],[.239,.71],[.308,.571],[.371,.331],[.243,.378],[.085,.203]],.001,0,true),[0,0,-sign],'skin',-.001,.08);camo.position.z=.049*sign
     paintOn(camo,[-.2,.17,.4,.75],hinge)
     onto(cyl(fin,0xd13936,.154,.652,.066*sign,.091,.002,'z'),[0,0,-sign],'skin',-.001,.06)
    }
    if(mobius)onto(cyl(fin,0x1c2939,.164,.58,.063*sign,.161,.002,'z'),[0,0,-sign],'skin',-.001,.06)   // a decal disc, flat on the fin
    label(fin,red?'✿':yellow?'13':proto?'552':'∞',.163,.634,.083*sign,.273,red||mobius?.277:yellow?.109:.135,red||yellow?'#ffd758':proto?'#b33f24':'#84b2dc',sign>0?0:pi).scale.x=s
    label(fin,red?'02':yellow?'YELLOW':proto?'★':'MOBIUS 1',.123,.319,.064*sign,.34,yellow?.079:su?.169:.081,proto?'#c6231d':'#f3f4f7',sign>0?0:pi).scale.x=s
   }else{
   label(fin,su?'80':'FF',.153,su?.596:.42,.064*sign,su?.201:.322,.178,su?'#e0373c':'#dedbd7',sign>0?0:pi).scale.x=s
   label(fin,su?'✸':'AF 09 80',.123,.234,.064*sign,.35,su?.292:.072,su?'#f5bc46':'#f2f1e4',sign>0?0:pi).scale.x=s
  }
  }
  // Flanker stabilators pivot beside the round pipes. The Raptor's
  // leading edge clears the swept trailing edge of the diamond wing.
  const emp=part(group(g,1.416,su?.072:-.082,su?.862:.684),'htail')
  const outlineTail=su?[[-.18,0],[.409,.825],[.714,.802],[.756,.212],[.13,.132]]
   :[[-.261,0],[.133,.71],[.469,1.051],[.73,.499],[.379,.092]]
  surface(emp,su?main:edge,outlineTail,.031,0)
  const inlay=su?[[.136,.252],[.442,.717],[.622,.708],[.562,.448],[.353,.318]]
   :[[.019,.253],[.219,.686],[.446,.913],[.578,.581],[.329,.39]]
  surface(emp,su?lead:main,inlay,.002,.038)
  const wx=su?.712:.415,wz=su?1.005:1.03
  rod(g,steel,[.313,-.356,.75],[wx,-.948,wz],.048)
  rod(g,edge,[.886,-.418,.749],[.446,-.91,wz],.032)
  box(g,su?lead:main,.588,-.663,.867,.363,.499,.048).rotation.z=-.37
  tire(g,wx,-.948,wz,.238,.157,su?0x354334:W)
 }
 rod(p,steel,[-1.099,-.381,0],[-1.123,-1.03,0],.036)
 rod(p,edge,[-.811,-.536,0],[-1.136,-.969,0],.028)
 for(let s of sides)box(p,su?main:edge,-1.053,-.746,s*.129,.448,.265,.028).rotation.z=.132
 if(su)for(let s of sides)tire(p,-1.118,-.999,s*.087,.187,.139,0x46513d)
 else tire(p,-1.12,-1.035,0,.151,.105,W)
 for(let ob of p.children)ob.position.y-=.174
 return p
}
