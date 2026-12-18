if(is(6,18,26)){
  // Section curves run along y in the central pods, along x for engine pods.
  const graphite=mat(0x121319,.16,.46), seam=mat(0x535966,.36,.5), ink=mat(0x090a0d,.09,.46)
  const ti=mat(0x9198a1,.78,.31), alu=mat(0xb1b6c4,.62,.354)
  const glazing=new T.MeshPhysicalMaterial({color:0x3b4249,transparent:true,opacity:.54,metalness:.28,roughness:.17,clearcoat:1,depthWrite:false})
  if(i===18){glazing.color.set(0x1b1e25);glazing.opacity=.76}
  const mix=(a,b,t)=>a+(b-a)*t
  const path=(o,c,fn,n,r)=>loop(o,c,Array.from({length:n+1},(_,j)=>fn(j/n)),r)
  function patch(o,c,fn,nu=24,nv=12){
    const pos=[],uv=[],ix=[],geo=new T.BufferGeometry()
    for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){
      const a=j*(nu+1)+k,b=a+nu+1
      pos.push(...fn(k/nu,j/nv));uv.push(k/nu,j/nv)
      if(k<nu&&j<nv)ix.push(a,a+1,b,b,a+1,b+1)
    }
    geo.setIndex(ix);geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.computeVertexNormals();return mesh(o,geo,c,0,0,0)
  }
  function decal(o,fn,draw,w=512,h=256,dir='normal'){
    let m=new T.MeshBasicMaterial({map:paint(draw,w,h),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-3,side:T.DoubleSide})
    const d=patch(o,m,fn,36,12)
    // beds on the skin under it, like a kit decal; with no direction it is printed on a frame bar it already wraps
    return dir?onto(d,dir,'skin',-.0015,.06):(d.userData.flex=1,d)
  }
  function pod(o,m,rows){
    // rows are height, foremost and aftmost stations, and semi-width
    const cur=new T.CatmullRomCurve3(rows.map(([y,x0,x1,rz])=>new T.Vector3(x0,x1,rz)),false,'catmullrom')
    function point(a,t,d=0){
      const r=t*(rows.length-1), k=Math.min(rows.length-2,Math.floor(r)),v=cur.getPoint(t)
      return [(v.x+v.y)/2-((v.y-v.x)/2+d)*Math.cos(a),mix(rows[k][0],rows[k+1][0],r-k),(v.z+d)*Math.sin(a)]
    }
    patch(o,m,(u,v)=>point(u*pi*2,v),72,48)
    return point
  }
  function starAndBars(ctx,x,y,r,modern){
    ctx.save();ctx.translate(x,y);ctx.scale(r,r)
    const navy='#142132',cream='#fffef3'
    function disc(rad,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,rad,0,2*pi);ctx.fill()}
    if(modern){disc(1.1,cream);ctx.fillRect(-1.92,-.51,3.84,1.02)}
    disc(1,navy);ctx.fillRect(-1.83,-.42,3.66,.84)
    ctx.fillStyle=cream;ctx.fillRect(-1.69,-.28,3.38,.56)
    if(modern){ctx.fillStyle='#c7212d';ctx.fillRect(-1.69,-.10,3.38,.20)}
    disc(.99,navy);ctx.fillStyle=cream;ctx.beginPath()
    for(let k=0;k<10;k++){let r=k%2?.35:.94;ctx.lineTo(r*Math.sin(k*pi/5),-r*Math.cos(k*pi/5))}
    ctx.fill();ctx.restore()
  }
  function bucket(o,x,y,z,h){
    let g=group(o,x,y,z);g.scale.setScalar(h)
    box(g,ink,0,0,0,.33,.49,.41).rotation.z=-.23
    box(g,0x444539,-.123,.05,0,.15,.38,.37).rotation.z=-.23
    box(g,0x33363c,.01,.27,0,.21,.19,.25)
    for(let s of sides)rod(g,0x8d865f,[-.193,.21,.112*s],[-.24,-.14,.073*s],.019)
  }
  if(i===18){
    const legs=p
    const airframe=group(legs,.017,-.171,0)
    airframe.scale.set(1,1.035,.972)
    {
    const p=airframe
    const skin=mat(0x191a22,.18,.51), chine=mat(0x24252e,.16,.49)
    // Rows next to the chine (y=-.154 and .045) pull in with the 'sharp' knob, so the chine reads as a knife edge.
    const fusRows=[[-1.075,-.11,-.105,.002],[-1.01,-.48,.29,.35],[-.84,-.79,.67,.61],[-.58,-1.015,.91,.78],[-.35,-1.2,1.19,.91],[-.154,-1.65,1.48,1.025],[-.08,-1.95,1.86,1.089],[.045,-1.64,1.54,1.005],[.25,-1.42,1.03,.865],[.52,-1.21,.54,.723],[.69,-1.106,.287,.653],[.793,-1.04,.128,.59],[.825,-.97,.04,.52],[.83,-.5,-.49,.002]],sharp=K('sharp',0)
    for(const j of [5,7]){const r=fusRows[j];r[1]*=1-.08*sharp;r[2]*=1-.08*sharp;r[3]*=1-.1*sharp}
    let fus=pod(p,skin,fusRows)
    PART='canopy'
    // The kit cockpit is a cone that grows out of the body: blend the old dome toward a straight-sided cone
    // with its apex where the part fit puts it.
    const domeRows=[[.697,-1.108,.291,.657],[.82,-1.05,.18,.573],[1.075,-.915,.082,.484],[1.288,-.81,-.009,.367],[1.382,-.75,-.09,.30],[1.425,-.63,-.205,.224],[1.465,-.44,-.437,.001]]
    {const dh=K('domeH',1);domeRows.forEach(r=>{r[0]=.697+(r[0]-.697)*dh})}
    const cone=K('cone',0),ay=K('apexY',1.465),axp=K('apexX',-.4385),b0=domeRows[0]
    const coneRows=domeRows.map(([y])=>{const t=(y-b0[0])/(domeRows.at(-1)[0]-b0[0]),yy=b0[0]+t*(ay-b0[0]);return [yy,mix(b0[1],axp,t),mix(b0[2],axp,t),mix(b0[3],.001,t)]})
    let top=pod(p,glazing,domeRows.map((r,j)=>r.map((v,k)=>mix(v,coneRows[j][k],cone))))
    const capV=K('capV',.622),apexShift=[mix(-.4385,axp,cone)+.4385,mix(.697+(1.465-.697)*K('domeH',1),ay,cone)-1.465]
    // Framing wraps the windscreen, with a sloping aft bulkhead.
    patch(p,skin,(u,v)=>top(mix(2.21,2*pi-2.21,u),v,.007))
    patch(p,skin,(u,v)=>top(2*pi*u,capV+(1-capV)*v,.009),48)
    path(p,graphite,u=>top(u*2*pi,.048,.008),48,.027)
    path(p,graphite,u=>top(u*2*pi,capV+.015,.005),48,.017)
    PART=''
    for(let s of sides){
      for(let a of [1.025,2.22])path(p,ink,v=>top(s*(a-.538*v),.641*v,.013),15,.026)
      // warning triangle on the black frame just behind the side window, as on the kit
      decal(p,(u,v)=>top(s*(2.26+.4*(s===1?u:1-u)),.158+.172*v,.01),c=>{
        for(let k of [0,1]){c.fillStyle=k?'#e52b20':'#fafafa';c.beginPath();c.moveTo(255,253-k*45);c.lineTo(30+k*57,13+k*25);c.lineTo(480-k*57,13+k*25);c.closePath();c.fill()}
      })
    }
    cyl(p,graphite,-.57+apexShift[0],1.479+apexShift[1],0,.044,.122);cyl(p,ti,-.57+apexShift[0],1.54+apexShift[1],0,.029,.005)
    bucket(p,-.209,1,0,1.12);ball(p,graphite,-.856,.86,0,.173,.128,.297)
    ball(p,ink,-.4,.824,0,.51,.056,.443)
    // Thin chine extends forward of the radome. All panel breaks are recessed in tone.
    part(poly(p,chine,[[-2.24,0],[-2.13,-.15],[-1.64,-.53],[-.96,-.905],[-.36,-1.206],[.113,-1.54],[.855,-1.81],[1.87,-1.66],[1.99,0],[1.87,1.66],[.855,1.81],[.113,1.54],[-.36,1.206],[-.96,.905],[-1.64,.53],[-2.13,.15]],.037),'wing').position.y=-.126
    for(let s of sides){
      path(p,seam,v=>fus(s*(.67-.13*v),.46+v*.265,.0025),12,.005)
      decal(p,(u,v)=>{
        let h=.546+.111*v,x=mix(-1.093,.353,s>0?u:1-u)
        let x0=fus(0,h)[0],x1=fus(pi,h)[0],a=Math.acos((x1+x0-2*x)/(x1-x0))
        return fus(s*a,h,.012)
      },(c,w,h)=>{
        c.scale(w/1152,h/192);starAndBars(c,s===1?999:141,93,67,true)
        c.font='bold 129px Arial';c.fillStyle='#f5f4ef';c.fillText('U.S. AIR FORCE',s===1?0:301,147,831)
      },1152,192)
      decal(p,(u,v)=>fus(s*(1.285+(s>0?u:1-u)*.315),.675+.049*v,.008),(c,w,h)=>{
        c.fillStyle='#ecbc19';c.fillRect(14,21,469,207);c.fillStyle='black';c.font='bold 165px Arial';c.fillText('RESCUE',27,184,440)
      })
      let g=group(p,.791,-.181,s*1.436)
      const nac=[[-.928,.392,.392],[-.862,.429,.429],[-.423,.472,.472],[.32,.47,.47],[.79,.436,.436],[1.158,.367,.367]]
      hull(g,skin,nac)
      PART='intake';cyl(g,ink,-.93,0,0,.391,.022,'x');cyl(g,graphite,-1.195,0,0,.006,.601,'x',.346)
      PART='nozzle';cyl(g,mat(0x4d4a4e,.63,.39),1.251,0,0,.368,.22,'x',.313)
      cyl(g,ink,1.365,0,0,.279,.013,'x')
      for(let j=0;j<14;j++){
        let a=j*2*pi/14
        rod(g,graphite,[1.137,.368*Math.cos(a),.368*Math.sin(a)],[1.366,.314*Math.cos(a),.314*Math.sin(a)],.005)
      }
      PART=''
      for(let x of [-.335,.498,.807]){
        let r=hullAt(nac,x).h+.002
        path(g,graphite,t=>[x,r*Math.cos(2*pi*t),r*Math.sin(2*pi*t)],32,.005)
      }
      part(poly(g,chine,[[-.843,0],[-.237,s*.531],[.704,.769*s],[1.107,.775*s],[1.172,0]],.026),'wing').position.y=-.01
      let fin=part(group(g,.153,.356,0),'fin');fin.rotation.x=-s*.193
      poly(fin,skin,[[-.423,.055],[.04,.948],[.74,.96],[.891,.109],[.886,-.012]],.059,true)
      for(let t of [s]){
        label(fin,'17967',.425,.853,t*.055,.403,.141,'#fffdf1',t===1?0:pi)
        label(fin,'1',.397,.465,t*.055,.282,.679,'#b71929',t===1?0:pi)
        rod(fin,graphite,[-.376,.167,t*.051],[.872,.167,t*.051],.008)
        // The bolt is a printed decal on the kit: a flat film bedded on the fin, not a bevelled slab standing off it.
        const boltGeo=new T.ExtrudeGeometry(new T.Shape([[.214,.606],[.448,.448],[.402,.431],[.65,.201],[.37,.412],[.418,.431],[.244,.509]].map(([x,y])=>new T.Vector2(x,y))),{depth:.0015,bevelEnabled:false});boltGeo.translate(0,0,-.00075)
        // printed like the other decals and laid over the red 1, as on the kit
        const boltInk=new T.MeshBasicMaterial({map:paint(c=>{c.fillStyle='#ffbe16';c.fillRect(0,0,8,8)},8,8),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-3})
        let bolt=mesh(fin,boltGeo,boltInk,0,0,0);bolt.renderOrder=1
        bolt.scale.set(.84,.84,1);bolt.position.set(.025,.088,.068*t);onto(bolt,[0,0,-t],'skin',-.0006,.08)
      }
      for(let j=0;j<5;j++){const x=-.838+j*.043,r=hullAt(nac,x).h+.005;path(g,seam,t=>[x,r*Math.cos(.12+.58*t),s*r*Math.sin(.12+.58*t)],10,.009)}  // ribs hug the nacelle
      let n=label(g,'967',-.335,.446,.211*s,.32,.188,'#fafafa');n.rotation.x=-pi/2+s*.411;if(s<0)n.rotateZ(pi)
      path(p,R,t=>fus(s*(1.409+.403*t),.498-.006*Math.sin(pi*t),.021),8,.01)
      path(g,R,t=>[-.552+.86*t,.102,-s*.515],8,.009)
      for(let t of [-1,1])rod(g,R,[-.522,.103,-s*.516],[-.562,.103,-s*(.512+.04*t)],.011)
      label(g,'USAF',.767,.028,.57*s,.347,.137,'#fffdfa').rotation.x=-pi/2
      for(let j=-1;j<=1;j++)tire(legs,.85,-1.128,1.3*s+j*.138,.232,.119,0x32343b)
      rod(legs,graphite,[.85,-.48,1.3*s],[.85,-1.134,1.3*s],.074)
      tire(legs,-1.011,-1.189,s*.093,.171,.126,0x34363b)
    }
    rod(legs,graphite,[-.934,-.507,0],[-1.011,-1.189,0],.05)
    ball(legs,ti,-1.059,-.94,0,.043,.069,.069)
    }
  }
  if(i===26){
    // gondola size and seat measured against the kit photo; it scales about its keel
    const gs=K('pod',1),gx=K('podX',0),gy=K('podY',0),nx=x=>-.225+gs*(x+.225)+gx
    let g=group(p,-.225+gx,-.817*(1-gs)+gy,0);g.scale.setScalar(gs)
    let center=pod(g,alu,[[-.817,-.14,-.137,.001],[-.745,-.61,.249,.427],[-.494,-.954,.654,.713],[-.214,-1.111,.887,.821],[.108,-1.117,.99,.867],[.39,-1.019,.971,.85],[.589,-.93,.852,.764],[.603,-.644,.538,.489],[.605,-.17,-.168,.001]])
    PART='canopy'
    let dome=pod(g,glazing,[[.565,-.946,.863,.773],[.746,-.854,.758,.696],[1.05,-.63,.606,.521],[1.197,-.497,.498,.403],[1.311,-.347,.363,.283],[1.376,-.146,.233,.159],[1.397,.027,.03,.002]])
    path(g,alu,t=>dome(2*pi*t,.041,.015),40,.033)
    PART=''
    ball(g,graphite,-.035,.625,0,.823,.086,.721)
    part(ball(g,alu,-.199,1.317,0,.159,.061,.136),'canopy')  // the roof fitting rides on the canopy
    for(let y of [.807,.931]){
      let display=box(g,0x262724,-.352,y,0,.043,.119,.482)
      display.rotation.z=-.29
      for(let j=0;j<5;j++)cyl(g,steel,-.326,y,(j-2)*.07,.024,.013,"x")
    }
    PART='canopy';patch(g,alu,(u,v)=>dome(mix(2.405,2*pi-2.405,u),v,.013));PART=''
    bucket(g,.171,.839,0,.991)
    ball(g,graphite,-.529,.75,0,.218,.277,.41)
    box(g,0x474834,.027,.678,0,.869,.112,.964)
    for(let s of sides){
      PART='canopy'
      for(let a of [.35,1.176,2.296])path(g,alu,v=>dome(s*a,.745*v,.013),18,.038)
      path(g,alu,u=>dome(s*(1.145+1.183*u),.369,.014),32,.04)
      PART=''
      // The kit prints NO STEP on the frame itself: one strip on the side rail, one on the sill ring.
      // Each strip wraps the outer face of its bar, so it reads as paint on the frame, not a sticker on the glass.
      const onBar=(vb,off,r,t0,t1)=>(u,v)=>{
        const a=s*(1.42+.66*(s>0?u:1-u)),c=new T.Vector3(...dome(a,vb,off)),at=(da,dv,dd)=>new T.Vector3(...dome(a+da,vb+dv,off+dd)).sub(c)
        const t=at(.01,0,0).sub(at(-.01,0,0)).normalize(),n=at(0,0,.01),up=at(0,.01,0)
        n.addScaledVector(t,-n.dot(t)).normalize();up.addScaledVector(t,-up.dot(t)).addScaledVector(n,-up.dot(n)).normalize()
        const th=t0+(t1-t0)*v;return c.addScaledVector(n,(r+.003)*Math.cos(th)).addScaledVector(up,(r+.003)*Math.sin(th)).toArray()
      }
      // The strips belong to the canopy frame: they take the canopy's part fit with it and are not re-draped onto the glass.
      PART='canopy'
      for(const [vb,off,r,t0,t1] of [[.369,.014,.04,-1.05,1.05],[.041,.015,.033,.15,1.6]])decal(g,onBar(vb,off,r,t0,t1),c=>{   // the sill ring is half sunk, so its strip rides the upper face
        c.fillStyle='#c10018';c.fillRect(0,0,1024,256);c.fillStyle='white';c.font='bold 196px Arial';c.fillText('NO STEP',58,198,908)
      },1024,256,null)
      PART=''
      decal(g,(u,v)=>center(s*(s===1?u:1-u)*2.411,.293+.454*v,.011),(c,w,h)=>{
        c.scale(w/900,h/540);if(s<0){c.translate(900,0);c.scale(-1,1)}c.beginPath();c.moveTo(-22,0);c.lineTo(766,0);c.bezierCurveTo(422,196,760,305,671,334);c.lineTo(280,393);c.quadraticCurveTo(249,394,243,329);c.lineTo(224,215);c.lineTo(-17,169);c.fillStyle='#171819';c.strokeStyle='#d8a520';c.lineWidth=4;c.stroke();c.fill()
        if(s<0)return; c.fillStyle='#c1c3b7';c.font='bold 16px Arial';c.fillText('PILOT-COL. C.H. MACDONALD',257,227,299)
        for(let row=0;row<4;row++)for(let j=0;j<(row===3?4:8);j++){
          let x=259+j*33,y=238+row*31;c.fillStyle='#e4313a';c.fillRect(x,y,26,22);c.strokeStyle='white';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+26,y+22);c.moveTo(x+26,y);c.lineTo(x,y+22);c.stroke()
        }
      },900,540)
      for(let k=0;k<2;k++){
        let [x,y,z]=center(s*(k?.348:.192),k?.527:.578)
        ball(g,ti,x,y,z,.048,.041,.048);cyl(g,ti,x-.04,y,z,.019,.051,'x')
      }
      decal(g,(u,v)=>center(s*(.043+.49*(s===1?u:1-u)),.257+.188*v,.015),c=>{
        c.font='bold 80px Georgia';c.lineWidth=10;c.strokeStyle='#234666';c.fillStyle='#dc2727'
        for(let k=0;k<3;k++){let t=['PUTT...','PUTT...','...MARU'][k];c.strokeText(t,67+k*24,71+k*81);c.fillText(t,67+k*24,71+k*81)}
      })
    }
    cyl(g,ti,-1.124,.061,0,.026,.144,'x')
    const blues=[0xdd2530,0xffc532,0x12396b]
    for(let s of sides){
      let z=s*1.429, wing=part(group(p,0,.096,0),'wing')
      wing.scale.z=s
      let outline=[[-.789,.577],[-.718,1.504],[-.541,2.855],[-.517,2.946],[-.481,3.013],[-.402,3.076],[-.334,3.103],[-.202,3.129],[-.077,3.135],[.031,3.122],[.096,3.091],[.146,3.036],[.184,2.981],[.206,2.837],[.33,.627]]
      poly(wing,alu,outline,.072)
      for(let v of [.063,.207])rod(wing,ti,[v,0.058,1.641],[v-.082,.058,3.03],.005)
      rod(wing,ti,[-.572,.055,2.951],[.157,.055,2.951],.005)
      if(s===1)decal(wing,(u,v)=>[-.007-.535*v,.1,1.923+1.09*u],c=>starAndBars(c,255,128,82,false),512,256,[0,-1,0])  // laid down onto the crowned wing top
      let boom=group(p,0,-.029,z)
      ball(boom,alu,-.35,.025,s*-.236,.521,.127,.162)
      const boomSkin=hull(boom,alu,[[-1.393,.169,.161],[-1.307,.261,.253],[-1.06,.349,.307],[-.771,.376,.318],[-.52,.366,.301],[-.282,.298,.264],[.208,.232,.223,.042],[.859,.191,.166,.082],[1.503,.153,.141,.103],[2.016,.114,.114,.139],[2.295,.047,.072,.144],[2.396,.002,.002,.155]])
      for(let t of sides){
        ball(boom,alu,.692,.067,t*.164,.361,.149,.076)
        ball(boom,ink,.429,.062,t*.188,.066,.123,.042)
      }
      rod(boom,seam,[-.808,.353,0],[-.397,.326,0],.052)
      for(let j=0;j<5;j++)cyl(boom,graphite,-.778+.063*j,.356-j*.006,0,.048,.013,'x')
      cyl(boom,graphite,-.342,.312,0,.098,.068)
      cyl(boom,ti,-.342,.35,0,.072,.022)
      for(let j=0;j<3;j++){
        let x=-1.396+.061*j
        cyl(boom,blues[j],x,0,0,.185+j*.045,.068,'x',.235+j*.045)
      }
      // The tail bands are painted round the boom on the kit, so they go into the boom skin (hull u runs nose to tail).
      paintOn(boomSkin,[0,0,1,1],(c,ink)=>{for(let j=0;j<3;j++){c.fillStyle=ink('#'+blues[j].toString(16).padStart(6,'0'));c.fillRect((1.038+.075*j-.039+1.393)/3.789,0,.078/3.789,1)}},[4096,8])
      cyl(boom,alu,-1.588,0,0,.016,.336,'x',.191)
      for(let j=0;j<3;j++){
        let blade=group(boom,-1.383,0,0);blade.rotation.x=2*pi*j/3+(s===1?1.331:.66)
        ball(blade,graphite,0,.387,0,.028,.394,.071).rotation.y=.54*s
        ball(blade,0xffad0e,0,.751,0,.021,.051,.049).rotation.y=.54*s
        ball(blade,R,-.027,.618,0,.009,.027,.026)
      }
      const fin=part(group(boom,1.946,.112,0),'fin')
      const finSkin=poly(fin,alu,[[-.297,.022],[-.212,.535],[-.143,.731],[-.074,.805],[.035,.838],[.115,.836],[.16,.806],[.197,.64],[.221,-.257],[.194,-.371],[.119,-.396],[.006,-.392],[-.148,-.312]],.047,true)
      // The kit paints the tip and root bands over the fin's rolled edge (blue caps, then yellow, then red),
      // so they go into the fin skin itself and wrap both faces like masked paint.
      paintOn(finSkin,[-.33,-.43,.26,.87],(c,ink)=>{
        const band=(col,x,y,a,h0,h1)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=ink(col);c.fillRect(-1,h0,2,h1-h0);c.restore()}
        const hex=v=>'#'+v.toString(16).padStart(6,'0')
        for(let j=0;j<3;j++)band(hex(blues[j]),-.009+.017*j,.625+.071*j,.242,-.0365,j===2?.5:.0365)
        for(let j=0;j<3;j++)band(hex(blues[2-j]),.054,-.329+.049*j,-.084,j===0?-.5:-.0255,.0255)
      })
      for(let t of sides)label(fin,'100',-.025,.311,t*.049,.321,.247,'#243f6f',t>0?0:pi)
      decal(boom,(u,v)=>{
        let t=(s>0?u:1-u),x=-.188+.582*t,angle=(v-.5)*1.198
        return [x,.033+.24*Math.sin(angle),s*(.264-.056*t)*Math.cos(angle)]
      },c=>starAndBars(c,256,127,95,false))
      label(boom,'100',-1.001,-.082,.321*s,.367,.208,'#1d3658',s>0?0:pi)
      rod(boom,ti,[-.224,-.131,0],[-.115,-1.12,0],.042)
      box(boom,alu,-.218,-.543,-s*.121,.392,.486,.037).rotation.z=.144
      tire(p,-.133,-1.119,z,.241,.146,0xc0c3cb)
    }
    part(box(p,alu,1.936,.097,0,.497,.072,2.937),'htail')
    rod(p,ti,[2.032,.134,-1.41],[2.032,.134,1.41],.004)
    for(let s of sides)ball(p,alu,1.944,.095,1.438*s,.235,.032,.42)
    rod(p,ti,[nx(-1.146),-.612,0],[nx(-1.151),-.944,0],.037)
    rod(p,ti,[nx(-1.151),-.944,-.113],[nx(-1.151),-.944,.113],.023)
    for(let s of sides)rod(p,ti,[nx(-1.151),-.944,.105*s],[nx(-1.22),-1.188,.106*s],.021)
    box(p,alu,nx(-1.123),-.883,-.183,.424,.313,.024)
    tire(p,nx(-1.22),-1.195,0,.165,.129,0xa4a9ae)
    rod(p,ti,[nx(-1.22),-1.195,-.112],[nx(-1.22),-1.195,.112],.014)  // axle through the hub into both fork arms
  }
  if(i===6){
    let orb=group(p,0,-.277,0)
    let whiteTile=mat(0xd2d0ce,.055,.47), blackTile=mat(0x131318,.05,.48)
    const fus=pod(orb,whiteTile,[[-1.083,-.42,-.408,.001],[-1.041,-.926,.322,.491],[-.916,-1.32,.95,.741],[-.651,-1.635,1.343,.928],[-.321,-1.788,1.481,1.057],[.012,-1.787,1.487,1.126],[.302,-1.696,1.405,1.063],[.543,-1.569,1.297,.91],[.695,-1.393,1.15,.801],[.754,-1.212,1.016,.694],[.762,-.95,.818,.597],[.769,-.618,.604,.41],[.773,-.31,-.304,.001]])
    // Cladding bands on each side of the orbiter and six window panels.
    patch(orb,blackTile,(u,v)=>fus(2*pi*u,v*.209,.008),64,8)
    for(let s of sides){
      for(let j=0;j<3;j++){
        let a=.108+.057*j
        ball(orb,ink,...fus(s*a,.429,.009),.014)
      }
      patch(orb,blackTile,(u,v)=>{
        let a=1.336*(s>0?u:1-u)
        return fus(s*a,mix(.017,.386+.095*Math.max(0,1-a*a*3.42),v),.008)
      },45,12)
      for(let j=0;j<3;j++){
        let lo=[.007,.239,.435][j],hi=[.245,.447,.543][j]
        const pane=(u,v)=>{
          let a=mix(lo,hi+(j===2?.142*(1-v):0),s>0?u:1-u)
          return fus(a*s,mix(.497+.019*(j===0?0:j===1?1:1.39),.622-.01*j,v),.012)
        }
        patch(orb,mat(0x141b26,.47,.21),pane)
        for(let a of [0,1]){
          path(orb,ink,t=>pane(a,t),8,.014)
          path(orb,ink,t=>pane(t,a),8,.015)
        }
      }
      path(orb,Y,t=>fus(s*.158,.681+.117*t,.016),12,.015)
      decal(orb,(u,v)=>fus(s*(.394+u*.157),.654+v*.078,.014),c=>{
        for(let j=0;j<3;j++){
          let f=1-.262*j;c.fillStyle=['#a40a11','#fef4c5','#bb1417'][j]
          c.beginPath()
          for(let k=0;k<3;k++)c.lineTo(256+f*262*Math.sin(2*pi*k/3),169-f*152*Math.cos(2*pi*k/3))
          c.fill()
        }
      })
      decal(orb,(u,v)=>fus(s*(1.127+.416*u),.319+.081*v,.015),c=>{
        c.fillStyle='#171517';c.fillRect(0,0,512,256);c.fillStyle='#e4ded2';c.beginPath();c.arc(230,125,112,0,2*pi);c.fill()
        c.fillStyle='#1a1a1b';c.beginPath();c.arc(230,125,46,0,2*pi);c.fill();c.fillRect(131,104,120,36)
      })
      decal(orb,(u,v)=>fus(s*(1.362+.169*u),.339+.047*v,.019),c=>{
        for(let j=0;j<13;j++){c.fillStyle=j%2?'#e9ddc6':'#cc2334';c.fillRect(0,j*19,512,20)}
        c.fillStyle='#29365d';c.fillRect(0,0,201,127)
      })
      // Delta planform, dark leading edge and wingtip.
      let wing=part(group(orb,0,-.548,0),'wing');wing.scale.z=s
      poly(wing,blackTile,[[-1,.462],[.339,1.617],[.691,1.945],[1.185,1.928],[1.379,.521]],.11)
      poly(wing,whiteTile,[[-.86,.451],[.697,1.854],[1.127,1.844],[1.291,.581]],.106).position.y=.03
      rod(wing,seam,[1.055,.107,1.867],[1.151,.107,.684],.006)
      // OMS pods and large bell nozzles.
      let oms=group(orb,1.26,.678,s*.49)
      box(oms,whiteTile,0,.016,0,.706,.255,.431)
      ball(oms,whiteTile,-.33,.016,0,.165,.133,.214)
      cyl(oms,graphite,.471,0,0,.111,.288,'x',.191)
      cyl(oms,ink,.617,0,0,.156,.008,'x')
      // Radiator is a curved sheet with rolled edges and embossed foil.
      let hinge=group(orb,.012,.757,.805*s)
      const door=(u,v,d=0)=>{
        let t=1.354*v
        return [1.669*(u-.5),-.054-(.786+d)*Math.sin(t)+.076*v,s*(1.049*v-.08*Math.sin(t)+d)]
      }
      let foil=mat(0xd7d8d7,.85,.303)
      foil.side=T.DoubleSide
      patch(hinge,foil,door,12,26)
      patch(hinge,whiteTile,(u,v)=>door(u,v,-.024))
      for(let x of [0,.215,.491,.788,1])path(hinge,steel,t=>door(x,t,.002),16,.009)
      for(let y of [0,.044,.972,1])path(hinge,ti,t=>door(t,y,.004),5,.008)
      for(let j=0;j<8;j++){
        let u=.125*j+.061
        path(hinge,steel,t=>door(u+.028*Math.cos(t*2*pi),.59+.124*Math.sin(t*2*pi),.004),24,.003)
      }
    }
    // Black underside and three SSME bells.
    for(let j=0;j<3;j++){
      let g=part(group(orb,1.36,-.143+.547*Math.cos(2*pi*j/3),.671*Math.sin(2*pi*j/3)),'nozzle')
      cyl(g,ink,.087,0,0,.157,.44,'x',.32)
      cyl(g,graphite,.423,0,0,.319,.256,'x',.356)
      cyl(g,0x070609,.556,0,0,.306,.019,'x')
      for(let k=0;k<6;k++)cyl(g,0x313035,.272+.048*k,0,0,.322+k*.008,.011,'x')
    }
    let tail=part(group(orb,1.073,.751,0),'fin')
    poly(tail,blackTile,[[-.386,-.051],[.163,1.327],[.614,1.419],[.293,-.117]],.065,true)
    for(let s of sides){
      poly(tail,0xe8e6db,[[-.311,.015],[.207,1.256],[.559,1.339],[.273,-.026]],.013,true).position.z=s*.055
      rod(tail,ink,[.492,1.315,s*.081],[.132,.416,s*.081],.012)
      rod(tail,ink,[.132,.416,s*.081],[.351,.461,s*.081],.012)
    }
    box(orb,ti,0,.719,0,1.63,.245,1.518)
    for(let s of sides){
      box(orb,whiteTile,.001,.676,.795*s,1.68,.236,.087)
      box(orb,whiteTile,.809*s,.761,0,.068,.324,1.437)
      if(s>0)ball(orb,whiteTile,.811,.881,0,.063,.18,.751)
    }
    cyl(orb,whiteTile,-.151,.635,0,.461,1.19,'x')
    for(let s of sides)rod(orb,ti,[-.66,.939,.334*s],[.38,.939,.334*s],.014)
    for(let x of [-.662,-.119,.378])cyl(orb,0xd7d6cf,x,.635,0,.474,.039,'x')
    for(let x of [-.64,.343])cyl(orb,W,x,.635,0,.489,.031,'x')
    const arm=[[-.689,.703,.813],[-.771,1.102,.589],[-.283,1.553,.538],[.422,1.531,.165]]
    for(let j=0;j<3;j++){rod(orb,whiteTile,arm[j],arm[j+1],.029);ball(orb,whiteTile,...arm[j],.063)}
    // Free-floating, prone EVA figure on a coiled safety line.
    let eva=group(orb,-.658,2.105,-.709)
    eva.rotation.set(.151,.218,-.285);eva.userData.rigid=true  // the figure keeps its shape when the airframe is fitted
    let gold=mat(0xc88931,.8,.216),soft=mat(0xdad4cc,.01,.57)
    box(eva,soft,.106,.229,0,.596,.164,.42)
    for(let x of [-.105,.243])box(eva,seam,x,.257,0,.017,.173,.405)
    ball(eva,soft,.102,0,0,.411,.231,.238)
    ball(eva,soft,-.349,-.019,0,.27,.26,.263)
    ball(eva,graphite,-.489,-.073,0,.157,.19,.228)
    ball(eva,gold,-.505,-.072,0,.151,.174,.22)
    ball(eva,soft,-.302,.18,0,.245,.114,.241)
    path(eva,seam,t=>[-.587,.013+.122*Math.sin(pi*t),-.17+.34*t],12,.01)
    for(let k=0;k<4;k++){
      let x=-.022+.071*k
      box(eva,graphite,x,.316,0,.017,.011,.256)
      box(eva,graphite,x,.255,.204,.013,.107,.01)
    }
    for(let s of sides){
      cyl(eva,seam,-.289,.013,s*.243,.096,.031,'z')
      cyl(eva,soft,-.289,.013,s*.259,.071,.021,'z')
      box(eva,seam,-.367,.243,.192*s,.136,.012,.017)
      box(eva,0x313437,.082,.031,s*.227,.162,.074,.023)
    }
    box(eva,soft,-.081,-.203,0,.194,.109,.266)
    for(let s of sides){
      let a=[-.102,.023,.205*s],b=[-.221,-.099,.392*s],c=[-.327,-.184,.537*s]
      rod(eva,soft,a,b,.102);ball(eva,soft,...a,.125);ball(eva,soft,...b,.105)
      rod(eva,soft,b,c,.093)
      for(let k=1;k<4;k++){
        let m=group(eva,...b.map((x,l)=>mix(x,c[l],.21*k)))
        m.rotation.x=-.605*s;cyl(m,k===3?seam:0xe1dbd0,0,0,0,.095,.018,'z')
      }
      ball(eva,soft,...c,.078,.089,.101)
      for(let k=0;k<4;k++)ball(eva,soft,c[0]+.04*(k-1.5),c[1]-.059,c[2]+.069*s,.017,.026,.057)
      rod(eva,soft,[.269,-.02,s*.102],[.622,.025,.118*s],.127)
      for(let k=0;k<3;k++)cyl(eva,k===2?0x9e8d87:0xc9c2b8,.441+.042*k,.005,s*.118,.13,.017,'x')
      ball(eva,soft,.653,.013,s*.133,.155,.11,.119)
      ball(eva,soft,.712,-.052,s*.133,.112,.137,.103)
      box(eva,seam,.799,-.047,s*.133,.024,.159,.139)
      box(eva,0xaf342b,.092,.192,s*.215,.102,.042,.008)
      for(let k=0;k<3;k++)box(eva,seam,.064+k*.028,.204,s*.219,.008,.025,.01)
      rod(eva,seam,[-.089,.019,s*.224],[.185,.025,s*.228],.011)
    }
    // The coiled safety line is clipped to the payload bay sill and to the figure's waist, so the EVA figure is held by it.
    eva.updateMatrix()
    const clip=new T.Vector3(-.081,-.203,0).applyMatrix4(eva.matrix),sill=new T.Vector3(-.62,.78,-.795)
    path(orb,whiteTile,t=>{const r=.3*Math.pow(Math.sin(pi*t),.6),a=5*pi*t,c=sill.clone().lerp(clip,t);return [c.x+r*Math.sin(a),c.y,c.z+r*Math.cos(a)]},96,.014)
  }
  return p
}
