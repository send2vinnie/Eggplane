if(is(1,2,3,4,5,14,15,27)){
 // The fuselage and cockpit share a cut line. Each station specifies
 // x, waterline, vertical radius, half breadth. Positive x is aft.
 const sink=({1:.181,2:.174,3:.195,4:.219,5:.198,14:.18,15:.225,27:.194})[i]
 const eagle=i===1,cat=i===2,falcon=is(3,14,27),hornet=is(4,15),phantom=i===5,angel=i===15
 // Special editions retain their parent tooling. The key identifies one airframe,
 // since most anniversary boxes contain a pair with different stencil sheets.
 const sku=String(edition||''),key=sku.slice(0,5),paired=sku.endsWith('b')
 const cipher=sku==='SP353',pixy=sku==='SP354',galm=cipher||pixy,raz=sku==='SP358',ward=sku==='SP359',carrier=raz||ward,sky=sku==='SP384',taiwan=sku==='60514'
 const galmBlue='#1e304f',galmRed='#a12a35'
 const serial={'SP353':'032','SP354':'011','SP358':'016','SP359':'016','SP384':'999','60514':'6820','60508':'943','60508b':'960','60510':'509','60510b':'129','60511':'826','60511b':'865','60512':'336','60512b':'801','60513':'101','60516':'428','60516b':'399','60519':'315','60519b':'433','60520':'436','SP372':'01','60518':'505'}[sku]
 const plum=sku==='60511',demo=key==='60513',swim=key==='SP372',prototype=key==='60512',blackP=prototype&&phantom,sunbird=key==='60516',recon=sku==='60519b',finale=sku==='60520'||sku==='60519',blueP=key==='60520',flash=blueP?'#164477':'#ffc01d'
 const custom={'SP353':'#97a4b5','SP354':'#97a4b5','SP358':'#1b1c25','SP359':'#a4acb6','SP384':'#a6c1d1','60514':'#939488','60511':'#0e2d77','60511b':'#abb3b7','60512':'#12131a','60512b':'#b8c8d1','60513':'#f2f3f7','60516':'#fafafb','60516b':'#20252b','60519':'#94abba','60519b':'#2c443d','60520':'#96adbf','SP372':'#233c93'}[sku]
 const paintCode=custom||{1:'#7d90a6',2:'#b3b8be',3:'#5e677b',4:'#7691ac',5:'#cdd0d1',14:'#fcfcfa',15:'#0c2350',27:'#244567'}[i]
 const finish=mat(paintCode,angel?.22:.11,angel?.21:.38),noir='#111521',blue='#0c2043',yellow='#ffb910',white='#fcfcfc',red='#bd1529'
 const lines=eagle?[[-1.99,-.18,.012,.014],[-1.85,-.16,.306,.34],[-1.53,-.08,.544,.51],[-1.1,.018,.695,.69],[-.48,.09,.84,.836],[.18,.115,.87,.902],[.83,.132,.672,.75],[1.39,.13,.37,.56],[1.52,.09,.29,.48]]
 :cat?[[-1.82,-.157,.01,.01],[-1.74,-.142,.253,.27],[-1.45,-.066,.55,.57],[-1.04,-.011,.751,.719],[-.5,.005,.84,.84],[.056,.032,.81,.858],[.68,.07,.62,.737],[1.38,.112,.37,.53],[1.68,.11,.17,.31]]
 :falcon?[[-2.02,-.218,.015,.015],[-1.84,-.19,.189,.203],[-1.37,-.095,.437,.52],[-.91,-.019,.576,.697],[-.4,.09,.752,.803],[.157,.165,.802,.825],[.643,.166,.741,.746],[1.17,.122,.562,.595],[1.48,.09,.412,.432]]
 :hornet?[[-1.86,-.29,.039,.057],[-1.68,-.232,.258,.303],[-1.22,-.082,.55,.553],[-.751,.06,.743,.703],[-.24,.129,.84,.79],[.222,.155,.87,.82],[.75,.138,.753,.715],[1.325,.094,.433,.516],[1.49,.06,.35,.433]]
 :[[-1.81,-.287,.021,.02],[-1.68,-.227,.282,.303],[-1.27,-.082,.564,.603],[-.68,.082,.825,.777],[-.18,.113,.92,.86],[.41,.107,.895,.885],[.91,.148,.662,.718],[1.15,.252,.415,.483],[1.355,.401,.247,.294],[1.56,.536,.144,.176],[1.771,.618,.074,.089]]
 // Canopy footprint (bow, stern, half-width at the sill) and crown height; KNOB values come from the part fit.
 const [bow0,stern0,beam0,peak0]=eagle?[-1.489,.263,.47,1.249]:cat?[-1.676,.026,.542,1.143]:falcon?[-1.39,.29,.48,1.459]:hornet?[-1.247,.15,.435,1.388]:[-1.413,.34,.47,1.284]
 const bow=K('bow',bow0),stern=K('stern',stern0),beam=K('beam',beam0),peak=K('peak',peak0),rise=K('rise',1),aft=K('aft',.72)
 function interp(nodes,x){
  let j=0;while(j<nodes.length-2&&x>nodes[j+1][0])j++
  let a=nodes[Math.max(0,j-1)],b=nodes[j],d=nodes[j+1],e=nodes[Math.min(nodes.length-1,j+2)]
  let span=d[0]-b[0],v=T.MathUtils.clamp((x-b[0])/span,0,1)
  return b.map((n,k)=>n+(d[k]-n)*v*v*(3-2*v)+v*(1-v)*span*((1-v)*(d[k]-a[k])/(d[0]-a[0])-v*(e[k]-n)/(e[0]-b[0])))
 }
 function section(x){
  let [,y,h,w]=interp(lines,x),t=T.MathUtils.clamp((x-bow)/(stern-bow),0,1)
  let r=Math.min(.968*w,beam*Math.pow(Math.sin(pi*t),.52)*(1.13-.26*t)),alpha=Math.acos(r/w),base=y+h*Math.sin(alpha)
  let roof=interp([[0,0],[.11,.41],[.28,.755],[.5,.956],[.67,1],[.86,.92],[1,aft]],Math.pow(t,rise))[1]
  let top=T.MathUtils.lerp(base,peak*roof,Math.min(1,Math.sin(pi*t)*3))
  return {x,y,h,w,t,r,alpha,base,top:Math.max(base+.003,top)}
 }
 function grid(parent,m,n,k,point,reverse=false){
  let geo=new T.BufferGeometry(),pos=[],uv=[],tri=[]
  for(let u=0;u<=n;u++)for(let v=0;v<=k;v++){
   let [x,y,z,tx=u/n,ty=v/k]=point(u/n,v/k)
   pos.push(x,y,z);uv.push(tx,ty)
   if(u&&v){let a=u*(k+1)+v,b=a-k-1;tri.push(b-1,a-1,b,b,a-1,a)}
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(reverse?tri.reverse():tri);geo.computeVertexNormals()
  return mesh(parent,geo,m,0,0,0)
 }
 function drawMark(c,s){
  const line=(col,r,...points)=>{c.strokeStyle=col;c.lineWidth=r;c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.stroke()}
  const patch=(col,...points)=>{c.fillStyle=col;c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.fill()}
  const disk=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
  const txt=(str,x,y,h,col=noir,w=2)=>{c.save();c.translate(x,y);c.scale(s,-1);c.fillStyle=col;c.textAlign='center';c.font='bold '+h+'px Arial';c.fillText(str,0,0,w);c.restore()}
  const flag=(x,y,r,light=white,back=blue)=>{
   line(light,r*.59,[x-1.7*r,y],[x+1.7*r,y]);line(back,r*.36,[x-1.7*r,y],[x+1.7*r,y]);line(light,r*.083,[x-1.7*r,y],[x+1.7*r,y]);disk(x,y,r,back)
   patch(light,...Array.from({length:10},(_,k)=>[x+r*(k%2?.358:.897)*Math.sin(k*pi/5),y+r*(k%2?.358:.897)*Math.cos(k*pi/5)]))
  }
  const rescue=(x,y,col)=>{line(col,.045,[x,y],[x-.24,y]);patch(col,[x-.235,y+.051],[x-.32,y],[x-.235,y-.051]);txt('RESCUE',x-.126,y-.015,.041,noir,.19)}
  const warning=(x,y)=>{patch(red,[x,y+.059],[x-.076,y-.07],[x+.076,y-.07]);txt('DANGER',x,y-.042,.032,white,.099)}
  return {line,patch,disk,txt,flag,rescue,warning}
 }
 function petals({disk},x,y,r,col,center){
  for(let a=0;a<5;a++)disk(x+r*.59*Math.sin(a*1.25664),y+r*.59*Math.cos(a*1.25664),r*.43,col)
  disk(x,y,r*.296,center)
  for(let j=0;j<9;j++)disk(x+r*.26*Math.sin(j*.69813),y+r*.26*Math.cos(j*.69813),r*.047,col)
 }
 function bubbles({disk},x,y,r){
  for(let [k,c] of [[1,'#e8fcff'],[.944,'#559fb9'],[.663,'#73c2d9'],[.451,'#9bd8e1']])disk(x,y,r*k,c)
  disk(x-.245*r,y+.269*r,r*.184,white)
 }
 function triangle(mark,x,y,r){
  const {patch}=mark
  patch(white,[x-r,y-r*.54],[x,y+r],[x+r,y-r*.54])
  patch(noir,[x-r*.69,y-.12*r],[x,y+.93*r],[x+r*.43,y+.25*r],[x,y-.31*r])
  patch(red,[x+.13*r,y-.29*r],[x+r*.46,y+.18*r],[x+r*.931,y-.474*r])
 }
 function rose(mark,x,y,r){
  const {disk,patch}=mark
  disk(x,y,r,'#29374a')
  for(let k=0;k<6;k++){
   let u=k*pi/3
   patch(white,...[[u-0.44,.395],[u,.935],[u+.44,.395]].map(([a,q])=>[x+Math.sin(a)*r*q,y+Math.cos(a)*r*q]))
  }
  disk(x,y,r*.305,'#367ca5')
 }
 function editionBody(ctx,s){
  let mark=drawMark(ctx,s)
  const {line,patch,disk,txt,rescue,warning}=mark
  if(galm){
   patch('#98a7b8',[-.708,1.082],[-.252,1.317],[.357,.699],[.736,.639],[.934,.867],[.542,.955],[.207,1.353],[.164,1.697],[-.281,1.634])
   triangle(mark,-.887,-.027,.127)
   line(noir,.031,[-1.208,.487],[-1.173,.437],[-1.121,.45])
  }
  if(sky){
   function oval(col,x,y,w,h){ctx.beginPath();ctx.fillStyle=col;ctx.ellipse(x-.042,y+.055,w*.95,h*1.14,.12,0,Math.PI*2);ctx.fill()}
   oval(noir,-1.493,.106,.213,.367)
   oval('#37415b',-1.493,.106,.207,.355)
   patch('#37415b',[-1.562,.563],[-1.321,.436],[-1.376,.312])
   oval(white,-1.493,.097,.126,.269)
   oval('#171921',-1.542,.078,.094,.214)
  }
  if(carrier){
   patch(raz?'#101219':noir,[-1.747,1.583],[-1.694,.971],[-1.39,.651],[-.948,.599],[-.116,.749],[.343,1.58])
   const stripe=[[-.898,.651],[-.726,.286],[-.481,-.052],[-.137,-.43],[.159,-.594]]
   let shade=raz?'#af1e2c':'#e1b246'
   line(shade,.295,...stripe);line('#080e14',.197,...stripe)
   for(let n=0;n<4;n++){let x=-.841+.203*n,y=.522-.303*n;patch(shade,[x-.048,y-.017],[x-.073,y+.049],[x+.049,y-.008],[x,y-.021],[x-.021,y-.082])}
   txt('016',-1.197,-.077,.278,raz?'#d8dde1':noir,.532)
   for(let j=0;j<2;j++)line('#c0c3a1',.029,[-1.32+.197*j,-.173],[-1.15+.197*j,-.173])
   if(ward)rose(mark,-.711,.021,.201)
   warning(-.393,.61)
   line('#ad202b',.031,[.296,1.58],[.387,.96],[.613,.683],[.806,-1.576])
  }
  if(taiwan){
   patch('#525748',[-.593,-.166],[-.684,.153],[-.521,.505],[-.536,1.596],[.483,1.612],[1.059,1.202],[1.248,.74],[1.088,.213],[.904,-.047],[.073,-.169])
   patch('#c4c6be',[-1.323,-.401],[-1.322,1.583],[-.646,1.583],[-.561,.733],[-.718,.296],[-.659,-.039],[-.609,-.446])
   disk(-1.172,.238,.127,noir);disk(-1.172,.238,.11,'#d9dacf');disk(-1.204,.223,.059,noir)
   ctx.save();ctx.translate(0,.069);ctx.scale(1,1.178)
   patch('#8e1419',[-1.323,-.057],[-1.153,.022],[-.913,.004],[-.731,-.098],[-.554,-.304],[-.836,-.401],[-1.322,-.594])
   patch('#090f12',[-1.323,-.108],[-1.113,-.036],[-.873,-.08],[-.657,-.245],[-.863,-.352],[-1.326,-.518])
   for(let n=0;n<8;n++){
    let x=-1.321+.082*n,y=-.102+.053*Math.sin(n*.655),d=-.497+.031*n
    patch('#efefe8',[x,y],[x+.08,y+.017],[x+.105,y-.126+.009*n])
    patch('#efefe8',[x,d],[x+.066,d+.079],[x+.082,d+.026])
   }
   ctx.restore()
   for(let n=0;n<6;n++)for(let j=0;j<3;j++)disk(-.998+.049*n,.391+.049*j,.011,'#784748')
   line('#c78d40',.069,[.083,.357],[.364,.303],[.561,.32],[.614,.401])
   disk(.122,.423,.123,'#d29b43')
   disk(.052,.435,.024,noir)
   for(let j=0;j<4;j++)line('#403221',.017,[.126+.075*j,.391],[.18+.075*j,.302])
   patch('#7790a6',[.185,.37],[.382,.536],[.321,.389])
  }
  if(eagle&&serial){
   if(key==='60508'&&!paired){
    line(noir,.159,[-1.493,1.073],[-1.045,.735],[-.639,.792],[.226,1.45])
    line(white,.068,[-1.493,.891],[-1.043,.665],[-.649,.73],[.269,1.388])
    line(red,.046,[-1.493,.933],[-1.04,.691],[-.65,.742],[.261,1.398])
    petals(mark,-1.476,.198,.099,red,white)
   }else if(key==='60508'){
    patch(yellow,[-1.814,-.089],[-1.748,.353],[-1.09,.671],[-.593,.634],[.379,1.431],[-.676,.474],[-1.477,.151],[-.886,-1.584],[-1.191,-1.584],[-1.65,-.061])
    disk(-1.651,.204,.027,red)
   }else if(plum){
    for(let j=0;j<13;j++)petals(mark,-1.32+.213*j,-.837+.587*Math.sin(1.73*j),.114+.067*Math.sin(j*.999)**2,j%2?'#d52f49':white,j%2?white:red)
    petals(mark,.516,1.262,.415,white,red)
   }else if(key==='60511'){
    const stripe=[[-1.493,.827],[-.997,.661],[-.471,.693],[.227,1.009],[.672,1.566]]
    line('#d9bd6f',.211,...stripe);line('#151547',.187,...stripe);line(white,.062,...stripe)
   }
  }
  if(i===27&&demo){
   patch(blue,[-1.332,.976],[-.846,.578],[.136,.536],[.44,.683],[.88,1.03],[1.49,1.47],[1.49,1.61],[-1.332,1.616])
   line(red,.049,[-1.316,-.347],[-.54,-.398],[.867,-.623])
   line('#54697e',.015,[.396,1.57],[.396,-.041],[-.023,-.041],[-.023,-.33])
   warning(-.62,.368);warning(-.15,.36)
   disk(-.253,.022,.163,white);disk(-.253,.022,.143,red);rescue(-.832,-.578,yellow)
   txt('101',-.836,.026,.212,noir,.421)
  }
  if(swim){
   txt('01',-.754,.172,.393,white,.487);txt('REI HAZUMI',-.728,-.415,.122,white,.913)
   for(let a of [[-.258,.384,.123],[-1.091,.141,.078],[.432,-.568,.156],[.753,.541,.189]])bubbles(mark,...a)
   // Small, stylised portrait printed on the fuselage.
   disk(.241,.508,.313,white);disk(.241,.508,.294,'#422d33');disk(.221,.451,.223,'#f7d4bd')
   patch('#422d33',[.021,.588],[.05,.694],[.159,.708],[.379,.634],[.446,.52],[.233,.603],[.19,.538],[.083,.607])
   line(red,.019,[.005,.639],[.106,.759],[.244,.78],[.368,.727],[.487,.621])
   for(let x of [.126,.304]){disk(x,.481,.043,noir);disk(x-.011,.498,.014,white)}
   line(red,.017,[.185,.382],[.232,.355],[.269,.387])
  }
  if(phantom&&serial){
   if(blackP){
    line('#cfa672',.066,[-1.213,-.532],[-1.08,-.042],[-.68,.687],[-.483,.741])
    line('#e1bb82',.089,[.512,1.573],[.541,-1.578]);txt('Air Development Test Wing',-.244,.763,.082,white,.973)
   }
   if(sunbird){
    patch('#e33921',[-1.197,.132],[-.726,.61],[.436,.635],[1.09,.336],[.496,-.33],[.501,-1.513],[-.941,-1],[-1.192,-.175])
    patch(yellow,[-1.196,-.178],[-1.111,.174],[-.883,-.549],[-.732,-.825],[-1.13,-.702])
    patch(noir,[-1.163,.31],[-.829,.58],[-1.055,.071]);patch(white,[-1.11,.326],[-.912,.515],[-1.049,.221])
    txt('302sq F-4 Final Year 2019',.113,.787,.146,paired?'#e6bb70':noir,1.354)
   }
   if(recon){
    patch('#46533b',[-1.184,.54],[-.94,.744],[-.051,.889],[.612,.674],[.822,.225],[.167,-.166],[-.73,.065])
    patch('#202a29',[-1.102,-.696],[-.511,-.173],[.293,-.311],[.703,-1.12],[-.92,-1.521])
    line('#5c3131',.267,[.413,-1.581],[.779,1.588])
    for(let j=0;j<14;j++)for(let s of [-1,1])disk(.428+j*.026+s*.11,-1.423+j*.223,.021,'#dbb678')
   }
   if(finale){
    const linePts=Array.from({length:46},(_,j)=>{
     const x=-1.207+1.537*j/45
     return [x,section(x).alpha-.098]
    })
    line(blueP?white:noir,blueP?.311:.221,...linePts);line(noir,.215,...linePts);line(flash,.17,...linePts)
    for(let u=3;u<42;u+=5){const [x,y]=linePts[u];txt('★',x,y-.04,.094,noir)}
   }
   if(finale||recon){
    patch(noir,[-1.21,-.21],[-.791,-.253],[-1.189,-.693]);patch(white,[-1.19,-.24],[-.868,-.286],[-1.18,-.381])
    for(let j=0;j<5;j++)patch(noir,[-1.186+.059*j,-.329],[-1.15+.059*j,-.263],[-1.132+.059*j,-.339])
    patch(noir,[-1.195,.354],[-.984,.572],[-1.074,.373]);disk(-1.113,.391,.033,flash)
   }
   txt(serial,-1.047,sunbird?-.013:.054,.164,blackP?white:noir,.264)
  }
 }
 function editionFin(mark){
  const {line,patch,disk,txt}=mark
  if(galm||sky||carrier||taiwan){
   if(galm){
    if(cipher)patch(galmBlue,[.714,.021],[1.79,.909],[1.715,1.416],[.912,1.414])
    txt('VL',1.343,1.021,.108,cipher?white:noir)
    patch('#2b3040',[1.155,.598],[1.32,.777],[1.438,.741],[1.43,.592],[1.31,.612],[1.231,.529])
    patch('#c8272c',[1.126,.486],[1.308,.675],[1.412,.721],[1.357,.604],[1.386,.482],[1.306,.523])
    txt(serial,1.293,.161,.148,noir,.316)
   }else if(sky){
    txt('02-8999',1.268,.164,.126,noir,.643)
    line(noir,.008,[1.552,.319],[1.531,.672],[1.723,.698])
   }else if(carrier){
    patch(noir,[.618,-.088],[1.049,1.346],[1.675,1.353],[1.829,-.067])
    line(raz?red:yellow,.208,[.922,1.233],[1.812,1.233])
    txt(raz?'KT':'NZ',1.12,.23,.139,raz?'#c69a91':'#c6ac75')
    patch(raz?'#b74039':'#907440',[1.171,.851],[1.471,.851],[1.437,.607],[1.279,.519],[1.14,.626])
    patch(noir,[1.187,.825],[1.449,.825],[1.405,.621],[1.279,.554],[1.164,.649])
    patch('#dedede',[1.178,.724],[1.346,.781],[1.435,.742],[1.273,.711],[1.29,.645])
   }else{
    patch('#b5b8b0',[.391,.318],[1.011,1.416],[2,1.472],[1.733,.197])
    patch('#242d27',[.956,1.248],[1.82,1.383],[1.73,1.099],[1.507,.831],[1.521,1.078],[1.235,.952],[1.298,1.13],[1.001,1.07])
    txt('6820',1.16,.491,.205,noir,.507)
    petals(mark,1.282,.867,.092,'#40463b','#869280')
   }
   return
  }
  if(key==='60508'){
   if(!paired){
    patch(noir,[.632,0],[1.007,1.294],[1.76,1.294],[1.788,-.05])
    patch(red,[.913,.516],[1.023,1.244],[1.629,1.244])
    for(let j=0;j<6;j++)line(white,.015,[1.109+.072*j,1.112],[1.212,.791],[1.475,.434+.047*j])
    txt('60',1.263,.52,.19,white);txt('32-8943',1.241,.289,.104,white)
   }else{
    patch(noir,[.874,.253],[.868,.817],[1.65,1.062],[1.778,.333])
    for(let j=0;j<4;j++)line(yellow,.041,[.786+.167*j,.229],[1.547,.932])
    txt('60',1.281,.577,.233,white);txt('72-8960',1.278,.159,.107,noir)
   }
  }else if(plum){
   for(let j=0;j<8;j++)petals(mark,1.132+.114*(j%4),.339+.114*j,.096,j%2?red:white,j%2?white:red)
   line(white,.131,[.782,.201],[1.726,.201]);txt('32-8826',1.247,.153,.126,noir)
  }else if(key==='60511'){
   patch('#13143d',[.573,0],[.957,1.357],[1.733,1.324],[1.877,.007])
   line('#d8b561',.145,[1.351,.03],[1.351,1.253]);line('#c9cddc',.112,[1.356,.078],[1.356,1.233]);line('#d5b674',.145,[.872,.477],[1.73,.477])
   txt('60',1.151,.597,.188,'#dbc687');txt('ANNIVERSARY',1.249,.438,.072,noir);txt('52-8865',1.288,.207,.102,'#e1dbdc')
  }else if(key==='60510'){
   if(!paired){
    for(let j=0;j<11;j++)petals(mark,.903+.056*j+.108*Math.sin(1.777*j),.482+.066*j,.071,white,'#7394a7')
    txt('03-8509',1.149,.439,.096,noir);line(white,.082,[1.037,1.244],[1.829,1.244]);disk(1.297,.898,.052,red)
   }else{
    line(yellow,.098,[1.036,1.243],[1.831,1.243]);line(red,.048,[1.41,.382],[1.639,1.084])
    for(let j=0;j<4;j++)line(white,.011,[.722+.091*j,.53],[1.51,.974],[1.264,1.155],[.95,.493])
    txt('60',1.182,.706,.183,yellow);txt('ANNIVERSARY',1.188,.605,.063,white)
   }
  }else if(prototype||demo){
   if(demo)patch('#b6152c',[.123,.171],[1.123,1.408],[1.928,1.441],[1.818,.033])
   let c=eagle?'#2e3f5b':white
   if(blackP)line('#e2b874',.058,[.721,.363],[1.503,1.477])
   for(let j=0;j<6;j++)line(c,.012,[1.055,.436],[1.189+.082*j,1.051-.079*j])
   disk(1.394,1.012,.09,c);disk(1.394,1.012,.078,demo?blue:'#677a8e')
   txt('60',1.507,.572,.167,c);txt(blackP?'47-8336':eagle?'02-8801':'63-8101',1.205,.362,.092,c)
  }else if(swim){
   patch('#c91a2a',[.847,.806],[1.256,1.412],[1.899,1.324],[1.581,.51])
   line(white,.049,[.818,.866],[1.306,.641],[1.64,.531])
  }else if(sunbird){
   patch('#ea3723',[1.102,.816],[1.283,.919],[1.661,.872],[1.372,.673],[1.208,.782])
   for(let j=0;j<3;j++)line('#1279b8',.051,[1.327,.927],[1.608,1.082+.085*j])
   txt(paired?'77-8399':'07-8428',1.262,.539,.107,paired?white:noir)
  }else if(finale||recon){
   patch(noir,[.811,.503],[1.53,1.238],[1.809,.973],[1.756,.44],[1.163,.426])
   if(recon){
    disk(1.372,.857,.143,'#aa2721');disk(1.312,.866,.054,white)
    patch(yellow,[1.189,.779],[1.445,.749],[1.423,.692])
   }else{
    line(flash,.192,[1.676,.462],[1.751,1.297])
    txt('★',1.722,.808,.152,noir)
    line(blueP?'#6e869b':'#a3b2c6',.062,[.883,.479],[1.372,1.066],[1.593,.958])
    if(blueP){patch('#899cac',[1.007,.492],[1.53,1.121],[1.738,1.23],[1.34,.673]);disk(1.438,.821,.078,noir)}
   }
   txt(recon?'47-8433':blueP?'07-8436':'37-8315',1.101,.552,.102,white)
  }
 }
 function fuselageMap(s){
  return paint((c,Wd,H)=>{
   c.fillStyle=paintCode;c.fillRect(0,0,Wd,H);c.translate(Wd/2,H/2);c.scale(Wd/4.4,-H/pi)
   const {line,patch,disk,txt,flag,rescue,warning}=drawMark(c,s)
   let tip=eagle?-1.494:cat?-1.51:hornet?-1.355:phantom?-1.206:-1.323
   if(is(1,3,5,27)){
    c.fillStyle=galm?white:sky?paintCode:taiwan?'#6b6f63':swim?white:demo?noir:eagle&&prototype?'#adc2d0':eagle?'#687d97':phantom?'#090c14':i===27?'#c7dcea':'#465164';c.fillRect(-2.2,-2,2.2+tip,4)
   }
   if(eagle){
    if(!custom)patch('#9eaebd',[-1.49,.63],[-1,.67],[-.67,.5],[-.24,.6],[.2,.97],[.91,.88],[1.2,.54],[.48,-1.58],[-1.49,-1.58])
    txt(serial||'963',-1.199,-.11,.183,plum?white:noir,.283);line(noir,.046,[-1.32,-.19],[-1.076,-.19]);line('#f0d077',.02,[-1.312,-.19],[-1.084,-.19])
    if(!galm){disk(-.896,.012,.137,white);disk(-.896,.012,.126,red)};if(!sky)rescue(-1.024,.36,galm?noir:yellow)
    if(!sky)line(noir,.008,[-1.46,.096],[-1.46,.326],[-1.32,.326],[-1.32,.096],[-1.46,.096])
    if(!sky)for(let k=0;k<8;k++)line(noir,.022,[.012+.028*k,.59],[.012+.028*k,.85])
    if(!sky&&!galm)warning(-.91,.65)
   }
   if(cat&&!carrier){
    patch(noir,[-1.735,1.589],[-1.71,.989],[-1.579,.787],[-.71,.54],[-.31,.584],[.25,1.52],[.26,1.63],[-2,1.63])
    const band=[[-.07,1.62],[-.756,.71],[-.713,.14],[-.51,-.71],[-.393,-1.59]]
    line(yellow,.221,...band);line(noir,.165,...band)
    for(let j=0;j<6;j++){let x=-.755+.055*j,y=.61-.23*j;patch(yellow,[x-.052,y-.024],[x,y+.015],[x+.046,y-.052],[x-.008,y+.073])}
    txt('202',-1.146,.13,.303,noir,.596);flag(-.952,-.269,.155)
    for(let k=0;k<6;k++)disk(-1.42+.049*k,.617,.011,white)
   }
   if(hornet&&!angel){
    txt('300',-1.264,.528,.246,noir,.39);flag(-1.005,-.173,.136,'#c9cfdb',noir)
    txt('CAPT. MIKE BALDWIN',-.709,.659,.079,noir,.65);txt('VFA-192',-.009,.487,.139)
    line(noir,.081,[-1.489,.114],[-1.12,.11]);line(yellow,.031,[-1.483,.114],[-1.13,.11])
   }
   if(angel){
    patch(yellow,[-1.481,1.571],[-1.191,.887],[-.626,.614],[.07,.827],[.449,1.12],[.945,1.57],[-1.32,1.62])
    txt('Blue Angels',-.824,-.21,.139,yellow,.534);disk(-1.235,-.015,.122,yellow);disk(-1.235,-.015,.088,blue);txt('⚓',-1.235,-.072,.165,yellow,.131)
   }
   if(phantom&&!serial){
    line(red,.045,[.415,1.584],[.36,.59],[.499,.39],[.595,-1.571]);warning(-.972,.51);txt('432',-1.05,.123,.199,noir,.291)
    patch(red,[-1.13,.038],[-.741,.251],[-.77,-.255]);patch(white,[-1.041,.032],[-.787,.181],[-.809,-.19]);txt('JET INTAKE',-.909,-.033,.041,red,.213)
   }
   if(i===3&&!taiwan){
    patch('#121926',[-1.06,.18],[-.879,.324],[-.603,.395],[-.31,.312],[-.254,-.105],[-.694,.074])
    disk(-.861,.231,.034,white);line(red,.037,[-1.025,.16],[-.853,.134],[-.77,.174]);flag(.621,.171,.176,'#c3bd9f','#363f4f')
    rescue(-1.019,.516,'#beb699');line('#b9b499',.023,[-.364,.99],[-.251,-.416],[.913,-.446],[1.051,.531])
   }
   if(i===14){
    patch(blue,[-1.657,1.588],[-1.44,.913],[-.891,.196],[-.31,-.016],[-.856,-.149],[-1.22,.146],[-1.523,.551],[-1.823,1.583])
    patch(red,[-2.13,1.583],[-1.897,1.583],[-1.645,.416],[-1.409,-.138],[-1.716,-1.42],[-2.16,-1.581])
    txt('UNITED STATES AIR FORCE',.004,.427,.077,blue,1.001);flag(.614,.428,.081)
    for(let m=0;m<6;m++)for(let j=0;j<7;j++)line([red,blue,'#eeaa37'][(m+j)%3],.029,[-.829+j*.048,.431-.033*m],[-.79+j*.048,.431-.033*m])
   }
   if(i===27&&!swim&&!demo){
    patch('#4279a6',[-1.33,-.416],[-1.045,.038],[-.744,.041],[-.421,.321],[-.281,.342],[-.071,.63],[.358,.746],[.579,.493],[.892,.578],[1.34,.129],[1.502,-1.59],[-1.337,-1.58])
    disk(-.236,.013,.151,white);disk(-.236,.013,.136,red)
    txt(serial||'505',-.814,.027,.198,noir,.463);warning(-.47,.384);rescue(-.68,-.541,yellow)
    line(white,.022,[.391,1.58],[.391,-.031],[-.026,-.031],[-.026,-.414])
    line('#f8da8c',.042,[-.046,.065],[.234,.065])
   }
   if(serial&&!sky)editionBody(c,s)
   line('#17283b9c',.006,[tip,-1.57],[tip,1.58])
   if(sky)editionBody(c,s)
   if(!is(14,15)&&!sky)for(let x of [tip+.057,.393,1.222])for(let j=0;j<50;j++)disk(x,pi*(j/50-.5),.004,'#12223688')
  },1536,1024)
 }
 for(let s of sides){
  let car=mat(white,.12,angel?.18:.375);car.map=fuselageMap(s)
  const half=grid(p,car,168,48,(u,v)=>{
   let x=T.MathUtils.lerp(lines[0][0],lines.at(-1)[0],u),{y,h,w,alpha}=section(x),a=T.MathUtils.lerp(-pi/2,alpha,v)
   return [x,y+h*Math.sin(a),s*w*Math.cos(a),.5+x/4.4,.5+a/pi]
  },s<0)
  endRing(half,168*49,48)
 }
 // Framing follows the bubble itself, including the asymmetric rake of the windscreen.
 const edge=(t,a)=>{let {x,base,top,r}=section(bow+(stern-bow)*t);return [x,base+Math.sin(a)*(top-base),Math.cos(a)*r]}
 glass.color.set(sky?0x0c0d16:taiwan?0x8e9891:is(3,5)?(i===3&&!edition?0x161a24:0x263041):0x728695);glass.opacity=sky?.984:taiwan?.336:i===3?(edition?.812:.9):phantom&&serial?.42:phantom?.698:angel?.389:cat?.385:eagle?.47:i===27?.487:.414
 PART='canopy'
 grid(p,glass,76,40,(t,v)=>edge(t,v*pi))
 const edging=carrier?mat(noir):angel||swim||taiwan?finish:phantom&&serial||demo?mat(noir):mat(is(3,27)?0x2f3d53:cat?0xabb2b9:paintCode,.3)
 const arc=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))
 for(let s of sides){
  loop(p,edging,arc(40,t=>edge(t,s>0?0:pi)),.018)
  grid(p,0x242932,56,4,(t,v)=>{let {x,base,r}=section(bow+(stern-bow)*t);return [x,base*(1-v)+v*.06,s*r]},s<0)
 }
 box(p,0x242932,(bow+stern)*.5,.13,0,(stern-bow)*.659,.06,beam*1.593)
 for(let u of (eagle?[.244,.756]:cat?[.262,.776]:falcon?i===27?[.349,.743]:[.753]:hornet?[.306]:[.229,.56,.617])){
  loop(p,edging,arc(28,t=>edge(u+.057*Math.sin(pi*t),t*pi)),u===.56?.034:.021)
 }
 if(phantom)for(let v of [.36,.64])loop(p,edging,arc(12,t=>edge(t*.306,v*pi)),.013)
 PART=''
 const seat=[bow+(stern-bow)*(falcon?.533:hornet?.52:.484),peak-(falcon?.433:.401)]
 const dash=group(p,bow+.315,section(bow+.315).base-.041,0)
 if(!sky)ball(dash,0x202631,0,0,0,.295,.175,.3)
 for(let s of sides){onto(box(p,0x282e35,seat[0]+.209*(stern-bow)/(stern0-bow0),seat[1]-.377,s*.185*beam/beam0,.165,.539,.209*Math.sqrt(beam/beam0)),[0,-1,0],'stretch',.02,.35).rotation.z=-.19}  // seat sides stand on the cockpit floor
 if(!cat){
  let helmet=taiwan?0xcbd2d4:eagle?0x748398:i===3?0x575967:phantom?0x86848a:angel?0xf2aa11:i===14?0xb10820:i===27?0x9daec4:0xf6f3ed
  // A narrower fitted canopy takes a slightly smaller pilot, so the helmet stays under the glass.
  const crew=Math.min(1,.5+.5*beam/beam0)
  let person=aviator(p,seat[0],seat[1]-(1-crew)*.3,0,(i===27?.329:falcon?.302:hornet?.305:.291)*crew,helmet,0x121829,taiwan?0xd87539:0x454947)
  if(is(1,3,4,5,14,15,27)){
   let seamTone=is(1,3,4,5,27)?0x414757:i===14?0x670f20:0xc99119
   for(let side of sides){
    loop(person,seamTone,[[-.722,.485,.462*side],[-.499,.64,.606*side],[.111,.727,.702*side],[.47,.617,.681*side]],.015)
    if(is(1,4,14,15,27)){
     for(let k=0;k<3;k++)ball(person,seamTone,-.007+k*.117,.344,.942*side,.027)
     cyl(person,helmet,.002,-.116,side*1.024,.247,.047,'z')
    }
   }
  }
  if(i===3&&!taiwan)label(person,'★',-.05,.308,.975,.321,.321,'#e9d4a6')
  if(i===4)loop(person,0x151b27,[[-.5,.609,.636],[.006,.541,.854],[.357,.469,.813]],.025)
 }else{
  // The TH2 reference shows an empty tub and instrument coamings; they keep their place under the fitted canopy.
  const tx=x=>bow+(x-bow0)*(stern-bow)/(stern0-bow0),ty=y=>y+(peak-peak0)*.5,tz=beam/beam0,tl=(stern-bow)/(stern0-bow0)
  box(p,0x373940,tx(-.391),ty(.679),0,.225*tl,.566,.398*tz).rotation.z=-.22
  box(p,0x272b32,tx(-.5),ty(.723),0,.142*tl,.439,.372*tz)
  for(let s of sides){
   box(p,0x202632,tx(-.719),ty(.488),s*.351*tz,.427*tl,.063,.111).rotation.z=.243
   for(let j=0;j<5;j++)cyl(p,S,tx(-.876+.077*j),ty(.493+.019*j),s*.35*tz,.027,.028)
  }
  let panel=group(p,tx(-1.085),ty(.737),.069*tz);panel.rotation.y=-.744;panel.rotation.z=-.065
  onto(box(panel,B,0,0,0,.025,.196,.251),[0,-1,0],'stretch',.03,.3)  // the panel stands on the coaming below it
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)cyl(panel,0x5eb4dd,-.015,k*.053-.054,(j-1.5)*.052,.018,.019,'x')
 }
 // Scaled UV coordinates keep the markings attached to the wings and fins.
 function sheet(parent,shape,depth,vertical,style,side=1){
  const m=mat(white,.12,angel?.21:.41),plate=poly(parent,m,shape,depth,vertical)
  let uv=plate.geometry.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+1.57)/4.0,(uv.getY(j)+.2)/3)
  m.map=paint((ctx,w,h)=>{ctx.fillStyle=paintCode;ctx.fillRect(0,0,w,h);ctx.translate(w*1.57/4,h*2.8/3);ctx.scale(w/4,-h/3);style(drawMark(ctx,side))},1024,768)
  return plate
 }
 function fin(s){
  let f=part(group(p,0,phantom?.289:falcon?.302:cat?.258:eagle?.284:.242,s*(eagle?.782:cat?.756:hornet?.695:0)),'fin')
  f.rotation.x=s*(hornet?.315:cat?.064:.008)
  const shape=eagle?[[.773,0],[1.024,1.249],[1.59,1.249],[1.767,0]]
   :cat?[[.612,0],[1.12,1.236],[1.537,1.236],[1.681,0]]
   :hornet?[[.493,0],[1.182,1.078],[1.706,1.078],[1.595,0]]
   :phantom?[[.496,.267],[1.39,1.368],[1.807,1.501],[1.731,.179],[1.39,.163]]
   :[[.596,.287],[.815,.699],[1.202,1.287],[1.822,1.287],[1.822,1.216],[1.76,1.216],[1.521,.407],[1.572,.067]]
  const finArt=({line,patch,disk,txt,flag},inner=false)=>{
   if(inner&&twin){
    if(cipher)patch(galmBlue,[.892,1.187],[1.653,1.198],[1.663,1.334],[.902,1.391])
    if(cat||hornet)line(raz?red:angel?yellow:cat?yellow:noir,.21,[.971,cat?1.219:1.066],[1.784,cat?1.219:1.066])
    return
   }
   if(serial&&key!=='60518')return editionFin({line,patch,disk,txt,flag})
   let end=shape[shape.length-2],top=shape[2]
   if(eagle){
    txt('72-8963',1.275,.208,.114,noir,.621);disk(1.27,.785,.113,'#a1312d');disk(1.27,.781,.093,white);txt('♞',1.271,.7,.192,noir)
    line('#233347',.009,[1.467,1.185],[1.523,.334],[1.716,.373])
   }else if(cat){
    patch(noir,[.716,-.016],[1.238,1.288],[1.92,1.349],[1.9,-.066])
    line(yellow,.181,[.892,1.235],[1.8,1.235]);txt('☠',1.285,.614,.355,white,.305)
    txt('AJ',1.143,.304,.25,yellow,.296);txt('202',1.37,1.006,.081,yellow)
   }else if(hornet){
    line(angel?yellow:noir,.279,[.873,1.083],[1.881,1.083])
    if(angel){line(yellow,.054,[1.142,.324],[1.435,.768])}
    else{txt('300',1.414,.978,.113,'#dedfe1',.324);txt('NF',1.422,.435,.423,noir,.221);disk(1.048,.325,.148,'#daa11b');txt('♞',1.048,.247,.201,blue)}
   }else if(phantom){
    line(noir,.284,[.887,.376],[1.325,1.067],[1.736,1.316]);line('#113b67',.237,[.919,.389],[1.343,1.055],[1.755,1.315])
    patch(red,[.933,.491],[1.498,.868],[1.684,.8],[1.309,.752]);line(yellow,.034,[1.03,.768],[1.492,1.295])
    txt('07-8432',1.324,.433,.137,noir,.622)
   }else if(i===27){
    patch('#487caa',[.259,.369],[1.209,1.348],[1.952,1.342],[1.715,.314],[1.345,.344],[1.635,1.16],[1.27,1.16],[1.01,.669])
    txt('03-8505',1.131,.493,.093,noir,.553);patch(noir,[1.151,.905],[1.235,1.073],[1.388,.924],[1.349,.754],[1.218,.838]);patch('#16b6d2',[1.169,.903],[1.248,1.042],[1.371,.925],[1.329,.795],[1.257,.877]);line(noir,.012,[1.209,.879],[1.338,.886],[1.238,.972],[1.317,.936])
   }else if(i===3){
    patch('#a7aeb9',[.291,.389],[1.125,1.313],[2,1.412],[1.617,.303])
    line('#222d6b',.175,[.897,1.273],[1.9,1.273]);txt('WP',1.287,.758,.299,noir,.379);txt('AF 486',1.163,.561,.175,noir,.588);txt('80    PACAF',1.164,.477,.084,noir,.561)
    disk(1.417,1.083,.086,yellow);disk(1.419,1.09,.073,blue)
   }else{
    patch(red,[.275,.226],[1.221,1.409],[1.979,1.457],[1.98,1.213],[1.381,1.177],[.918,.331])
    for(let k=0;k<4;k++)disk(1.067+k*.141,.525+.17*k,.188,white)
    for(let k=0;k<5;k++)for(let j=0;j<3;j++)txt('★',.927+.096*k+.175*j,.457+.146*k,.088,blue)
    disk(1.292,.777,.094,blue);disk(1.292,.777,.068,red);txt('★',1.292,.734,.091,white)
   }
   line('#111a293f',.006,[top[0]-.112,top[1]],[end[0]-.11,end[1]])
  }
  sheet(f,shape,.044,true,finArt,s)
  const innerShape=new T.Shape(shape.map(pt=>new T.Vector2(...pt)))
  const inner=new T.ShapeGeometry(innerShape)
  let uv=inner.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(uv.getX(j)+1.57)/4,(uv.getY(j)+.2)/3)
  const back=mat(white,.115,.39)
  back.side=s===1?T.BackSide:T.FrontSide;back.polygonOffset=true;back.polygonOffsetUnits=-2
  back.map=paint((ctx,w,h)=>{ctx.fillStyle=cat?noir:paintCode;ctx.fillRect(0,0,w,h);ctx.translate(w*1.57/4,h*2.8/3);ctx.scale(w/4,-h/3);finArt(drawMark(ctx,-s),true)},768,576)
  onto(mesh(f,inner,back,0,0,-s*.044),[0,0,s],'skin',-.0015,.06)   // the inner face's paint lies on the crowned fin
  if(eagle)cyl(f,cipher?galmBlue:finish,1.285,1.245,0,.043,.642,'x')
 }
 function nozzle(z,y,r){
  let g=part(group(p,1.565,y,z),'nozzle'),bronze=mat(0x47464b,.75,.4)
  cyl(g,bronze,-.052,0,0,r*1.152,.499,'x',r*.902)
  cyl(g,0x090b10,.21,0,0,r*.855,.042,'x')
  for(let j=0;j<16;j++){let a=group(g);a.rotation.x=pi*j/8;rod(a,0x605b5b,[-.265,r*1.144,0],[.198,r*.903,0],.009)}
 }
 if(i===27){
  box(p,demo?red:finish,1.542,.636,0,.556,.146,.137)
  box(p,demo?white:finish,1.542,.566,0,.556,.051,.137)
  box(p,demo?blue:finish,1.542,.516,0,.556,.05,.137)
 }
 if(falcon)nozzle(0,.094,.444)
 // The Phantom kit carries the stabilators high on a raised spine
 // between the jet pipes, directly beneath the rudder.
 if(phantom)hull(p,finish,[[.813,.156,.215,.699],[1.105,.218,.234,.771],[1.498,.227,.178,.787],[1.72,.173,.121,.812],[1.846,.022,.029,.858]])
 if(!twin)fin(1)
 const point=lines[0]
 ball(p,hornet&&!angel?0xd9b991:finish,point[0],point[1],0,hornet?.048:.026,hornet?.059:.026,hornet?.066:.026)
 if(!is(1,4,15)){
  cyl(p,steel,point[0]-(falcon?.139:.081),point[1],0,.006,falcon?.283:.164,'x',.019)
  if(i===14)cyl(p,red,point[0]-.097,point[1],0,.012,.22,'x',.059)
  if(cat||phantom){ball(p,cat?finish:dark,-1.29,-.6,0,.151,.128,.116);cyl(p,dark,-1.38,-.653,0,.064,.117,'x')}
 }
 // A rounded-rectangle intake loft. Each section gives the longitudinal
 // station, centre, half height & half width, followed by lip rake.
 // Intake lip station: fore-aft shift, height shift, rake and mouth height from the part fit.
 function inletK(st){
  const s=st.map(r=>r.slice()),dx=K('inX',0),dy=K('inY',0)
  s[0][0]+=dx;s[0][1]+=dy;s[0][5]=K('inRake',s[0][5]);s[0][3]*=K('inH',1);s[0][4]*=K('inW',1)
  s[1][0]+=dx*.5;s[1][1]+=dy*.5
  return s
 }
 function inlet(parent,stations,exponent=2,col=finish){
  function surface(u,v){
   let j=u*(stations.length-1),k=Math.min(stations.length-2,Math.floor(j)),t=j-k
   let [x,y,z,h,w,r]=stations[k].map((a,b)=>a*(1-t)+stations[k+1][b]*t)
   let power=q=>Math.sign(q)*Math.pow(Math.abs(q),2/exponent)
   let y1=power(Math.sin(v*pi*2)),z1=power(Math.cos(v*pi*2))
   return [x+r*y1,y+y1*h,z+w*z1]
  }
  let duct
  const decorated=plum||sunbird||recon||finale||blackP,segments=decorated?72:56
  if(decorated){
   const surfacePaint=mat(white,.14,blackP?.25:.404)
   surfacePaint.map=paint((ctx,w,h)=>{
    ctx.fillStyle=paintCode;ctx.fillRect(0,0,w,h)
    ctx.translate(w*.39,h*.5);ctx.scale(w/2.7,-h/1.32)
    const mk=drawMark(ctx,parent.scale.z),{patch,disk,line,txt}=mk
    if(plum){
     patch('#87a5be',[-.887,.224],[-.33,.12],[.091,.271],[.381,.103],[.559,.12],[.711,-.135],[.538,-.24],[.11,.07],[-.188,-.231],[-.466,.1])
     petals(mk,-.302,-.054,.207,'#f7e1de',red)
     for(let j=0;j<6;j++)petals(mk,.111+.176*j,-.083+.178*Math.sin(j*2),.092,red,white)
    }
    if(sunbird){
     patch('#e23722',[-.889,.513],[-.327,.467],[.327,.42],[.579,.297],[.489,-.09],[.326,-.451],[-.889,-.685])
     for(let j=0;j<4;j++){let x=.391+j*.118,y=.179*Math.sin(1.87*j);patch('#db3121',[x,y],[x+.149,y+.093],[x+.288,y+.109],[x+.138,y+.038])}
    }
    if(recon){
     patch('#425238',[-.799,.172],[.023,.168],[.42,.306],[.582,.129],[.787,-.119],[1.021,.352],[1.692,.51],[1.315,-.579],[-.03,-.558])
     patch('#1f2726',[-.732,.23],[-.672,-.183],[-.202,-.439],[.411,-.221],[.774,-.289],[.814,.131],[.537,.286],[.153,.258])
     line('#62312e',.312,[.023,-.513],[.704,.573])
     for(let j=0;j<19;j++)for(let side of [-1,1])disk(.076+j*.03+side*.142,-.42+j*.047,.018,'#e3b563')
    }
    if(blackP){line('#d9a378',.078,[.061,-.507],[.081,.532]);line(red,.029,[.146,-.516],[.163,.495])}
    if(blackP||finale)txt(blackP?'60th Anniversary':blueP?'Phantom Forever':'Go for it!! 301sq',-.069,.207,.126,blackP?white:blueP?blue:noir,.987)
    if(finale)line('#edcb79',.027,[-.097,-.218],[.076,-.211])
    if(recon){
     ctx.save();ctx.translate(.345,.008);ctx.rotate(1.019);txt('1961 ★ 2020',0,-.057,.137,'#dfb870',.889);ctx.restore()
    }
   },1024,512)
   duct=grid(parent,surfacePaint,stations.length*7,segments,(u,v)=>{let [x,y,z]=surface(u,v);return [x,y,z,.39+x/2.7,.5+y/1.32]})
  }else duct=grid(parent,col,stations.length*5,segments,surface)
  endRing(duct,duct.geometry.attributes.position.count-segments-1,segments)
  const [x,y,z]=stations[0]
  PART='intake'
  grid(parent,0x10151d,5,56,(u,v)=>{let [a,b,d]=surface(0,v);return [a+.118*u,y+(b-y)*(1-u),z+(d-z)*(1-u)]},true)
  PART=''
  loop(parent,col,arc(64,v=>surface(0,v)),.021)
 }
 if(falcon){
  let scoop=mat(taiwan||swim||demo?paintCode:i===14?white:i===27?'#38688f':'#6e778c',.16,.36)
  inlet(p,[[-1.109,-.653,0,.134,.455,-.083],[-.84,-.696,0,.221,.501,-.039],[-.196,-.643,0,.272,.559,0],[.451,-.508,0,.233,.465,0],[1.104,-.226,0,.175,.341,0]],2.45,scoop)
  if(i===14){
   for(let z of sides){
    let patch=group(p,.046,-.723,z*.52)
    patch.rotation.x=z*.165
    poly(patch,blue,[[-.291,-.022],[.221,.098],[.573,.258],[.428,-.019],[-.311,-.123]],.002,true)
   }
  }
  if(i===14)label(p,'1',-.744,-.742,.51,.082,.111,blue)
 }
 function missile(g,x,y,z,r,long,tipColor,length=1){
  let bodyColor=angel?yellow:eagle||hornet||i===27?finish:W
  let m=group(g,x,y,z);m.scale.setScalar(length)
  cyl(m,bodyColor,.041,0,0,r,long-.114,'x')
  cyl(m,tipColor,-long/2+.06,0,0,r*.78,.144,'x',r)
  ball(m,tipColor,-long/2-.017,0,0,r*.72,r*.779,r*.779)
  for(let k=0;k<4;k++){
   let b=group(m);b.rotation.x=k*pi/2
   let u=-long/2+.102,v=long/2-.172
   poly(b,tipColor,[[u,.033],[u+.081,r*1.63],[u+.102,r*1.63],[u+.127,.033]],.001,true)
   poly(b,bodyColor,[[v-.081,.035],[v,r*2.113],[v+.099,r*2.113],[v+.106,.035]],.001,true)
  }
 }
 for(let s of sides){
  let g=group(p);g.scale.z=s
  if(twin)fin(s)
  if(!falcon)nozzle(s*(cat?.572:eagle?.591:.459),phantom?-.165:.069,cat?.317:eagle?.347:.332)
  if(eagle){
   inlet(g,inletK([[-.741,-.068,.942,.458,.205,-.174],[-.296,-.065,.928,.452,.234,-.056],[.38,-.029,.853,.414,.261,0],[1.017,.033,.719,.361,.257,0],[1.441,.062,.579,.34,.332,0]]),8.5)
   if(!sky)for(let k=0;k<5;k++)onto(rod(g,dark,[-.812+K('inX',0)+.045*k,.396,.854],[-.791+K('inX',0)+.045*k,.396,1.095],.005),[0,-1,0],'move',.004)
  }else if(cat){
   inlet(g,inletK([[-.328,-.148,.966,.267,.259,-.117],[.376,-.097,.832,.274,.301,0],[1.142,.037,.641,.302,.287,0],[1.43,.066,.585,.296,.281,0]]),7)
   let splitter=poly(g,finish,[[-.339,.199],[-.053,-.153],[.174,-.011],[.259,.296]],.039,true);splitter.position.z=1.079
   // the intake warning triangle is a printed red outline on the splitter, so it is painted into the splitter skin
   paintOn(splitter,[-.37,-.18,.29,.33],(c,ink)=>{c.strokeStyle=ink(red);c.lineWidth=.019;c.lineJoin='round';c.beginPath();c.moveTo(-.327,.191);c.lineTo(-.043,-.123);c.lineTo(.119,.201);c.closePath();c.stroke()})
   label(g,'DANGER',-.194,.089,1.131,.189,.053,red)
  }else if(hornet){
   inlet(g,inletK([[-.359,-.217,.83,.287,.203,.009],[-.021,-.227,.811,.328,.228,0],[.682,-.113,.728,.335,.223,0],[1.368,.008,.487,.337,.32,0]]),2.28)
   hull(g,finish,[[-1.166,.009,.01,.074],[-.725,.101,.214,.141],[.018,.222,.363,.213],[.868,.231,.317,.23],[1.37,.138,.252,.177],[1.559,.021,.118,.109]]).position.z=.677
   if(angel){
    for(let u of [-.297,-.198])onto(rod(g,yellow,[u-.027,.134,1.028],[u,.317,.994],.008),[0,0,-1],'move',.004)
    label(g,'U.S.NAVY',.273,-.189,1.053,.749,.16,yellow)
   }else{
    label(g,'DAMBUSTERS',.638,-.123,.992,.585,.096,noir)
    rod(g,0x242b3a,[-.667,.284,.686],[.014,.446,.791],.024)
   }
  }else if(phantom){
   let panels=sunbird?mat('#dd3f21'):finish
   inlet(g,inletK([[-.806,-.074,.925,.461,.173,-.036],[-.239,-.069,.927,.462,.216,0],[.381,-.012,.878,.477,.225,0],[.735,-.041,.687,.415,.281,0],[1.026,-.104,.485,.381,.335,0]]),4.71,panels)
   box(g,panels,-.691,-.099,.745,.303,.87,.041).rotation.z=.076
   {const roundel=onto(group(g),[0,0,-1],'move',.0015);for(let [col,r,z] of [[W,.239,1.149],[R,.205,1.152]])cyl(roundel,col,-.278,-.031,z,r,.008,'z')}
   if(serial){
    if(blueP)for(let v=0;v<4;v++)for(let u=0;u<2;u++)diskInsignia(g,-.788+.091*u,-.281+.166*v,.776)
    function diskInsignia(parent,x,y,z){onto(cyl(parent,B,x,y,z,.031,.003,'z'),[0,0,-1],'skin',-.001,.06)}  // printed dots: bedded on the skin
   }
   if(!sunbird)loop(g,red,[[.136,-.441,1.002],[.136,-.291,1.107],[.136,.072,1.129],[.136,.371,1.113],[.136,.46,.938],[.219,.477,.784]],.017)
  }
  // Chord, sweep and height differ between all five airframe families.
  const span=cat?2.489:eagle?2.056:falcon?1.959:hornet?1.857:1.949
  const wing=eagle?[[-.421,.477],[.204,1.968],[.388,span],[.976,span],[1.064,1.883],[1.31,1.741],[1.213,.481]]
   :cat?[[.007,.656],[.696,span],[1.024,span],[1.162,1.24],[1.218,.59]]
   :falcon?[[-.578,.445],[.018,span],[.541,span],[.752,.452]]
   :hornet?[[-.297,.571],[.108,span],[.643,span],[.821,.51]]
   :[[-.702,.547],[.145,span],[.532,span],[.741,.513]]
  let wingGroup=part(group(g,0,eagle?.341:cat?.197:falcon?-.083:hornet?.073:-.439,0),'wing')
  if(phantom)wingGroup.rotation.x=-.091
  sheet(wingGroup,wing,.016,false,({line,patch,disk,txt,flag})=>{
   if(carrier){
    txt('016',.818,2.043,.157,raz?white:noir)
    if(ward)rose({patch,disk},.856,1.689,.128)
    line('#11182477',.007,[.774,1.376],[.947,span])
   }else if(galm){
    if(cipher||s<0)patch(cipher?galmBlue:galmRed,[-.39,1.182],[1.499,1.437],[1.556,2.351],[-.438,2.192])
    triangle({patch},.527,1.737,.172)
    line('#132035',.009,[.298,1.946],[.877,1.953],[1.019,1.398])
   }else if(taiwan){
    disk(.27,1.439,.145,'#a7ada8');disk(.27,1.439,.051,white)
    for(let j=0;j<12;j++)disk(.27+.081*Math.sin(pi*j/6),1.439+.081*Math.cos(pi*j/6),.012,white)
   }else if(cat){
    flag(.899,1.742,.124);txt('202',.793,2.039,.125)
    line(noir,.008,[1.06,1.104],[.984,span]);line(noir,.009,[.593,1.841],[1.151,1.841])
   }else if(eagle){
    if(plum)petals({disk},.612,1.112,.191,white,red)
    if(!custom)patch('#acb9c8',[-.343,.961],[.026,1.392],[.521,1.598],[.839,1.674],[.699,1.923],[.782,2.22],[.181,2.229])
    line('#2d405c',.008,[1.085,1.01],[.873,1.923],[.286,1.935]);if(!serial)txt('72-8963',.937,1.189,.113)
    disk(.508,1.698,.158,white);disk(.508,1.698,.143,red)
   }else if(phantom){
    if(finale){
     patch(noir,[-.828,.511],[.247,2.298],[.872,2.272],[.912,.542])
     patch(flash,[-.139,1.18],[.514,1.463],[.198,1.317],[.76,1.234])
     patch(flash,[.061,1.693],[.337,1.556],[.632,1.812],[.26,1.775])
     if(blueP)txt('1971–2020',.269,1.324,.074,white,.509)
     else for(let j=0;j<3;j++)txt('★',.149+.138*j,1.691,.065,blue)
    }
    if(blackP)line('#cc9468',.041,[-.106,1.643],[.807,1.36])
    if(recon)patch('#626039',[-.24,1.24],[.375,1.5],[.588,1.801],[.687,1.43])
    if(sunbird)line('#1863a0',.114,[-.182,1.683],[.867,1.458])
    disk(.311,1.514,.18,white);disk(.311,1.514,.163,red);line('#141d2e',.013,[.099,1.843],[.593,1.843]);line(yellow,.041,[.142,1.932],[.376,1.932])
   }else if(swim){
    line(white,.289,[-.297,1.737],[.69,1.737])
    txt('REI HAZUMI',.261,1.691,.091,blue,.509);bubbles({disk},.291,1.342,.138)
   }else if(demo){
    line(red,.202,[-.099,1.843],[.661,1.843]);disk(.196,1.354,.135,red)
   }else if(i===27){
    patch('#4376a2',[-.313,.72],[.156,1.414],[.551,1.395],[.804,.622])
    line(white,.019,[-.132,.717],[.031,1.756],[.431,1.756],[.497,.633])
    disk(.196,1.354,.159,white);disk(.196,1.354,.145,red)
   }else if(i===14){
    flag(.132,1.177,.123)
    for(let k=0;k<2;k++)line(k?blue:red,.093,[-.481,span-.136-k*.199],[1.37,span-.136-k*.199])
   }else if(!angel){flag(.289,1.334,.132,i===3?'#cbc5ad':'#627890',i===3?'#394252':'#53697f');if(hornet)txt('300',.529,1.348,.124)}
   line('#29354091',.009,[wing.at(-1)[0]-.096,.774],[wing[2][0]-.098,span])
  })
  if(cat){
   if(ward)label(g,'OMDF',.444,-.112,1.152,.522,.138,noir)
   poly(g,finish,[[-.573,.47],[-.493,1.262],[.393,1.391],[.887,.721]],.077).position.y=.152
   if(!carrier)rod(g,red,[.17,.557,.683],[1.042,.321,.716],.013)
  }
  if(falcon){
   let strake=poly(g,finish,[[-1.221,.482],[-.187,.921],[.491,.585]],.031);strake.position.y=-.062
   for(let k=0;k<4;k++)rod(g,dark,[-.917+k*.037,.056,.637],[-.917+k*.037,.174,.636],.006)
   let finlet=group(g,.769,-.487,.357);finlet.rotation.x=-.371
   poly(finlet,demo?red:i===14?blue:finish,[[-.427,.155],[-.231,-.047],[.391,-.473],[.587,-.277],[.23,.213]],.011,true)
  }
  // Planforms in fuselage coordinates. Start on the aft fairing, then
  // follow the exhaust sidewall out to the free trailing edge.
  const plan=eagle?[[.998,.715],[1.528,1.49],[1.852,1.422],[1.923,.989],[1.41,.892]]
   :cat?[[1.122,.714],[1.615,1.493],[1.961,1.425],[1.928,.949],[1.44,.862]]
   :hornet?[[.918,.603],[1.519,1.39],[1.807,1.281],[1.782,.806],[1.364,.749]]
   :phantom?[[1.059,.124],[1.544,1.292],[1.858,1.222],[1.676,.064]]
   :i===27?[[.934,.325],[1.5,1.463],[1.903,1.404],[1.846,.55],[1.448,.424]]
   :[[.906,.32],[1.456,1.421],[1.806,1.384],[1.891,1.227],[1.821,.504],[1.391,.429]]
  const stab=part(group(g,0,phantom?.922:falcon?-.08:cat?-.024:hornet?-.048:.063,0),'htail')
  stab.rotation.x=phantom?.323:cat?.044:falcon?.035:0
  const stabilator=sheet(stab,plan,.018,false,({line})=>{
   if(i===14){line(red,.084,[1.211,1.37],[1.917,1.331]);line(blue,.079,[1.211,1.22],[1.917,1.19])}
   if(demo)line(red,.193,[1.19,1.297],[1.858,1.297])
   if(swim)line(white,.161,[1.19,1.297],[1.858,1.297])
   if(phantom&&serial)line(finale?flash:recon?'#686c40':blackP?noir:'#1a4a8d',.188,[1.172,1.272],[1.877,1.038])
   if(cipher)line(galmBlue,.591,[1.026,1.08],[1.841,1.142])
   if(angel)line(yellow,.127,[1.237,1.318],[1.93,1.173])
   const hinge=([x,z],[u,v])=>[x*.29+u*.71,z*.29+v*.71]
   line('#1829367b',.009,hinge(plan[0],phantom?plan.at(-1):plan.at(-2)),hinge(plan[1],plan[2]))
  })
  if(phantom){
   // Work in the panel plane before anhedral. Keep the root midpoint
   // fixed and carry each edition’s tip stripe and hinge with the panel.
   const x=(plan[0][0]+plan[3][0])/2,z=(plan[0][1]+plan[3][1])/2
   stabilator.geometry.translate(-x,-z,0).scale(.82,.78,1).translate(x,z,0)
  }
  if(sky){ /* The 999 aircraft is displayed with clean wings. */ }else if(eagle){
   const wx=K('wingX',0)  // the pylon hangs from the wing, which the part fit moved
   onto(box(g,finish,.093+wx,.135,1.382,.456,.32,.075),[0,1,0],'stretch',.008)
   for(let z of [1.283,1.49])missile(g,.093+wx,.013,z,.067,.923,0x26272c)
  }else if(cat){
   box(g,finish,.062,-.059,1.331,.291,.404,.061)
   missile(g,-.121,-.29,1.335,.063,.667,W)
   missile(g,-.064,-.036,1.471,.048,.606,W)
  }else if(phantom&&serial){
   box(g,finish,.493,-.996,1.083,.396,.21,.027).rotation.z=.115
  }else if(phantom){
   box(g,finish,.077,-.432,1.386,.353,.312,.077)
   missile(g,-.174,-.607,1.39,.082,1.297,0x8e9fb3)
  }else if(swim||demo){
   box(g,finish,.291,wingGroup.position.y,span,.644,.069,.065)
  }else if(i!==14){
   missile(g,.169,wingGroup.position.y,span+.042,.08,.953,angel?yellow:i===27?0x386590:B)
  }
  let gx=cat?.092:phantom?.436:.381,gz=eagle?.84:phantom?.993:.874,r=eagle?.216:cat?.183:.207
  let hub=-1.36+sink+r
  tire(g,gx,hub,gz,r,.137,0xe5e6e5)
  rod(g,steel,[gx,hub,gz],[gx-.151,-.406,gz-.373],.042)
  rod(g,W,[gx-.141,-.471,gz-.341],[gx-.074,hub+.267,gz-.145],.059)
  rod(g,W,[gx-.011,hub+.03,gz-.07],[gx+.304,-.393,gz-.374],.027)
  cyl(g,W,gx,hub,gz-.078,.051,.207,'z')
 }
 let forkX=falcon?-.572:hornet?-1.114:eagle?-1.143:-1.159,radiusN=cat?.143:hornet?.168:.148,thick=is(2,4,5,15)
 const hubY=-1.36+sink+radiusN
 for(let s of (thick?sides:[0]))tire(p,forkX,hubY,.089*s,radiusN,thick?.098:.116)
 cyl(p,W,forkX,hubY+.006,0,.031,.217,'z')
 rod(p,steel,[forkX+.037,hubY+.023,0],[forkX+.111,-.279,0],.035)
 rod(p,W,[forkX+.098,-.522,0],[forkX+.057,hubY+.225,0],.046)
 rod(p,W,[forkX+.049,hubY+.19,0],[forkX+.421,-.324,0],.025)
 if(hornet)box(p,W,forkX-.148,hubY+.165,0,.391,.024,.051).rotation.z=-.317
 for(let ob of p.children)ob.position.y-=sink
 return p
}
