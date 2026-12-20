if(is(60503,60504,60507)){
  // Profiles are horizontal sections through the nose, tail and upper deck.
  const presidential=i===60504, carrier=i===60507, sara=edition==='SP465', ana=edition==='60505',jal=edition==='NE12',original=edition==='legacy'||jal, jp=!presidential&&!carrier&&!sara&&!original&&!ana
  const light=mat(0xf3f5f8,.11,.32), gray=mat(0xabb7c2,.27,.38), black=mat(0x101417,.23,.39), ti=mat(0x777a81,.66,.39)
  const navy='#123c78', red='#d71924', blue='#217bb5', gold='#c8954f',white='#f6f8fb'
  function surface(parent,c,fn,n=64,m=24){
    let geom=new T.BufferGeometry(),vtx=[],uv=[],idx=[]
    for(let j=0;j<=m;j++)for(let k=0;k<=n;k++){
      let u=k/n,v=j/m,a=j*(n+1)+k,b=a+n+1
      vtx.push(...fn(u,v));uv.push(u,v)
      if(j<m&&k<n)idx.push(a,a+1,b,b,a+1,b+1)
    }
    geom.setAttribute('position',new T.Float32BufferAttribute(vtx,3))
    geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geom.setIndex(idx);geom.computeVertexNormals()
    return mesh(parent,geom,c,0,0,0)
  }
  // A raised pane: the patch at radius r1 with a skirt down to r0 under it, so stacked frames and glazing
  // sit on the skin (or on the layer below) as solid plates instead of hovering sheets.
  function raised(parent,c,f,r0,r1,n=16,m=8){
    const top=surface(parent,c,(u,v)=>f(u,v,r1),n,m),ring=[],vtx=[],idx=[]
    for(let k=0;k<n;k++)ring.push([k/n,0]);for(let j=0;j<m;j++)ring.push([1,j/m]);for(let k=n;k>0;k--)ring.push([k/n,1]);for(let j=m;j>0;j--)ring.push([0,j/m])
    for(const [u,v] of ring)vtx.push(...f(u,v,r1),...f(u,v,r0))
    for(let q=0;q<ring.length;q++){const a=2*q,b=2*((q+1)%ring.length);idx.push(a,a+1,b,b,a+1,b+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vtx,3));g.setIndex(idx);g.computeVertexNormals()
    const side=(c.isMaterial?c:mat(c)).clone();side.side=T.DoubleSide
    mesh(parent,g,side,0,0,0)
    return top
  }
  function fuselage(o,rows,art){
    const spline=new T.CatmullRomCurve3(rows.map(([y,x0,x1,z])=>new T.Vector3(x0,x1,z)),false,'catmullrom')
    function point(a,h,r=0){
      const j=rows.findIndex(([y])=>y>=h)
      const t=j<1?j===0?0:1:((j-1)+(h-rows[j-1][0])/(rows[j][0]-rows[j-1][0]))/(rows.length-1)
      let f=spline.getPoint(t)
      return [(f.x+f.y)/2-((f.y-f.x)/2+r)*Math.cos(a),h,(f.z+r)*Math.sin(a)]
    }
    for(let s of sides){
      let map=paint((c,w,h)=>{
        // Elevation drawing coordinates are in model units, with y pointing up.
        c.translate(w/2,h/2);c.scale(w/4.4,-h/3.4)
        c.fillStyle=white;c.fillRect(-2.21,-1.71,4.42,3.42)
        art(c,s)
      },2048,1536)
      let m=mat(W,.042,.476);m.map=map
      let geo=surface(o,m,(u,v)=>point((u+(s>0?0:1))*pi,rows[0][0]+(rows.at(-1)[0]-rows[0][0])*v),96,96).geometry
      let pos=geo.attributes.position,uv=geo.attributes.uv
      for(let k=0;k<pos.count;k++)uv.setXY(k,.5+pos.getX(k)/4.4,.5+pos.getY(k)/3.4)
    }
    return point
  }
  function poly2(c,color,pts){
    c.beginPath();for(let q of pts)c.lineTo(...q);c.closePath();c.fillStyle=color;c.fill()
  }
  function disk(c,x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()
  }
  function stroke(c,pts,w,col){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let q of pts)c.lineTo(...q);c.stroke()
  }
  function script(c,s,x,y,w,h,t,color,font='Arial',bold=true){
    c.save();c.translate(x,y);c.fillStyle=color;c.font=(bold?'bold ':'')+'128px '+font;c.textAlign='center'
    c.scale(s*w/c.measureText(t).width,-h/96);if(t==='UNITED STATES OF AMERICA'){c.strokeStyle=color;c.lineWidth=3;c.strokeText(t,0,44)}c.fillText(t,0,44);c.restore()
  }
  function flag(c,s,x,y,w){
    let h=w*.545
    for(let j=0;j<13;j++){c.fillStyle=j%2?white:'#cf172c';c.fillRect(x-w/2,y-h/2+j*h/13,w,h/13)}
    c.fillStyle='#213962';c.fillRect(x-w*s/2,y-h/26,w*.41*s,h*7/13)
    for(let j=0;j<5;j++)for(let k=0;k<6;k++)disk(c,x+s*w*(-.464+.065*k),y+h*j*.104,w*.011,white)
  }
  function japanFlag(c,x,y,w){
    c.fillStyle='#22252b';c.fillRect(x-w/2,y-.337*w,w,w*.674)
    c.fillStyle=white;c.fillRect(x-.458*w,y-.297*w,w*.916,w*.594);disk(c,x,y,.192*w,red)
  }
  function nasa(c,s,x,y,w){
    c.save();c.translate(x,y);c.scale(w*s,w)
    disk(c,0,0,.494,navy)
    c.lineWidth=.018;c.strokeStyle=white;c.beginPath();c.ellipse(.025,-.018,.624,.157,-.824,0,2*pi);c.stroke()
    poly2(c,red,[[-.61,-.38],[.68,.409],[-.023,-.127],[-.23,-.365],[-.15,-.179]])
    script(c,1,0,0,.859,.232,'NASA',white,'Georgia')
    c.restore()
  }
  function tAir(c,s,x,y,w){
    c.save();c.translate(x,y);c.scale(w*s,w);c.strokeStyle='#4dacd3';c.lineWidth=.065
    for(let [r1,r2,a] of [[.325,.477,-.24],[.53,.14,.214]]){c.beginPath();c.ellipse(0,0,r1,r2,a,0,pi*2);c.stroke()}
    poly2(c,'#4dacd3',[[-.22,.115],[-.035,.14],[.012,.34],[.042,.134],[.228,.11],[.037,.084],[-.004,-.136],[-.04,.077]])
    c.restore()
  }
  function star(c,x,y,r){
    c.save();c.translate(x,y);c.scale(r,r)
    c.fillStyle=navy;c.fillRect(-1.963,-.417,3.926,.834)
    c.fillStyle=white;c.fillRect(-1.873,-.315,3.746,.63)
    c.fillStyle=red;c.fillRect(-1.873,-.086,3.746,.172)
    disk(c,0,0,1,navy)
    poly2(c,white,Array.from({length:10},(_,j)=>[(j%2?.36:.916)*Math.sin(pi*j/5),(j%2?.36:.916)*Math.cos(pi*j/5)]))
    c.restore()
  }
  function seal(c,x,y,r){
    c.save();c.translate(x,y);c.scale(r,r)
    disk(c,0,0,1,'#c29d58');disk(c,0,0,.936,'#192d58')
    for(let j=0;j<30;j++)disk(c,.834*Math.cos(j*pi/15),.834*Math.sin(j*pi/15),.044,'#e6c972')
    disk(c,0,0,.732,'#cfa75d');disk(c,0,0,.69,'#255285')
    for(let s of sides)poly2(c,'#ddb153',[[0,.056],[s*.56,.313],[s*.434,-.027],[s*.105,-.198],[s*.274,-.412],[0,-.284]])
    disk(c,-.047,.156,.113,white)
    poly2(c,red,[[-.195,.054],[.186,.054],[0,-.326]])
    c.restore()
  }
  function windowPane(c,x,y,w=.154,h=.222){
    c.fillStyle='#10151b';c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,.042);c.fill()
    c.fillStyle='#404954';c.beginPath();c.roundRect(x-w/2+.012,y-h/2+.012,w-.024,h-.024,.031);c.fill()
  }
  const shell=fuselage(p,[[-.968,-.297,-.286,.001],[-.925,-.686,.38,.422],[-.803,-1.131,.801,.767],[-.572,-1.508,1.224,1.039],[-.284,-1.808,1.559,1.172],[.043,-1.988,1.879,1.222],[.206,-2.019,1.991,1.235],[.413,-1.982,2.033,1.206],[.591,-1.906,1.982,1.158],[.743,-1.821,1.764,1.114],[.947,-1.692,1.064,1.022],[1.18,-1.528,.282,.855],[1.377,-1.424,-.147,.701],[1.527,-1.292,-.585,.483],[1.579,-1.126,-.849,.27],[1.593,-1.043,-1.04,.003]],(c,s)=>{
    c.fillStyle=presidential?'#a9b7c3':sara?'#bfc1bf':'#9ba6af';c.fillRect(-2.2,-1.71,4.4,1.323)
    let baseY=.19
    if(presidential){
      c.fillStyle='#a6cedc';c.beginPath();c.moveTo(-2.2,-1.12);c.lineTo(-.722,-1.12);c.quadraticCurveTo(-.751,-.198,-.486,.063);c.lineTo(-2.2,.063);c.fill()
      c.fillStyle=blue;c.fillRect(-2.2,.047,4.4,.335)
      c.beginPath();c.moveTo(-2.2,.346);c.lineTo(-.418,.346);c.bezierCurveTo(-1.045,.48,-.945,1.081,-.954,1.664);c.lineTo(-2.2,1.664);c.fill()
      c.fillStyle=gold;c.fillRect(-2.2,-.009,4.4,.061)
      c.fillStyle=white;c.fillRect(-2.2,-.053,4.4,.043)
      script(c,s,.215,.535,1.696,.203,'UNITED STATES OF AMERICA','#13141d','Times New Roman')
      star(c,1.202,.515,.082)
      c.save();c.translate(-1.352,-.269);c.scale(.706,1.069);seal(c,0,0,.183);c.restore()
      for(let x of [-1.66,-1.427])windowPane(c,x,baseY)
      for(let j=0;j<8;j++)windowPane(c,-.606+j*.244,baseY)
    }else if(ana){
      c.fillStyle='#aeb6c2';c.fillRect(-2.21,-1.7,4.42,1.741)
      c.fillStyle='#1598ce';c.beginPath();c.moveTo(-1.421,.049);c.lineTo(.688,.235);c.lineTo(1.549,.942);c.lineTo(1.914,.992);c.lineTo(1.914,.49);c.quadraticCurveTo(1.437,.071,.532,.048);c.fill()
      c.fillStyle='#0a3193';c.beginPath();c.moveTo(-1.508,.043);c.bezierCurveTo(-.28,.196,.833,.58,1.442,1.049);c.lineTo(1.682,.927);c.bezierCurveTo(1.286,.233,.768,.018,-.055,.041);c.fill()
      for(let j=0;j<11;j++){
        const x=-1.527+.237*j
        c.fillStyle='#e1e2ef';c.beginPath();c.roundRect(x-.083,.077,.166,.228,.044);c.fill()
        windowPane(c,x,.191,.153,.214)
      }
      script(c,s,-.634,.993,.51,.18,'ANA','#0f2d76')
      poly2(c,'#1694ca',[[-.314,.898],[-.193,1.092],[-.034,1.092],[-.152,.898]])
      poly2(c,'#103597',[[-.332,.898],[-.215,1.092],[-.09,1.092],[-.202,.898]])
      japanFlag(c,1.069,.142,.167)
    }else{
      c.fillStyle=jp||original?red:carrier?'#23618b':'#10a9cb';c.fillRect(-2.21,.039,4.42,.317)
      if(!carrier){c.fillStyle=jp?'#b19851':sara?'#ffcd22':ana?'#36a7d3':red;c.fillRect(-2.21,sara?-.064:-.004,4.42,sara?.135:.047)}
      for(let j=0;j<11+(carrier?1:0);j++)windowPane(c,-1.527+j*.237,baseY,.151,.216)
      if(jal)script(c,s,-.673,.643,1.486,.152,'JAPAN AIRLINES','#161a27')
      if(jp){
        script(c,s,-1.104,.618,.508,.17,'日本国','#10131a','sans-serif',true)
        japanFlag(c,-.683,.615,.206);script(c,s,-.182,.62,.763,.174,'JAPAN','#11151a','Arial',true)
        script(c,s,.837,.478,.424,.083,'航空自衛隊','#1d1d1d','sans-serif')
      }
      if(carrier)script(c,s,1.325,.187,.287,.091,'N905NA',white,'Arial',false)
      if(sara){
        script(c,s,-.929,1.016,.723,.147,'T-AIR','#55a9cd')
        tAir(c,s,-.387,1.016,.187);japanFlag(c,.731,.505,.153)
        // Stylized cabin attendant on the port-side decal.
        c.save();c.translate(.167,.701);c.scale(.451*s,.451)
        const suit='#162e43',blueTrim='#4394b1',peach='#ffe0c4'
        stroke(c,[[.029,-.235],[-.039,-.709]],.109,suit)
        stroke(c,[[.17,-.242],[.233,-.696]],.107,suit)
        stroke(c,[[.079,-.275],[-.019,-.595]],.082,peach)
        stroke(c,[[.129,-.281],[.201,-.576]],.082,peach)
        poly2(c,suit,[[-.119,.139],[.176,.082],[.224,-.213],[.339,-.408],[-.099,-.41],[-.093,-.219]])
        stroke(c,[[.069,-.107],[-.409,-.017]],.144,suit)
        stroke(c,[[-.321,-.036],[-.549,.013]],.078,peach)
        disk(c,-.565,.014,.079,suit);disk(c,-.565,.014,.057,white)
        disk(c,.09,.451,.506,suit)
        disk(c,-.074,.398,.436,suit)
        disk(c,-.093,.356,.373,peach)
        poly2(c,suit,[[-.48,.572],[-.431,.399],[-.328,.554],[-.219,.465],[-.131,.533],[.216,.353],[.39,.008],[.435,.64],[-.4,.637]])
        for(let x of [-.305,-.008]){disk(c,x,.314,.064,suit);disk(c,x-.011,.332,.022,white)}
        disk(c,-.166,.168,.029,'#b43b35')
        poly2(c,'#efb834',[[-.196,-.003],[-.029,-.149],[.018,-.034],[.179,-.144],[.143,.024]])
        poly2(c,'#0f1e35',[[-.469,.807],[-.278,1.091],[.234,1.071],[.346,.87],[.124,.628],[-.29,.61]])
        stroke(c,[[-.391,.71],[-.125,.637],[.146,.708]],.029,blueTrim)
        tAir(c,1,-.14,.794,.134)
        c.restore()
        script(c,s,1.041,.507,.392,.127,'JA413T','#131416')
      }
    }
    for(let x of [-.757,-.505])windowPane(c,x,1.269,.153,.166)
  })
  // Four framed windscreen panes curve around the upper deck.
  const windshield=mat(0x171c22,.42,.182)
  for(let s of sides){
    for(let j of [0,1]){
      for(let k of [0,1,2]){
        let d=[.034,.027,-.001][k]
        raised(p,[black,light,windshield][k],(u,v,r)=>{
          let a=(s>0?u:1-u)
          let ang=s*((j?.521:.026)-d+a*((j?.338:.462)+2*d))
          let y=1.246+.031*j+.009*v-d*.62+v*((j?.096:.126)+d*1.24)
          return shell(ang,y,r)
        },k?.012+(k-1)*.009:-.012,.016+k*.009,16,8)
      }
    }
  }
  function flatSticker(o,draw,x,y,z,w,h,top=false,s=1){
    let m=mesh(o,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:paint((c,a,b)=>{
      c.translate(a/2,b/2);c.scale(a/w,-b/h);draw(c)
    }),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-3}),x,y,z)
    if(top)m.rotation.x=-pi/2
    else if(s<0)m.rotation.y=pi
    m.userData.label=1;return onto(m,'back','skin',-.0006,.15)   // lies on the skin like a kit decal
  }
  const fin=part(group(p,.799,.839,0),'fin')
  poly(fin,presidential?0x267bb9:ana?0x163b84:original?R:light,[[-.183,.033],[.764,.776],[.839,.809],[1.235,.809],[.948,-.139],[.472,-.056]],.062,true)
  for(let s of sides){
    flatSticker(fin,c=>{
      c.scale(s,1)
      if(presidential){
        poly2(c,white,[[.021,.398],[.595,.398],[.328,-.461],[-.397,-.304],[.149,-.028],[.18,.033]])
        flag(c,s,.243,.181,.324);script(c,s,.131,.018,.27,.057,'28000','#101218')
      }
      if(jp){
        disk(c,.147,.036,.257,red)
        script(c,s,-.266,-.169,.296,.064,'20-1101','#141418')
      }
      if(ana){
        poly2(c,'#239ecd',[[-.177,-.322],[.528,.28],[.398,-.124],[.109,-.357]])
        poly2(c,'#144298',[[-.174,-.269],[.531,.302],[.477,.138],[.021,-.316]])
        script(c,s,.183,.191,.488,.167,'ANA',white)
      }
      if(jal)script(c,s,.171,.114,.483,.157,'JAL',white)
      if(sara)tAir(c,s,.123,.013,.478)
      if(carrier){nasa(c,s,.135,.043,.484);flag(c,s,.227,.287,.198)}
      if(!presidential&&!ana)stroke(c,[[.581,.317],[.373,.317],[.074,-.307],[.279,-.498]],.005,'#55575b')
    },.653,.401,.055*s,1.35,1.08,false,s)
    let groupWing=group(p,0,0,0);groupWing.scale.z=s
    part(poly(groupWing,gray,[[.976,.654],[1.289,1.528],[1.368,1.614],[1.567,1.625],[1.489,.564]],.025),'htail').position.y=.403
    if(carrier){
      box(groupWing,light,1.483,.401,1.533,.327,.854,.041)
      for(let y of [.123,.431])box(groupWing,black,1.483,y,1.533,.333,.044,.046)
    }
    let wing=part(group(groupWing,.103,-.435,0),'wing');wing.rotation.x=-.043
    poly(wing,gray,[[-.945,.789],[-.892,1.311],[-.056,2.676],[.017,2.777],[.407,2.777],[.32,1.957],[.262,1.062],[.349,.831]],.067)
    for(let j=0;j<4;j++)ball(wing,gray,.282,-.024,1.267+.308*j,.169,.037,.036)
    let tip=group(wing,.171,0,2.748)
    if(!carrier&&!ana){
      tip.rotation.x=-.509
      poly(tip,gray,[[-.175,0],[.097,.33],[.372,.33],[.249,0]],.02)
    }
    if(jp||sara||ana){
      flatSticker(wing,c=>{
        disk(c,.501,0,.15,red)
        if(jp)script(c,1,-.261,0,.823,.121,'JAPAN','#25282e','Arial',false)
      },-.152,.058,1.964,1.574,.343,true).rotation.z=-1.162
    }
    if(presidential)flatSticker(wing,c=>star(c,0,0,.104),-.019,.061,2.413,.472,.222,true).rotation.z=-1.189
    // Two turbofans with recessed blades in each wing.
    for(let j=0;j<2;j++){
      let z=1.479+j*.671,x=-.741+.349*j
      let engine=part(group(groupWing,x,-.88+j*.038,z),'engine')
      poly(engine,gray,[[-.184,.171],[.036,.32],[.053,.519],[.431,.514],[.362,.149],[.174,.167]],.076,true)
      let casing=presidential?mat(0xb8d5df):sara||carrier?mat(0xc6c7cb):light
      hull(engine,casing,[[-.356,.203,.203],[-.331,.223,.223],[-.132,.23,.23],[.089,.228,.228],[.137,.219,.219]],72,26,'aft')
      cyl(engine,ti,.299,0,0,.174,.412,'x',.116)
      cyl(engine,black,.51,0,0,.079,.012,'x')
      cyl(engine,ti,.543,0,0,.036,.086,'x',.003)
      let inner=mesh(engine,new T.CylinderGeometry(.202,.166,.188,56,1,true),mat(0x52575f,.42,.412),-.262,0,0)
      inner.material.side=T.DoubleSide;inner.rotation.z=pi/2
      cyl(engine,black,-.167,0,0,.177,.022,'x')
      for(let k=0;k<16;k++){
        let vane=group(engine,-.185,0,0);vane.rotation.x=k*pi/8
        box(vane,ti,0,.098,0,.009,.152,.032).rotation.y=.57
      }
      ball(engine,ti,-.199,0,0,.042,.046,.046)
    }
    // Paired wheels at the nose and four undercarriage groups.
    tire(p,-1.285,-1.222,.079*s,.138,.104,0x70747a)
    for(let j=0;j<2;j++){
      let x=.346+.45*j,z=s*(.606-.321*j)
      rod(p,ti,[x,-.671,z],[x,-1.221,z],.048)
      box(p,gray,x+.116,-1.001,z,.142,.132,.103)
      for(let t of sides)tire(p,x,-1.221,z+.068*t,.139,.093,0x747a82)
    }
    box(p,gray,-1.291,-.763,.116*s,.195,.263,.034)
  }
  rod(p,ti,[-1.285,-.486,0],[-1.285,-1.233,0],.048)
  rod(p,gray,[-1.283,-.912,0],[-1.149,-1.079,0],.02)
  rod(p,gray,[-1.145,-1.079,0],[-1.287,-1.141,0],.02)
  cyl(p,ti,-1.287,-1.084,0,.093,.021)

  if(carrier){
    // Shuttle Carrier Aircraft ferry installation, closed doors and faired engines.
    const orb=group(p,.04,3.067,0)
    orb.rotation.z=-.082
    orb.scale.setScalar(1.155)
    const thermal=mat(0x161823,.07,.452)
    const skin=fuselage(orb,[[-1.115,-.348,-.327,.012],[-1.051,-.964,.549,.503],[-.89,-1.402,1.041,.829],[-.633,-1.691,1.358,1.039],[-.247,-1.843,1.457,1.143],[.146,-1.845,1.481,1.161],[.559,-1.702,1.453,1.097],[.807,-1.492,1.371,1.012],[1.043,-1.158,1.176,.834],[1.195,-.753,.832,.623],[1.258,-.377,.481,.356],[1.271,-.127,-.116,.003]],(c,s)=>{
      c.fillStyle='#141419';c.fillRect(-2.2,-1.71,4.4,.927)
      c.beginPath();c.moveTo(-2.2,-1.1);c.lineTo(-1.497,-1.1);c.quadraticCurveTo(-1.075,-.611,-1.063,.342);c.lineTo(-2.2,.39);c.fill()
      script(c,s,-1.168,.577,.376,.056,'Discovery','#111218','Arial',true)
      poly2(c,'#131517',[[-1.996,.391],[-1.822,.391],[-1.791,.519],[-1.716,.389],[-1.062,.351],[-1.067,.03],[-1.158,-.021],[-1.257,-.125],[-1.366,-.305],[-1.953,-.311]])
      disk(c,-.838,.175,.152,'#80361b');disk(c,-.838,.175,.134,'#343e4b');disk(c,-.838,.175,.104,white);disk(c,-.838,.175,.067,'#20252c');disk(c,-.838,.175,.039,'#52565c')
      flag(c,s,-.551,.152,.267)
      script(c,s,.115,.142,.937,.143,'United States','#121317')
      nasa(c,s,.751,.12,.232)
      stroke(c,[[-.936,.565],[.708,.565],[.789,1.188]],.006,'#a9b1b8')
      stroke(c,[[.759,.785],[.82,-.844]],.006,'#acb1bb')
    })
    ball(orb,0x373a41,-1.839,.065,0,.064,.206,.226)
    for(let s of sides){
      for(let j=0;j<2;j++)ball(orb,0x070810,...skin(s*(.088+j*.046),.391,.018),.022,.016,.025)
      for(let j=0;j<2;j++){
        let height=-.541+j*.14
        raised(orb,ti,(u,v,r)=>skin(.1*(u-.5)+s*.067,height+v*.095,r),-.012,.011,5,5)
        raised(orb,black,(u,v,r)=>skin(.078*(u-.5)+s*.067,height+v*.071+.01,r),.007,.015,5,5)
      }
    }
    const pane=mat(0x376981,.339,.218)
    for(let s of sides){
      for(let j=0;j<3;j++)for(let k=0;k<2;k++){
        let t=[.011,.264,.459][j],d=[.24,.187,.211][j]
        raised(orb,k?pane:thermal,(u,v,r)=>{
          let a=(s>0?u:1-u)
          let q=k?.016:0
          return skin(s*(t+q+a*(d-2*q)+(j==2?.154*(1-v)*a:0)),.673+j*.01+q+v*(.262-.037*j-q*2),r)
        },k?.015:-.012,.019+k*.012,12,9)
      }
      let wing=group(orb,0,-.782,0);wing.scale.z=s
      poly(wing,thermal,[[-1,.62],[.836,1.954],[1.379,1.927],[1.483,.467]],.064)
      poly(wing,light,[[-.963,.615],[.853,1.858],[1.312,1.842],[1.424,.482]],.048).position.y=.028
      flatSticker(wing,c=>nasa(c,1,0,0,.311),.849,.078,1.453,.521,.512,true)
      rod(wing,black,[1.157,.08,1.814],[1.157,.08,1.013],.025)
      let pod=group(orb,1.196,.667,s*.636)
      box(pod,light,0,0,0,.746,.512,.471)
      ball(pod,light,-.364,0,0,.209,.252,.231)
      for(let j=0;j<4;j++)cyl(pod,black,-.191+.096*j,.053,.24*s,.039,.023,'z')
    }
    // Aft fairing narrows to the single centerline point.
    box(orb,light,1.22,.014,0,.22,1.702,1.663)
    const rim=[[.663,.916],[.846,.871],[.886,.726],[.833,-.843],[0,-.987],[-.833,-.843],[-.886,.726],[-.846,.871],[-.663,.916],[0,.794]]
    for(let j=0;j<rim.length;j++){
      let [a,b]=rim[j],[c,d]=rim[(j+1)%rim.length]
      let m=mat(j%2?0xe9edf1:0xf2f4f7,.16,.362);m.side=T.DoubleSide
      surface(orb,m,(u,v)=>[1.323+.704*v,((1-u)*b+u*d)*(1-v)-.314*v,((1-u)*a+u*c)*(1-v)],1,1)
    }
    let fin=group(orb,.469,1.076,0)
    poly(fin,thermal,[[-.173,0],[.414,1.002],[.811,.965],[.445,-.107]],.062,true)
    for(let s of sides){
      poly(fin,light,[[-.096,.016],[.46,.946],[.754,.912],[.421,.012]],.009,true).position.z=.044*s
      rod(fin,thermal,[.637,.924,.072*s],[.259,.121,.072*s],.02)
      rod(fin,thermal,[.258,.121,.072*s],[.419,.12,.072*s],.02)
    }
    for(let s of sides){
      let v=[.524,2.209,.711*s]
      rod(p,light,[.528,.502,.646*s],v,.078)
      rod(p,light,[-.236,.624,.471*s],v,.035)
      rod(p,light,[-.787,1.291,.549*s],[-1.082,2.128,.262*s],.044)
      rod(p,light,[-1.441,1.268,.129*s],[-1.082,2.128,.262*s],.038)
      cyl(p,gray,.498,1.976,.707*s,.095,.103,'z')
      box(p,light,.506,1.945,.709*s,.263,.233,.11)
      box(p,gray,.513,2.182,.706*s,.161,.092,.169)
    }
  }
  return p
}
