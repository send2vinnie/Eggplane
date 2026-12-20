if(is(7,8,9,10,11,12,28)){
 const Mustang=i===7,Zero=i===8,Hawk=i===9,Jug=i===10,Focke=i===11,Corsair=i===12,Avenger=i===28
 const black='#131620',blue='#11286b',red='#bc1925',gold='#ffb811',white='#faf8f3',alum='#bec4cf'
 const legend=edition==='60517',wolf=edition==='60517b',fantasy=legend||wolf
 const amy=edition==='SP382',mikumo=edition==='SP383',rei=edition==='SP397',festival=amy||mikumo||rei
 const paintBase=legend?'#11241e':wolf?'#178653':amy?'#3153b6':mikumo?'#15584c':rei?'#121317':{7:alum,8:'#192920',9:'#493e34',10:'#b7bfcb',11:'#8596a5',12:'#142948',28:'#a5b1b8'}[i]
 const under=legend?'#95c9b1':wolf?'#5cd2ca':festival?(mikumo?'#bbc5ca':white):Zero?'#ccc6b9':Hawk?'#5c626e':Avenger?'#e8e8e8':paintBase
 const noseColor=wolf?'#118754':rei?'#d20d26':amy?paintBase:Mustang?blue:Zero?'#15171d':Hawk?red:Jug||Corsair?gold:Focke?'#647484':'#a5b1b8'
 const frameColor=festival||fantasy?paintBase:Mustang?alum:Avenger?'#35536e':Hawk?'#242626':Focke?'#363a44':paintBase
 const shell=mat(paintBase,silver?.59:.24,.38),iron=mat(0x4f4c51,.74,.4)
 const ns={7:-1.42,8:-1.43,9:-1.45,10:-1.41,11:-1.49,12:-1.4,28:-1.48}[i]
 const nr={7:.457,8:.468,9:.4,10:.586,11:.428,12:.566,28:.512}[i]
 // Cross sections [x, center height, vertical radius, half breadth] measured against the visible front and side outlines.
 const sections={
 7:[[ns,.057,nr,.456],[-1.19,.022,.632,.553],[-.71,-.012,.847,.728],[-.24,-.011,.953,.849],[.19,-.025,.929,.862],[.67,-.04,.778,.731],[1.03,-.042,.613,.536],[1.36,-.046,.51,.303],[1.64,-.04,.42,.1],[1.75,-.005,.328,.042],[1.78,0,.024,.008]],
 8:[[ns,.03,nr,nr],[-1.22,.021,.62,.591],[-.85,.004,.787,.737],[-.33,-.04,.944,.903],[.16,-.04,.939,.91],[.6,-.025,.801,.769],[.94,-.013,.578,.518],[1.24,.003,.387,.284],[1.49,.051,.242,.126],[1.72,.06,.093,.036],[1.75,.06,.01,.01]],
 9:[[ns,.154,nr,.39],[-1.29,.016,.685,.515],[-1.01,.001,.808,.672],[-.6,-.004,.933,.842],[-.09,-.021,.989,.927],[.32,-.026,.94,.86],[.71,-.034,.749,.693],[1.02,-.006,.55,.498],[1.35,.031,.373,.247],[1.65,.089,.198,.102],[1.74,.09,.013,.018]],
 10:[[ns,.016,nr,.563],[-1.27,.015,.714,.664],[-.98,0,.823,.759],[-.48,-.043,.977,.903],[-.02,-.057,1,.945],[.43,-.058,.89,.842],[.83,-.045,.683,.612],[1.2,-.005,.46,.35],[1.62,.056,.224,.101],[1.75,.077,.03,.012]],
 11:[[ns,0,nr,.427],[-1.32,.006,.578,.583],[-1.01,.003,.768,.724],[-.66,0,.888,.848],[-.12,-.05,.981,.924],[.33,-.048,.921,.873],[.81,-.02,.665,.666],[1.19,.052,.427,.378],[1.45,.067,.266,.152],[1.72,.082,.032,.025]],
 12:[[ns,.04,nr,.552],[-1.17,.03,.699,.675],[-.73,.014,.853,.824],[-.23,-.026,.99,.941],[.176,-.034,.959,.945],[.63,-.009,.809,.764],[1.03,.023,.566,.497],[1.32,.055,.36,.292],[1.51,.076,.226,.136],[1.75,.093,.022,.02]],
 28:[[ns,.027,nr,.505],[-1.29,.014,.706,.663],[-.95,-.024,.883,.813],[-.41,-.025,.979,.95],[.042,-.058,.973,.94],[.53,-.043,.823,.777],[.91,-.002,.614,.535],[1.12,.004,.501,.321],[1.4,.008,.414,.175],[1.74,.045,.332,.049],[1.77,.05,.011,.015]]
 }[i]
 function chart(draw,w=1536,h=1024){return paint((c,a,b)=>{
  c.setTransform(a/4,0,0,-b/3,a/2,b/2)
  function fill(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function dot(col,x,y,r){c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=col;c.fill()}
  function path(col,...pts){c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=col;c.fill()}
  function type(txt,x,y,w,h,col,flip=false,outline=null){
   c.save();c.fillStyle=col;c.font='bold 100px sans-serif';c.textBaseline='middle';c.textAlign='center';c.translate(x,y);c.scale((flip?-1:1)*w/c.measureText(txt).width,-h/72)
   if(outline){c.lineWidth=6;c.strokeStyle=outline;c.strokeText(txt,0,0)}c.fillText(txt,0,0);c.restore()
  }
  function usa(x,y,r,color='#142041'){
   let edge=Avenger?red:color
   fill(edge,x-1.8*r,y-.41*r,3.6*r,.82*r);dot(edge,x,y,1.09*r)
   fill(white,x-1.69*r,y-.3*r,3.38*r,.6*r);dot(color,x,y,r)
   path(white,...Array.from({length:10},(_,n)=>[x+r*(n%2?.352:.94)*Math.sin(n*pi/5),y+r*(n%2?.352:.94)*Math.cos(n*pi/5)]))
  }
  function cross(x,y,r,full=false){
   for(let k=0;k<2;k++){
    c.save();c.translate(x,y);c.rotate(k*pi*.5);fill(white,-.27*r,-r,.54*r,2*r);c.restore()
   }
   for(let k=0;k<2;k++){c.save();c.translate(x,y);c.rotate(k*pi*.5);fill(full?black:paintBase,-.18*r,-r,.36*r,2*r);c.restore()}
  }
  function fade(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');fill(g,x-r,y-r,r*2,r*2)}
  function flower(x,y,r){
   dot(white,x,y,r);dot('#999cc3',x,y,.96*r)
   path(white,...Array.from({length:10},(_,k)=>[x+Math.sin(k*pi/5)*(k%2?.9:.46)*r,y+Math.cos(k*pi/5)*(k%2?.9:.46)*r]))
   dot('#be3f56',x,y,.075*r)
  }
  function cake(x,y,r){
   dot(white,x,y,r);dot('#be1c2a',x,y,.87*r)
   for(let a=-2;a<=2;a++)dot(white,x+r*.42*a,y-.63*r+.08*r*a*a,.387*r)
   type('08',x,y+.11*r,1.15*r,.78*r,black,false,white)
  }
  // Small, simplified commemorative bust markings
  function portrait(x,y,r){
   let hair=amy?'#e2b47f':mikumo?'#a62f2f':'#553f41',outfit=amy?'#708abe':mikumo?'#dc828c':'#24364a'
   c.save();c.translate(x,y);c.scale(r,r)
   path(white,[-.29,.04],[-.589,-.881],[-.229,-1.113],[.056,-1.226],[.326,-1.071],[.546,-.87],[.32,.104])
   path(outfit,[-.263,.038],[-.512,-.834],[-.183,-1.046],[.063,-1.134],[.283,-.996],[.487,-.845],[.298,.108])
   for(let k of [-1,1]){dot(white,k*.163,-1.061,.138);dot(hair,k*.163,-1.058,.097)}
   dot(white,0,.43,1);dot(hair,0,.43,.939)
   dot('#fbe1c7',-.112,.338,.689)
   for(let sign of [-1,1]){
    dot('#18222e',-.13+sign*.29,.28,.103);dot(white,-.147+sign*.29,.314,.041)
    dot('#fbe1c7',sign*.401,-.669,.116);dot(outfit,sign*.352,-.504,.139)
   }
   dot('#b6534b',-.117,.051,.054);fill(white,-.345,-.681,.69,.043)
   if(mikumo)flower(.251,-.486,.129)
   if(amy){dot(white,.557,-.866,.261);dot(red,.557,-.866,.201);dot(white,.557,-.866,.083)}
   if(rei){dot(white,-.15,-.519,.153);dot(white,.15,-.519,.153);dot(red,0,-.47,.062)}
   path(hair,[-.87,.65],[-.1,1.32],[.78,1.1],[.645,.07],[-.186,.741],[-.338,.575],[-.401,.756])
   if(amy||mikumo){dot(white,.587,1.006,.351);dot(hair,.581,.996,.29)}
   if(rei)for(let n=-3;n<=3;n++)dot(white,n*.214,1.3-n*n*.035,.159)
   c.restore()
  }
  draw({c,fill,dot,path,type,usa,cross,fade,flower,cake,portrait})
 },w,h)}
 function skin(flip){let t=chart(({c,fill,dot,path,type,usa,cross,fade,flower,cake,portrait})=>{
  fill(paintBase,-2,-1.5,4,3)
  if(legend){
   fill(under,-2,-1.5,4,1.008);fill(noseColor,-2,-1.5,1.19,3)
   dot(white,.423,.002,.248);dot('#bd0f19',.423,.002,.229)
   fade(.31,.441,.667,'#334b3a');return
  }
  if(wolf){
   let g=c.createLinearGradient(0,-.52,0,.694);g.addColorStop(0,under);g.addColorStop(.65,'#49c5a4');g.addColorStop(1,'#07632a');fill(g,-2,-1.5,4,3)
   for(let [a,b] of [[-1.39,.15],[-1.14,.283],[-1.1,-.046],[-.485,.401],[-.236,.123],[.18,.419],[.61,.266],[1.123,.273]])fade(a,b,.223,'#057a34')
   fill('#182535',-1.054,-.178,.638,.512)
   type('2',-.008,.088,.316,.532,'#ffcf06',flip,black);cross(.545,.07,.313,true)
   fill('#ffcf06',.843,-.116,.087,.352);return
  }
  if(amy){
   fill(under,-2,-1.5,4,.778)
   for(let [x,y] of [[-1.05,.532],[-.701,.603],[-.346,.652],[-.373,.204],[.481,.45],[.58,-.167],[.898,.071],[-.804,.756],[.036,.814]])dot(white,x,y,.079)
   path(black,[-1.53,-.031],[-1.347,-.214],[-.892,-.283],[-.934,-.556],[-1.238,-.69],[-1.545,-.639])
   path('#eca7bf',[-1.444,-.419],[-1.215,-.553],[-.925,-.424],[-.953,-.548],[-1.303,-.655],[-1.5,-.59])
   dot(black,-.557,.027,.094);dot(white,-.554,.056,.024)
   type('AMY MCDONNELL',-.851,-.126,.939,.089,white,flip);portrait(.042,.073,.322);return
  }
  if(mikumo){
   fill(under,-2,-1.5,4,.981);fill(noseColor,-2,-1.5,1.19,3)
   fill('#875984',.503,-.552,.275,1.3);fill('#dcaece',.584,-.558,.11,1.32)
   flower(-.491,.137,.104);flower(-.196,.361,.143);flower(-.31,-.054,.167);flower(.927,.046,.115)
   type('MIKUMO SHIRANAGI',-.146,-.327,.889,.074,white,flip);portrait(.19,.094,.276);return
  }
  if(rei){
   fill(under,-2,-1.5,4,1.129);fill(noseColor,-2,-1.5,.739,3)
   fill('#c6cbcc',-1.047,-.209,.594,.476);fill(white,.582,-.594,.149,1.232);fill(red,.641,-.604,.052,1.233)
   for(let k=0;k<27;k++){dot('#959595',.609,k*.044-.549,.009);dot('#959595',.712,k*.044-.549,.009)}
   type('REI HAZUMI',-.73,.442,.537,.067,white,flip);portrait(.26,.031,.266);return
  }
  if(Mustang){
   path(blue,[-2,-1.5],[-1.02,-1.5],[-.86,-.23],[-.81,.205],[-.342,.205],[-.44,1.5],[-2,1.5])
   fill(blue,-2,.755,2.1,.6)
   for(let k=0;k<9;k++){let x=-1.16+k*.089;fill(white,x,.26,.074,.018);fill(white,x+.027,.233,.018,.072);fill(red,x+.003,.264,.069,.012);fill(red,x+.03,.236,.012,.066)}
   type('HELL-ER BUST',-1.109,-.208,.478,.065,'#f0b232',flip)
   type('PZ',-.175,.013,.43,.346,black,flip);usa(.444,.097,.181)
   dot(black,.366,.482,.048);dot(red,.366,.482,.041);dot(white,.354,.503,.007)
   fill(red,.015,.614,.14,.013)
   for(let x of [-1.37,-.917,-.337,.129,.802,1.325])fill('#41495e84',x,-1.1,.005,2.3)
   for(let y of [-.323,.198,.61])fill('#33364170',-1.42,y,3.05,.006)
   fill(gold,1.542,-1.3,.44,2.5)
  }
  if(Zero){
   fill('#b3b0a3',-2,-1.27,4,.576)
   fill(noseColor,-2,-1.5,1.189,3)
   fill('#dbd4c4',.783,-1.3,.054,2.6);fill(white,.865,-1.1,.016,2.2)
   dot('#ad0d20',.375,.032,.263)
  }
  if(Hawk){
   fill(under,-2,-1.23,4,.556)
   path(black,[-1.48,-.06],[-1.21,-.086],[-.779,.029],[-.57,-.229],[-.703,-.446],[-1.16,-.625],[-1.49,-.593])
   path('#bc0419',[-1.5,-.396],[-.601,-.228],[-.716,-.414],[-1.21,-.593],[-1.47,-.561])
   for(let k=0;k<7;k++){
    let x=-1.415+.112*k,y=-.098+.015*k,b=-.594+.028*k
    path(white,[x,y],[x+.042,y-.145],[x+.113,y+.017])
    path(white,[x,b],[x+.08,b+.126],[x+.113,b+.029])
   }
   type('Lt. Col. HILL',-.314,.62,.168,.019,white,flip);for(let k=0;k<7;k++)dot(white,-.176+.031*k,.631,.012)
   dot('#132962',.597,.094,.164);dot('#ce873a',.612,.083,.105);type('★',.608,.05,.13,.155,white)
   path(red,[.55,.047],[.552,-.252],[.698,.083]);path(white,[.55,.04],[.56,-.235],[.606,.04])
   fill('#2e2725',.936,-.55,.013,1.2)
  }
  if(Jug){
   fill(gold,-2,-1.5,.99,3);fill('#151416',-1.011,-1.5,.14,3)
   fill('#131316',-2,.605,2.26,.6)
   type('FT',.18,.015,.348,.307,black,flip);usa(.653,.051,.16)
   dot(black,-1.159,.048,.085);fill(black,-1.214,-.018,.106,.049)
   dot(gold,-1.196,.056,.023);dot(gold,-1.125,.056,.023)
   for(let m of [-1,1]){c.save();c.translate(-1.16,-.073);c.rotate(m*.375);fill(black,-.1,-.009,.2,.017);c.restore()}
   for(let k=0;k<9;k++)for(let j=0;j<3;j++){let x=-.464+k*.054+.023*j,y=.547+.047*j;dot('#d2d2cd',x,y,.025);dot('#1d2221',x,y,.02)}
   for(let x of [-.75,.116,.853])fill('#32354347',x,-1.1,.004,2)
  }
  if(Focke){
   fill('#e88b2d',-1.54,-1.29,.746,.789)
   for(let x of [-1.23,-.78,-.48,-.18,.29,.71])fade(x,.607,.614,'#21252c')
   path(white,[-.638,.23],[-.363,.27],[-.066,.295],[-.005,-.256],[-.377,-.248])
   path(black,[-.631,.216],[-.362,.26],[-.072,.277],[-.017,-.246],[-.378,-.239])
   type('13',.229,.034,.344,.319,black,flip,white);cross(.646,.024,.241,true)
   fill(white,-.477,.475,.175,.082);dot(red,-.442,.514,.025)
   fill('#282b3580',-1.13,-1.26,.006,2.52)
  }
  if(Corsair){
   fill(gold,-2,-1.5,.978,3)
   type('167',.035,.031,.376,.256,white,flip);usa(.512,.074,.172)
   fill(paintBase,-.166,.045,.397,.014);fill(paintBase,.039,-.112,.012,.29)
   fill(black,-1.215,-.034,.115,.073);type('167',-1.157,.002,.097,.052,white,flip)
  }
  if(Avenger){
   path('#294964',[-2,.426],[-.66,.461],[.662,.411],[1.45,.373],[2,.381],[2,1.5],[-2,1.5])
   path(under,[-2,.013],[-1.5,-.029],[-1.12,-.116],[-.844,-.26],[-.58,-.673],[-.162,-.777],[.55,-.58],[1.16,-.175],[1.89,.595],[2,-1.5],[-2,-1.5])
   usa(.864,.327,.235);type('E16',.304,.374,.455,.263,'#e9d823',flip,'#40415b')
   fill('#30313a7a',-1.027,-1.21,.007,2.4)
  }
 })
 let m=mat(0xffffff,silver?.54:.18,festival?.251:.39);m.map=t;return m}
 function surf(parent,material,nu,nv,fn,uv=(x,y,z)=>[(x+2)/4,(y+1.5)/3],reverse=false){
  let positions=[],tex=[],index=[]
  for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){
   let pt=fn(k/nu,j/nv);positions.push(...pt);tex.push(...uv(...pt));let q=j*(nu+1)+k,b=q+nu+1
   if(k<nu&&j<nv)index.push(...(reverse?[q,b,q+1,b,b+1,q+1]:[q,q+1,b,b,q+1,b+1]))
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2));geo.setIndex(index);geo.computeVertexNormals();return mesh(parent,geo,material,0,0,0)
 }
 function curve(stations){
  let q=new T.CatmullRomCurve3(stations.map(([x,y,r])=>new T.Vector3(x,y,r))),w=new T.CatmullRomCurve3(stations.map(([x,y,r,d])=>new T.Vector3(x,0,d)))
  return t=>[...q.getPoint(t).toArray(),w.getPoint(t).z]
 }
 for(let state of sections){
  // The trailing fuselage curves down toward the tailwheel fairing.
  let k=Math.max(0,Math.min(1,(state[0]-.12)/1.25))*(Mustang||Avenger?.282:.326)
  state[1]-=k*.54;state[2]+=k*.46
 }
 let shape=curve(sections)
 const rake=Avenger?.026:Mustang?.068:.097
 const undercarriage=group(p)

 const xcut=Mustang?-.075:-.055,acut=Mustang?.683:Avenger?.722:.476,bcut=Mustang?.519:Avenger?.38:.353
 function skinPt(s,u,v){
  let [x,y,h,d]=shape(u),t=(v-.5)*pi
  // Set the pilot tub down between the fuselage shoulders.
  let z=s*d*Math.cos(t),yt=y+h*Math.sin(t)
  const cut=Math.hypot((x-xcut)/acut,z/bcut)
  if(t>0)yt-=T.MathUtils.smoothstep(1-cut,0,.157)*(Mustang?.346:.179)
  return [x,yt,z]
 }
 // The coaming lip where the tub is set down is steep, and on an even grid it stepped from one grid
 // line to the next (a saw-tooth edge seen through the glass). Grid lines are packed three times
 // closer over the cockpit, along the fuselage and around it, so the lip rolls over smoothly.
 const packed=(lo,hi,gain)=>{
  const N=4096,c=new Float64Array(N+1)
  for(let j=1;j<=N;j++){const w=(j-.5)/N;c[j]=c[j-1]+1+(gain-1)*T.MathUtils.smoothstep(w,lo-.04,lo)*(1-T.MathUtils.smoothstep(w,hi,hi+.04))}
  return g=>{const t=g*c[N];let a=0,b=N;while(b-a>1){const m=(a+b)>>1;if(c[m]<=t)a=m;else b=m}return (a+(t-c[a])/(c[b]-c[a]))/N}
 }
 let u0=1,u1=0
 for(let j=0;j<=1000;j++)if(Math.abs(shape(j/1000)[0]-xcut)<acut*1.1){u0=Math.min(u0,j/1000);u1=Math.max(u1,j/1000)}
 const Uq=packed(u0,u1,3),Vq=packed(.5+Math.acos(Math.min(1,bcut*1.2/shape((u0+u1)/2)[3]))/pi-.02,1.1,3)
 for(let s of sides){
  const m=surf(p,skin(s<0),256,128,(u,v)=>skinPt(s,Uq(u),Vq(v)),undefined,s<0)
  // The fit was measured on the even 192 x 96 grid: keep that frame so no proportions move.
  const b=new T.Box3(),q=new T.Vector3()
  for(let j=0;j<=96;j++)for(let k=0;k<=192;k++)b.expandByPoint(q.set(...skinPt(s,k/192,j/96)))
  endRing(m,256,128,257)
  m.userData.morphBox=b
 }
 // Glazing lofts run from forward sill via windscreen to rear coaming.
 let windows={
  7:[[-.788,.662,.164,.498],[-.451,.65,.679,.541],[-.289,.653,.799,.559],[.178,.656,.694,.513],[.48,.644,.406,.448],[.615,.599,.061,.341]],
  8:[[-.59,.794,.072,.331],[-.361,.788,.334,.381],[-.095,.786,.418,.401],[.174,.788,.384,.396],[.357,.772,.292,.359],[.559,.741,.038,.295]],
  9:[[-.578,.753,.063,.386],[-.303,.751,.426,.423],[-.115,.745,.481,.435],[.198,.75,.429,.402],[.427,.732,.309,.386],[.631,.703,.067,.291]],
  10:[[-.591,.78,.038,.36],[-.312,.772,.395,.405],[-.118,.762,.462,.43],[.193,.751,.41,.423],[.423,.723,.295,.383],[.581,.695,.082,.335]],
  11:[[-.572,.789,.064,.366],[-.353,.777,.405,.399],[-.15,.774,.406,.391],[.159,.762,.352,.396],[.51,.717,.136,.341],[.664,.677,.042,.247]],
  12:[[-.486,.811,.112,.335],[-.253,.799,.345,.395],[-.031,.804,.439,.405],[.197,.793,.417,.391],[.375,.767,.337,.355],[.525,.743,.093,.315]],
  28:[[-.918,.726,.083,.32],[-.685,.72,.421,.406],[-.495,.72,.465,.427],[-.284,.72,.469,.419],[-.083,.713,.472,.419],[.108,.699,.47,.409],[.299,.682,.466,.389],[.486,.641,.434,.365],[.563,.581,.136,.313]]
 }[i]
 let arcs=curve(windows),frame=mat(frameColor,.48)
 function point(u,v){
  let [x,y,h,d]=arcs(u),a=v*pi-.5*pi
  const square=Focke||Avenger||Zero
  return [x,y+h*Math.pow(Math.max(0,Math.cos(a)),square?.49:.67),d*Math.sin(a)]
 }
 let tint=new T.MeshPhysicalMaterial({color:Avenger?0x748797:0x41536b,roughness:.13,metalness:.16,clearcoat:1,opacity:fantasy?.26:festival?.373:Mustang?.502:Avenger?.365:Zero||Focke?.64:.48,transparent:true,depthWrite:false})
 let windEnd=Zero?.237:.211
 PART='canopy'
 if(fantasy){
  surf(p,tint,16,32,(u,v)=>point(u*windEnd,v),undefined,true)
  if(Zero)surf(p,tint,16,32,(u,v)=>point(.664+u*.336,v),undefined,true)
 }else surf(p,tint,48,44,point,undefined,true)
 function bar(fn,c=frame,r=.015){loop(p,c,Array.from({length:25},(_,n)=>fn(n/24)),r)}
 let panes=Mustang?[0,.36,1]:Jug?[0,.288,1]:Focke?[0,.206,.551,1]:Corsair?[0,.334,.756,1]:Avenger?windows.map((_,j)=>j/8):[0,.233,.431,.633,.764,1]
 if(fantasy)panes=Zero?[0,windEnd,.669,.824,1]:[0,windEnd]
 for(let q of panes)bar(v=>point(q,v),Mustang&&q===0?mat(blue):frame,Mustang?.03:.021)
 for(let s of sides){
  bar(u=>point(u,s>0?1:0),frame,Mustang?.052:.022)
  bar(u=>point(u*panes[1],.5+s*(Mustang?.12:.171)),frame,Mustang?.025:.018)
  if(!is(7,10)&&!fantasy)bar(u=>point(u,.5+s*(Avenger?.254:.185)),frame,.011)
 }
 if(Mustang){
   // Windshield apron and lower canopy rail
   for(let s of sides){
    let baseMat=mat(blue,.29,.33);baseMat.side=T.DoubleSide
    surf(p,baseMat,18,2,(u,v)=>{let [x,y,z]=point(u*.197,s>0?1:0);return [x,y-.16*v,z*(1-.33*v)]})
   }
   let apron=mat(blue,.29,.33);apron.side=T.DoubleSide
   surf(p,apron,22,2,(u,v)=>{let [x,y,z]=point(0,u);return [x-.025*v,y-.255*v,z*(1-.21*v)]})
  }
 if(!Mustang&&!fantasy){
  for(let s of sides){
   bar(u=>point(u,s===1?.923:.077),frame,.012)
  }
 }
 if(legend)bar(u=>point(.66+u*.34,.5),frame,.015)
 if(Zero&&!legend||Avenger)bar(u=>point(u,.5),frame,.013)
 PART=''
 let cx=Mustang?-.082:-.078,cy=Mustang?1.038:Focke?.991:Zero?1.006:1.012
 if(!Avenger)ball(p,mat(0x191e20),cx,Mustang?.696:.777,0,Mustang?.588:.417,Mustang?.059:.132,Mustang?.469:.328)
 if(festival){
  box(p,0x313333,.116,.926,0,.066,.28,.294)
  box(p,0x212429,-.304,.87,0,.085,.157,.392)
 }else if(fantasy){
  // The flying pair have high, open cockpits and deliberately oversized heads.
  let f=part(group(p,-.108,1.271,0),'pilot');f.rotation.z=.079;f.scale.set(1.095,1.111,1.052)
  let cap=mat(wolf?'#132c50':'#3b2822',.14,.4),face=wolf?'#a2a392':'#eeaa61',jacket=wolf?'#0482bc':'#603529'
  let lens=mat('#046cb4',.46,.124)
  ball(f,jacket,.044,-.387,0,.205,.245,.244)
  ball(f,wolf?gold:white,0,-.244,0,.209,.073,.216)
  ball(f,cap,.042,.035,0,.231,.313,.248)
  ball(f,face,-.067,-.033,0,.195,.251,.222)
  for(let s of sides){
   cyl(f,cap,.052,-.045,.241*s,.089,.041,'z')
   cyl(f,wolf?0x204877:0x211e1e,.056,-.044,.267*s,.052,.019,'z')
   let lensY=wolf?.062:.181
   ball(f,black,-.191,lensY,.109*s,.077,.087,.123)
   ball(f,lens,-.219,lensY+.008,.117*s,.066,.063,.103)
   rod(f,black,[-.24,lensY,.115*s],[.113,lensY,.225*s],.017)
   if(!wolf){
    ball(f,white,-.227,.018,.077*s,.046,.076,.079)
    ball(f,black,-.262,.021,.077*s,.015,.031,.024)
   }else{
    let ear=cyl(f,cap,.078,.295,.166*s,.005,.204,'y',.067);ear.rotation.z=-.639;ear.rotation.x=s*.328
    ball(f,face,-.208,-.1,.049*s,.107,.061,.069)
   }
   rod(f,jacket,[.075,-.327,.151*s],[-.119,-.407,.308*s],.087)
   ball(f,cap,-.181,-.378,.326*s,.086,.079,.064)
  }
  ball(f,wolf?black:face,wolf?-.317:-.265,-.067,0,.061,.055,.069)
  ball(f,'#961c25',-.208,-.147,0,.086,.081,.162)
  for(let s of sides)ball(f,'#961c25',-.181,-.141,.106*s,.087,.061,.069)
  for(let k=-3;k<=3;k++)cyl(f,white,-.29+k*k*.007,-.135,k*.043,.02,.059,'y',wolf?.004:.019)
  if(wolf)for(let k=-3;k<=3;k++)cyl(f,white,-.286+k*k*.007,-.179,k*.043,.002,.052,'y',.021)
 }else if(!Avenger){
  PART='pilot';box(p,0x393a2e,cx+.169,.943,0,.153,.345,.29);PART=''  // seat back travels with the pilot and canopy
  let r=Mustang?.262:Focke?.138:Zero?.134:Jug?.147:Hawk?.173:.15
  // Piston-era pilot bust with leather flying cap, paired lenses and ribbed oxygen hose.
  let bust=part(group(p,cx,cy,0),'pilot');bust.scale.setScalar(r)
  let leather=mat(Hawk?0x9a1d22:0x372722,.12,.51),straps=mat(0x6e5545,.19,.46)
  ball(bust,0x414438,.08,-1.018,0,.819,.567,1.114)
  ball(bust,0xc89364,-.256,-.109,0,.724,.829,.753)
  ball(bust,leather,.082,.138,0,.92,.916,.955)
  loop(bust,straps,[[-.784,.459,0],[-.541,.811,0],[.063,1.044,0],[.689,.815,0],[.962,.316,0]],.024)
  for(let side of sides){
   ball(bust,leather,.026,-.287,.788*side,.511,.586,.174)
   rod(bust,straps,[-.794,.199,.626*side],[.404,.172,.844*side],.081)
   let lens=group(bust,-.849,.144,side*.387);lens.rotation.y=side*.39
   ball(lens,0x1d1716,0,0,0,.186,.309,.42)
   ball(lens,0xa2a5a2,-.074,.008,0,.145,.263,.364)
   ball(lens,mat(0x172533,.48,.12),-.116,.02,0,.132,.224,.306)
   rod(bust,0x49362b,[-1,-.33,.345*side],[-.154,-.363,side*.889],.051)
  }
  ball(bust,0x423c37,-.901,-.362,0,.293,.428,.437)
  let hose=new T.CatmullRomCurve3([[-1.12,-.419,0],[-1.276,-.824,.093],[-.993,-1.128,.534]].map(q=>new T.Vector3(...q)))
  for(let j=0;j<16;j++)ball(bust,j%2?0x232320:0x383832,...hose.getPoint(j/15).toArray(),.107)
  if(Mustang){
   PART='pilot';ball(p,0x3f342c,.17,.958,0,.153,.222,.237)
   loop(p,0x64564c,[[.104,.925,-.204],[.112,1.118,0],[.104,.925,.204]],.014);PART=''
   ball(p,0x24282d,-.564,.77,0,.206,.1,.393)
  }
  if(Mustang){
   PART='pilot'
   for(let s of sides){
    cyl(p,0x29201d,cx,cy,s*.264,.081,.049,'z');cyl(p,iron,cx,cy,s*.291,.056,.014,'z')
    ball(p,0x9d8c64,cx-.066,.867,s*.205,.122,.111,.099)
    loop(p,0xbba773,[[cx+.04,.945,s*.183],[cx-.097,.924,s*.182],[cx-.171,.834,s*.156]],.016)
   }
   PART=''
   rod(p,iron,[.654,.574,0],[.739,1.079,0],.014)
  }
 }else{
  for(let a of [-.48,.076,.327]){box(p,0x2a3035,a,.918,0,.211,.043,.297);onto(box(p,0x484e48,a+.092,.968,0,.035,.214,.294),[0,-1,0],'stretch',.02,.25)}  // seat backs stand on the deck
  ball(p,tint,.524,.767,0,.311,.351,.327)
  let turretSeat=mat(0x3d576d,.47,.39)
  cyl(p,turretSeat,.517,.663,0,.307,.209,'y',.284)
  cyl(p,turretSeat,.517,.758,0,.313,.026)
  for(let u of [0,.5]){
   bar(v=>[.524+.311*Math.cos(v*pi)*Math.sin(u*pi),.767+.351*Math.sin(v*pi),.327*Math.cos(v*pi)*Math.cos(u*pi)])
  }
  bar(v=>[.524+.311*Math.cos(v*pi*2),.777,.327*Math.sin(v*pi*2)])
  rod(p,dark,[.631,.896,0],[1.16,1.211,0],.031)
  rod(p,frame,[-.093,1.184,0],[-.087,1.519,0],.035)
 }
 // Nose openings and individual radials.
 const hub=Mustang?.057:Hawk?.154:sections[0][1],px=ns-(Mustang?.035:Hawk?.013:.101)
 if(rad){
  cyl(p,0x101015,ns,hub,0,nr,.029,'x')
  const lip=mat(noseColor,.24,.36)
  let rim=Corsair?.072:Jug?.059:Zero?.054:.024
  mesh(p,new T.TorusGeometry(nr-rim,rim,16,72),lip,ns-.01,hub,0).rotation.y=pi/2
  for(let j=0;j<(Focke?12:9);j++){
   const cylBank=group(p,ns-.043,hub,0);cylBank.scale.setScalar((nr-rim*2.08)/(.878*nr));cylBank.rotation.x=j*2*pi/(Focke?12:9)
   cyl(cylBank,iron,0,nr*.57,0,nr*.126,nr*.612)
   for(let a=0;a<5;a++)mesh(cylBank,new T.TorusGeometry(nr*.128,.01,5,16),dark,0,nr*(.442+a*.078),0).rotation.x=pi/2
   rod(cylBank,steel,[-nr*.13,nr*.276,.017],[-nr*.131,nr*.76,.028],.008)
  }
  cyl(p,iron,ns-.093,hub,0,.183,.159,'x')
  if(Jug||Avenger||Zero){
   let y=Jug?-.542:Avenger?-.591:-.655
   ball(p,lip,ns+.182,y,0,.246,.123,.243);ball(p,black,ns-.032,y,0,.043,.083,.209)
  }
 }else{
  cyl(p,mat(Mustang?blue:paintBase),ns,hub,0,nr,.026,'x')
  if(Hawk){
   ball(p,0x0e0e11,-1.342,-.283,0,.124,.218,.437)
   for(let t of [-.18,0,.18]){cyl(p,0x272225,-1.44,-.314,t,.083,.089,'x');onto(cyl(p,0x111116,-1.494,-.314,t,.053,.009,'x'),[1,0,0],'move',.002)}
   hull(p,shell,[[-1.325,.093,.125,.585],[-1.199,.109,.135,.69],[-.891,.049,.071,.841]])
   ball(p,black,-1.346,.626,0,.054,.097,.106)
  }else{
   ball(p,0x131116,ns+.129,-.341,0,.206,.069,.226)
   hull(p,shell,[[-.843,.098,.333,-.782],[-.527,.154,.379,-.916],[.12,.11,.303,-.922],[.419,.016,.044,-.817]])
   ball(p,black,-.79,-.812,0,.031,.064,.305)
  }
 }
 if(Avenger){ball(p,frame,-1.291,.565,0,.224,.126,.247);ball(p,black,-1.48,.582,0,.053,.071,.197)}
 if(Mustang||Hawk||Zero||Focke){
  let r=Mustang?.437:Hawk?.352:Zero?.229:.161,h=Mustang?.456:Hawk?.489:Zero?.287:.195
  let color=wolf?red:amy?paintBase:rei?'#ce8743':Mustang?blue:Hawk?red:Zero?'#48312c':'#262229'
  hull(p,mat(color,.26,.27),[[px-h,.006,.006,hub],[px-h*.85,r*.421,r*.421,hub],[px-h*.41,r*.827,r*.827,hub],[px,r,r,hub],[px+.052,r*.947,r*.947,hub]])
 }else{
  cyl(p,iron,px,hub,0,.133,.18,'x')
  ball(p,Jug?mat(gold):steel,px-.158,hub,0,.168,.097,.097)
 }
 let blades=Mustang||Jug?4:3
 for(let k=0;k<blades;k++){
  let blade=group(p,px-(Mustang?.138:Hawk?.065:.049),hub,0)
  blade.rotation.x=k*pi*2/blades+(Mustang?.705:Jug?.586:Hawk?.844:Zero?.899:pi/3)
  let length=Mustang?1.044:Hawk?1.083:Jug?1.171:Corsair?1.195:Avenger?1.105:1.073
  let bladeMat=mat(0xffffff,.17,.4)
  let propSkin=group(blade);propSkin.rotation.y=.36;propSkin.scale.z=Mustang?.704:Zero?.659:.799
  let outline=[[.064,.032],[.431,.081],[.824,.119],[.944,.101],[.992,.06],[1,.002],[.992,-.044],[.904,-.086],[.651,-.093],[.289,-.057],[.064,-.023]]
  let tex=paint((c,w,h)=>{c.fillStyle=rei?white:Zero?'#4b342e':Focke?'#252529':'#15161e';c.fillRect(0,0,w,h)
   if(!Focke){c.fillStyle=gold;c.fillRect(0,0,w,Zero?38:52)}
   if(is(7,10,12,28)){
    c.fillStyle=white;c.beginPath();c.ellipse(64,174,19,26,0,0,2*pi);c.fill()
    c.fillStyle=red;c.beginPath();c.ellipse(64,174,15,22,0,0,2*pi);c.fill()
    c.fillStyle='#df9e34';c.fillRect(59,153,10,42)
    if(Mustang)for(let n=0;n<5;n++)c.fillRect(44,256+n*7,37,4)
   }
  },128,512)
  bladeMat.map=tex
  let bladeGeo=new T.ExtrudeGeometry(new T.Shape(outline.map(([a,b])=>new T.Vector2(b,a*length))),{depth:.024,bevelSize:.007,bevelThickness:.007,bevelSegments:2})
  let vs=bladeGeo.attributes.position
  for(let a=0;a<vs.count;a++)bladeGeo.attributes.uv.setXY(a,vs.getX(a)/.29+.5,vs.getY(a)/length)
  mesh(propSkin,bladeGeo,bladeMat,0,0,0).rotation.y=-pi/2
 }
 const finProfile={
 7:[[.731,.361],[1.012,.638],[1.329,1.242],[1.403,1.285],[1.676,1.279],[1.727,1.244],[1.728,-.29],[1.643,-.382],[1.38,-.429],[.931,-.309]],
 8:[[.817,.369],[1.3,.84],[1.626,1.162],[1.692,1.156],[1.725,1.108],[1.692,.186],[1.61,-.143],[1.34,-.174],[.95,-.084]],
 9:[[.775,.218],[1.055,.811],[1.336,1.17],[1.46,1.23],[1.57,1.211],[1.674,1.099],[1.711,.931],[1.675,.428],[1.6,-.067],[.998,-.134]],
 10:[[.685,.441],[1.201,.882],[1.458,1.113],[1.555,1.124],[1.666,1.077],[1.694,.95],[1.663,-.062],[.836,-.167]],
 11:[[.866,.36],[1.171,.686],[1.419,1.075],[1.54,1.201],[1.634,1.209],[1.719,1.127],[1.716,-.093],[1.436,-.208],[1.069,-.031]],
 12:[[.812,.497],[1.244,1.061],[1.399,1.238],[1.484,1.258],[1.613,1.191],[1.677,1.078],[1.675,-.056],[.914,-.154]],
 28:[[.684,.397],[1.226,1.316],[1.295,1.399],[1.411,1.452],[1.634,1.447],[1.72,1.383],[1.719,-.227],[1.513,-.253],[.898,-.301]]
 }[i]
 let rudderMaterial=mat(0xffffff,silver?.47:.18,.415)
 rudderMaterial.map=chart(({c,fill,type,path,dot,cake,flower})=>{
  fill(paintBase,-2,-1.5,4,3)
  if(legend){for(let x of [1.443,-1.157])type('DI-108',x,.546,.456,.139,black);return}
  if(wolf){fill(under,-2,-1.5,4,1.591);return}
  if(amy){dot(white,1.476,.991,.079);dot(white,1.495,.291,.076);type('03',1.34,.665,.436,.288,white);type('03',-1.26,.665,.436,.288,white);dot(white,-1.124,.991,.079);dot(white,-1.105,.291,.076);return}
  if(mikumo){type('04',1.429,.565,.407,.203,white);type('04',-1.171,.565,.407,.203,white);flower(1.538,.881,.108);flower(-1.062,.881,.108);return}
  if(rei){cake(1.432,.644,.224);cake(-1.168,.644,.224);return}
  if(Mustang){
   fill(gold,1.526,-.643,.293,2.21);fill('#26304280',1.497,-.41,.006,1.81)
   type('H',1.434,.834,.162,.346,black);fill(black,1.337,.589,.192,.032);type('414696',1.318,.459,.608,.144,black)
   fill('#2f304769',1.072,1.152,.566,.007)
  }
  if(Zero){type('1-110',1.439,.623,.354,.115,white)}
  if(Hawk){type('245 914',1.391,.602,.502,.125,'#251f21')}
  if(Focke){fill(gold,1.522,-.44,.309,2);type('4 105',1.458,.953,.125,.038,black)}
  if(Jug){fill(black,.716,.721,1,.146);type('220473',1.328,.549,.506,.104,black)}
  if(Corsair){
   path(white,[1.465,1.232],[1.263,.921],[1.412,.921],[1.412,.231],[1.555,.231],[1.555,.921],[1.643,.921])
   type('167',1.206,.542,.18,.079,white)
  }
  if(Avenger){
   fill(under,.5,-.64,2,.836);type('NAVY',1.471,1.169,.157,.039,black);type('24737',1.468,1.091,.16,.036,black);type('TBM-1',1.625,1.162,.108,.027,black)
  }
  fill('#25283136',1.517,-.35,.007,1.67)
 })
 let fin=part(poly(p,rudderMaterial,finProfile,.038,true),'fin');fin.scale.y=Avenger?1.061:Mustang?1.17:1.135
 for(let j=0,at=fin.geometry.attributes;j<at.position.count;j++){
  let tx=at.position.getX(j)
  if((festival||legend)&&at.position.getZ(j)<0)tx=(amy?.08:legend?.286:.26)-tx
  at.uv.setXY(j,(tx+2)/4,(at.position.getY(j)+1.5)/3)
 }
 // Airfoil sections and decals. Port and starboard markings are painted separately.
 let span={7:2.458,8:2.685,9:2.654,10:2.755,11:2.761,12:2.75,28:2.788}[i]
 let rootY={7:-.4,8:-.477,9:-.408,10:-.438,11:-.394,12:-.369,28:-.364}[i]
 function section(z){
  let f=(z-.46)/(span-.46)
  let y=Corsair?-.387-.25*Math.min(1,Math.max(0,(z-.792)/.458))+.364*Math.max(0,(z-1.25)/1.368):rootY+.127*f
  let front=-.631+.299*f,back=.607-.202*f
  if(Hawk){front=-.694+.31*f;back=.579-.371*f}
  if(Corsair){front=-.651+.486*f;back=.525-.124*f}
  if(Avenger){front=-.596+.223*f;back=.662-.318*f}
  if(Zero||Jug){front=-.625+.203*f;back=.624-.273*f}
  if(Mustang){front=-.588+.195*f;back=.57-.206*f}
  let t=Mustang||Avenger?.973:Focke?.895:.814
  let end=Math.max(0,(f-t)/(1-t)),taper=Math.sqrt(Math.max(.00004,1-end*end))
  let chord=(back-front)*taper
  return [(front+back)*.5-chord*.5,chord,y,(.081-.042*f)*taper]
 }
 for(let s of sides){
  const wingpaint=wolf?under:festival||legend?paintBase:Focke?'#374356':Avenger?'#30506a':paintBase
  let wingMat=mat(0xffffff,silver?.61:.215,.387)
  wingMat.map=chart(({c,fill,type,path,dot,usa,cross,fade,flower,cake})=>{
   fill(wingpaint,-2,-1.5,4,3)
   if(amy||mikumo){
    path(amy?'#ffda14':'#f39b20',[-.846,-.753],[-.461,-.753],[-.252,.813],[-.8,.813])
    c.save();c.translate(-.44,.055);c.rotate(1.442);c.scale(s,-s);type(amy?'AMY MCDONNELL':'MIKUMO SHIRANAGI',0,0,1.164,.078,amy?blue:white);c.restore()
    if(amy){for(let j=0;j<5;j++)dot(white,j%2?.163:-.099,j*.276-.455,.085)}
    else{flower(.063,.042,.153);flower(-.153,.299,.139);flower(.203,.4,.117);dot(white,0,.91,.244);dot(red,0,.91,.227);type('祭',0,.91,.245,.223,black,false,white)}
    return
   }
   if(rei){cake(.015,.846,.237);return}
   if(wolf){cross(.008,.489,.233,true);return}
   if(Focke){for(let x of [-.397,.29,.485])fade(x,.67+x,.699,'#1b252f')}
   if(Zero){
    path(gold,[-1,-.693],[-.393,-.693],[-.332,.601],[-.989,.61])
    dot(red,.022,.899,.247)
    path(white,[-.356,-.223],[.291,-.413],[.299,-.305])
   }else if(Focke)cross(.002,.76,.246)
   else if(s>0){c.save();c.translate(Corsair?.101:.011,span-2.074);c.rotate(-pi/2);usa(0,0,Corsair?.14:Avenger?.202:.164);c.restore()}
   else if(Corsair)path(white,[-.336,.58],[-.117,.413],[-.121,.516],[.423,.713],[.409,.822],[-.145,.616],[-.175,.726])
   else if(Avenger){c.save();c.translate(0,.615);c.rotate(-pi/2);type('E16',0,0,.661,.211,gold);c.restore()}
   if(Mustang||Jug){
    for(let x of [-.351,.114,.236])fill('#20253055',x,-.96,.006,2.45)
    for(let z of [-.536,.096,.321,.67,.996])fill('#31384566',-.55,z,1.1,.006)
    fill('#27282d',-.233,-.64,.215,.018)
   }
   path('#151d2651',[.211,1.36],[.221,1.36],[.298,-.753],[.287,-.754])
  },768,768)
  function wing(u,v){
   let z=.46+(span-.46)*u,[x,l,y,h]=section(z),ang=v*2*pi
   return[x+l*(.5-.5*Math.cos(ang)),y+Math.sin(ang)*h*(1+.233*Math.cos(ang)),s*z]
  }
  PART='wing';surf(p,wingMat,46,30,wing,(x,y,z)=>[(x+2)/4,Math.abs(z)/3],s<0);PART=''
  // Short tailplanes with rounded trailing tips
  let tailY=Avenger?.601:Mustang?.175:Hawk?.037:.085,tailWidth=Avenger?1.36:Mustang?1.026:1.239
  let tailMat=mat(wingpaint,silver?.59:.185,.376)
  if(festival){tailMat=mat(0xffffff,.22,.355);tailMat.map=chart(({fill,flower,dot,cake})=>{
   fill(wingpaint,-2,-1.5,4,3)
   if(amy){fill('#ffda14',-2,-1.5,4,.716);dot(white,1.511,-.296,.062);dot(white,1.53,-.64,.055)}
   if(mikumo){flower(1.441,-.496,.118);flower(1.567,-.75,.123);flower(1.591,-.389,.081)}
   if(rei)cake(1.454,-.641,.138)
  },512,512)}
  PART='htail';surf(p,tailMat,24,28,(u,v)=>{
   let z=u*tailWidth,ang=v*2*pi,end=Math.max(0,(u-.898)/.102),k=Math.sqrt(Math.max(.0001,1-end*end))
   return[1.339+u*.228-(.402-u*.219)*Math.cos(ang)*k,tailY+Math.sin(ang)*(.062-u*.026)*k,s*z]
  },(x,y,z)=>[(x+2)/4,(1.5-Math.abs(z))/3],s<0);PART=''
  if(Mustang||Jug||Hawk||Focke)for(let k=0;k<(Jug?4:3);k++){
   let z=(Focke?1.039:1.238)+k*.079,[x,l,y]=section(z)
   cyl(p,dark,x-.02,y,z*s,.023,.112,'x')
  }
  if(Mustang||Hawk){
   let xx=Mustang?-1.274:-1.161,yy=Mustang?-.033:.124
   for(let n=0;n<6;n++){
    let x=xx+.102*n,z=Mustang?.527+.042*n:.61+.043*n
    let pipe=group(p,x,yy,z*s);pipe.rotation.y=-s*.286
    ball(pipe,iron,0,0,0,.118,.056,.065);cyl(pipe,0x453834,.076,0,0,.043,.11,'x')
    cyl(pipe,black,.132,0,0,.029,.007,'x')
   }
  }
  if(Zero)for(let k=0;k<3;k++){
   let y=.206-.25*k,z=Math.sqrt(.737**2-y*y);cyl(p,iron,-.833,y,z*s,.053,.14,'x');cyl(p,B,-.762,y,z*s,.032,.013,'x')
  }
  if(Focke){
   for(let n=0;n<3;n++)box(p,rei?steel:dark,-.904+n*.122,.016,(.792+n*.035)*s,wolf||rei?.104:.154,.362,.125).rotation.y=s*.344
   for(let z of [-.161,.161])cyl(p,iron,-1.18,.628,z,.023,.349,'x').rotation.z+=.336
  }
  if(Avenger){
   let exhaust=group(p,-.986,-.319,.765*s);exhaust.rotation.y=-s*.326
   cyl(exhaust,iron,0,0,0,.076,.281,'x');cyl(exhaust,black,.147,0,0,.057,.012,'x')
   for(let z of [1.736,1.974]){
    let y=section(z)[2]
    box(p,steel,.088,y-.101,z*s,.372,.119,.051)
    cyl(p,under,-.041,y-.172,z*s,.048,.937,'x');ball(p,red,-.52,y-.172,z*s,.092,.051,.051)
    for(let n of [0,pi*.5])box(p,steel,.36,y-.172,z*s,.179,.197,.029).rotation.x=n
   }
  }
  if(Mustang||Focke&&!wolf&&!rei||Corsair){
   let z=Mustang?1.681:Focke?1.891:1.653,y=section(z)[2]-.297
   let tank=group(p,Mustang?-.113:-.009,y,z*s),color=Focke?dark:steel
   box(tank,iron,.036,.218,0,.284,.189,.041)
   if(Mustang){
    hull(tank,color,[[-.611,.002,.002],[-.554,.126,.123],[-.363,.198,.198],[-.008,.192,.192],[.341,.126,.126],[.547,.038,.035],[.56,.002,.002]])
    ball(tank,steel,-.05,0,0,.596,.014,.216)
    label(tank,'DANGER',-.311,.069,.189,.183,.043,'#a10a1b')
   }else{
    cyl(tank,color,0,0,0,.153,.479,'x');ball(tank,color,-.224,0,0,.178,.153,.153)
    cyl(tank,color,.354,0,0,.151,.277,'x',.041)
    for(let n of [0,pi/2])box(tank,color,.476,0,0,.218,.284,.024).rotation.x=n
   }
  }
  let z={7:1.201,8:1.299,9:1.137,10:1.334,11:1.373,12:1.22,28:1.131}[i]
  const x=Avenger?-.328:Zero?-.504:Mustang?-.429:-.516,r=Avenger?.221:Mustang?.193:.213,y=-1.36+r
  let axle=z*s,link=(z-.072)*s,top=section(z)[2]+(Mustang?-.084:-.046)
  tire(undercarriage,x,y,axle,r,.147,wolf?under:amy?white:Hawk?0x163b7c:Focke||Corsair?0x262634:0xc4c8cc)
  rod(undercarriage,steel,[x,y,link],[x+.201,top,link],.047)
  rod(undercarriage,iron,[x+.124,y+.434,link],[x+.183,top,link],.066)
  rod(undercarriage,steel,[x+.054,y+.153,link],[x+.388,top,(z-.222)*s],.027)
  cyl(undercarriage,steel,x+.201*.337/(top-y),y+.337,link,.072,.047)
  if(!Hawk&&!Avenger){
   let leg=group(undercarriage,x,y,(z+.094)*s),legMat=fantasy?mat(under):rei?mat(white):Corsair?dark:Focke?mat(0x778080):Zero?mat(0x969eac):steel
   poly(leg,legMat,[[-.107,Corsair?.203:.064],[.106,.482],[.21,.456],[.179,.197],[.241,Corsair?.167:.049]],.009,true)
   if(Corsair)label(leg,'167',.06,.284,.042,.229,.104,'#ffffff')
  }
 }
 let rearX=Mustang?1.394:Avenger?1.325:1.373
 tire(undercarriage,rearX,-1.235,0,.125,.109,0x696c71)
 for(let s of sides){
  rod(undercarriage,iron,[rearX,-1.235,s*.052],[rearX-.211,-.185,s*.112],.029)
  rod(undercarriage,steel,[rearX-.046,-1.021,s*.063],[rearX+.106,-.193,s*.075],.022)
  let panel=poly(undercarriage,mat(Zero?paintBase:under),[[rearX-.226,-.383],[rearX+.123,-.377],[rearX+.031,-.695],[rearX-.179,-.844]],.01,true);panel.position.z=s*.116
 }
 // The tailwheel rests lower than the main gear attachment points.
 let shellGroup=group(p)
 for(let child of p.children.slice())if(child!==shellGroup&&child!==undercarriage)shellGroup.add(child)
 shellGroup.rotation.z=-rake
 shellGroup.position.y=Mustang?-.094:Avenger?-.045:-.073
 return p
}
