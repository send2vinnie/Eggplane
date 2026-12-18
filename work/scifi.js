// Hasegawa's compressed fighter-mode airframes.
if(is(65789,65791,65796,65825,65847,65863,65872,65876,65899)){
 const yf=is(65796,65825,65872),fold=is(65825),max=is(65876),miria=max&&edition=='65876b',strike=is(65791,65863),boost=strike||is(65899),red=0xc8142e,black=0x14151b,white=0xe6e7e6,cream=0xf0d7b2,blue=0x1857a8,raw=yf?cream:max?miria?red:blue:white,accent=max?white:boost?0xfebd25:red,grey=mat(0x5a5350,.62,.39),gun=mat(0x39393e,.63,.36),pack=mat(is(65899)?0x506b78:0x3b515d,.38,.36)
 const tiny=(g,c,path,d,vertical=false,th=.001,bed=true)=>{
  let sh=new T.Shape(path.map(q=>new T.Vector2(...q))),geo=new T.ExtrudeGeometry(sh,{depth:th,bevelEnabled:false});geo.translate(0,0,-th/2)
  let m=mesh(g,geo,c,0,vertical?0:d,vertical?d:0);if(!vertical)m.rotation.x=pi/2
  // painted on, so it lies on the skin under it; a crest or hatch that settles as a whole carries its own
  let held=false;for(let o=g;o;o=o.parent)if(o.userData.settle)held=true
  if(!held&&bed){const k=-(Math.sign(d)||1);onto(m,vertical?[0,0,k]:[0,k,0],'skin',-.001,.06)}
  return m
 }
 function oct(g,c,x,y,z,w,h,l,b=.06){
  let m=poly(g,c,[[-w/2+b,-h/2],[w/2-b,-h/2],[w/2,-h/2+b],[w/2,h/2-b],[w/2-b,h/2],[-w/2+b,h/2],[-w/2,h/2-b],[-w/2,-h/2+b]],l,true)
  m.rotation.y=pi/2;m.position.set(x,y,z);return m
 }
 function crest(g,x,y,z,r,top=false){
  let a=onto(group(g,x,y,z),top?[0,-1,0]:[0,0,-1],'skin',-.001,.06);if(top)a.rotation.x=-pi/2
  cyl(a,red,0,0,0,r,.003,'z')
  tiny(a,white,[[-.92*r,-.36*r],[-.59*r,-.16*r],[0,.9*r],[.59*r,-.16*r],[.92*r,-.36*r],[.38*r,-.42*r],[0,-.84*r],[-.4*r,-.42*r]],.002,true)
  tiny(a,black,[[0,.85*r],[0,-.77*r],[-.04*r,-.69*r]],.003,true)
  return a
 }
 let shell=mat(W,.28,.36)
 shell.map=paint((c,w,h)=>{
  c.fillStyle='#'+raw.toString(16);c.fillRect(0,0,w,h)
  const col='#'+accent.toString(16),ink='#16151b'; c.scale(w/1000,h/1000)
  if(max){c.fillStyle='white';c.fillRect(0,0,94,1000)}
  for(let j=0;j<2;j++){
   c.save();if(j){c.translate(0,1000);c.scale(1,-1)}
   if(!yf){
    c.fillStyle=ink;c.fillRect(87,0,11,500)
    c.fillStyle=is(65847,65876)?col:ink;c.fillRect(98,230,626,43)
   }
   c.fillStyle='rgba(43,45,56,.28)';for(let u of [94,305,470,604,681])c.fillRect(u,0,1,500)
   if(!max&&!is(65847)){
    c.fillStyle=ink;c.fillRect(526,0,31,500)
    c.fillStyle=col;c.fillRect(560,0,20,500)
   }
   if(!yf&&!is(65847,65876)){
    c.fillStyle='white';c.fillRect(106,186,124,92)
    c.fillStyle=ink;c.font='bold 63px monospace';c.textAlign='center';c.save();c.translate(161,221);c.scale(j?.715:-.715,-1.25);c.fillText(boost?'001':'011',0,0);c.restore()
   }
   let x=yf?303:267
   c.fillStyle='#a10e22';c.beginPath();c.ellipse(x,253,51,74,0,0,2*pi);c.fill()
   c.fillStyle='white';c.beginPath();c.moveTo(x,185);for(let [u,v] of [[27,9],[49,26],[19,30],[1,63],[-23,27],[-47,26],[-25,8]])c.lineTo(x+u,253+v);c.fill()
   c.fillStyle=ink;c.fillRect(x,191,1.2,120)
   c.fillStyle='#f0cc40';c.fillRect(158,143,61,11)
   c.fillStyle=ink;c.font='bold 10px sans-serif';c.save();c.translate(187,152);c.scale(j?1:-1,-1);c.textAlign='center';c.fillText('RESCUE ➤',0,7);c.restore()
   c.fillStyle='#ae232a';c.beginPath();c.moveTo(154,312);c.lineTo(197,312);c.lineTo(175,274);c.fill()
   c.fillStyle='white';c.font='bold 9px Arial';c.save();c.translate(175,301);c.scale(j?1:-1,-1);c.textAlign='center';c.fillText('DANGER',0,2);c.restore()
   c.restore()
  }
 },1536,1024)
 hull(p,shell,[[-1.95,.001,.001,-.4],[-1.89,.12,.16,-.385],[-1.64,.295,.39,-.30],[-1.35,.42,.58,-.235],[-.90,.536,.737,-.153],[-.48,.64,.817,-.045],[-.12,.82,.852,.017],[.18,.879,.87,.04],[.63,.797,.79,.017],[.99,.67,.671,-.037],[1.35,.38,.59,-.117],[1.65,.234,.54,-.128],[1.68,.001,.001,-.128]])
 // Cockpit surround, glazing and crew.
 let sections=[[-1.59,.07,.25,.025],[-1.43,.254,.405,.08],[-1.14,.595,.535,.208],[-.85,.727,.594,.285],[-.61,.757,.595,.296],[-.38,.724,.543,.312],[-.17,.54,.443,.405],[.03,.36,.29,.51],[.16,.12,.001,.632]]
 let cockpit=part(hull(p,glass,sections),'canopy');glass.opacity=.345;glass.roughness=.12;glass.color.set(0x3e5164);glass.metalness=.58;glass.clearcoatRoughness=.13
 let attr=cockpit.geometry.attributes.position
 for(let n=0;n<attr.count;n++){let y=attr.getY(n),x=attr.getX(n);if(y<.12)attr.setY(n,Math.max(y,-.009+.11*(x+1.6)))}
 cockpit.geometry.computeVertexNormals()
 ball(p,black,-.75,.249,0,.72,.13,.548)
 ball(p,black,-1.385,.052,0,.187,.091,.327)
 let chin=hull(p,black,[[-1.681,.01,.003,-.054],[-1.61,.116,.289,-.054],[-1.464,.224,.404,.077],[-1.427,.246,.419,.093],[-1.399,.179,.381,.109],[-1.28,.06,.002,.05]])
 let back=hull(p,yf?black:raw,[[-.38,.177,.125,.345],[-.304,.684,.541,.326],[-.19,.607,.509,.371],[.052,.532,.442,.394],[.181,.442,.386,.383],[.37,.298,.001,.28]])
 for(let s of sides) {
  let q=group(p);q.scale.z=s
  tiny(q,black,[[-1.378,.132],[-1.031,.153],[-.582,.261],[-.33,.557],[-.306,.699],[-.589,.333],[-1.362,.187]],.484,true,.001,false)  // the cockpit wall inside the glass, not a marking
  let rail=group(p,-.841,.248,.589*s);rail.rotation.z=.157
  let plaque=box(rail,black,0,0,0,.49,.055,.023);plaque.rotation.y=-.078*s
  let text=label(rail,yf?'PILOT  I. DYSON':max?miria?'PILOT M. JENIUS':'PILOT M. JENIUS':is(65791)?'PILOT R. FOCKER':'PILOT H. ICHIJO',0,0,.02*s,.378,.045,'#d4d9dc',s>0?0:pi);text.rotation.y-=.078*s
 }
 let ht=part(group(p,-.816,.503,0),'pilot'),hatcol=max?white:yf?black:is(65791)?0xffb900:red
 ht.scale.setScalar(.951)
 ball(ht,gun,.224,-.076,0,.125,.357,.383)
 ball(ht,0x374048,-.013,-.26,0,.293,.171,.381)
 ball(ht,yf?0xa5a6a2:white,0,0,0,.326,.322,.328)
 ball(ht,hatcol,-.054,.115,0,.326,.224,.299)
 ball(ht,black,-.213,.016,0,.183,.155,.313)
 ball(ht,mat(yf||boost?0x015449:0x05336a,.58,.18),-.215,.012,0,.183,.131,.306)
 ball(ht,grey,-.279,-.135,0,.105,.082,.139)
 if(yf)for(let j of sides){
  loop(ht,S,[[-.34,.089,j*.183],[-.184,.117,j*.287],[.017,.109,j*.334],[.138,.176,j*.232]],.025)
  for(let n=0;n<2;n++)rod(ht,0xffb415,[-.18,-.191-.061*n,j*.291],[.126,-.154-.061*n,j*.305],.018)
 }
 loop(ht,gun,[[-.376,-.13,0],[-.4,-.22,0],[-.36,-.285,.05]],.031)
 for(let s of sides){
  loop(ht,max?raw:yf?white:black,[[-.332,.119,.166*s],[-.262,.259,.139*s],[-.067,.318,.137*s],[.085,.289,.12*s]],max?.016:.011)
  cyl(ht,yf?0x78838a:white,0,-.039,.303*s,.102,.049,'z')
  box(ht,yf?Y:max?raw:hatcol,.04,-.035,.33*s,.139,.032,.013).rotation.z=.4
  PART='canopy';loop(p,black,[[-1.53,.071,.326*s],[-1.325,.155,.475*s],[-1.077,.215,.556*s],[-.644,.289,.59*s],[-.406,.324,.548*s],[-.237,.594,.434*s]],.027);PART=''
 }
 PART='canopy'
 for(let [x,y,h,w,r,c] of [[-.586,.303,.75,.591,.015,gun],[-.338,.344,.678,.535,.036,black],[-1.422,.085,.235,.413,.023,black]]){
  loop(p,c,Array.from({length:25},(_,j)=>[x,y+h*Math.sin(pi*j/24),w*Math.cos(pi*j/24)]),r)
 }
 PART=''
 for(let n=0;n<4;n++)box(p,gun,-.119+n*.056,.955-n*.009,0,.019,.033,.276)
 for(let s of sides){
  let a=group(p);a.scale.z=s
  if(yf){
   let tab=poly(a,raw,[[-.53,.42],[-.23,.42],[-.12,1.026],[-.291,1.034]],.021);tab.position.y=.555;tab.rotation.x+=-.54
   let noseflash=poly(a,0xab1c31,[[-1.783,-.449],[-1.645,-.371],[-1.526,-.369],[-1.432,-.312],[-1.361,-.342],[-1.367,-.452],[-1.484,-.477]],.048,true)
   noseflash.rotation.y=-.64;noseflash.position.set(-.333,0,1.347)
   for(let u=0;u<2;u++)box(a,black,-1.85+u*.072,-.233+u*.051,.053,.034,.045,.042).rotation.z=.47
  }else{
   let vent=group(a,-1.641,-.169,.359);vent.rotation.y=-.58
   cyl(vent,white,0,0,0,.077,.016,'z');cyl(vent,black,0,0,.01,.066,.012,'z');box(vent,S,0,0,.02,.129,.014,.006).rotation.z=-.55
   ball(a,white,-1.749,-.476,.289,.105,.052,.079);ball(a,red,-1.77,-.468,.347,.047,.026,.022)
  }
  // Shoulder trunk and recessed inlet throat.
  let intake=group(a,yf?-.046:-.223,-.137,.94);intake.rotation.y=.19
  oct(intake,raw,.29,0,0,.545,.606,.61)
  for(let n=0;n<3;n++)oct(intake,[0xa7a9ac,0x65676b,0x42444a][n],-.012-n*.009,0,0,.461-n*.048,.537-n*.066,.04)
  for(let n=0;n<4;n++)box(intake,0x575c64,-.075,-.127+n*.087,0,.018,.021,.32)
  let ridge=poly(a,raw,[[-.453,.156],[-.15,.57],[.309,.575],[.754,.297],[.575,.158]],.343,true);ridge.position.z=.858
  tiny(a,black,[[-.379,.217],[-.219,.474],[.015,.463],[.006,.226]],1.051,true)
  tiny(a,0x51565e,[[-.379,.217],[-.253,.242],[.006,.25],[.006,.226]],1.052,true)
  box(a,raw,-.081,.154,.922,.842,.039,.568)
  if(!yf){
   let c=max?white:is(65847)?red:black;
   tiny(a,c,[[-.085,.668],[.098,1.049],[.317,1.049],[.113,.669]],.596)
   if(!is(65847,65876))tiny(a,accent,[[.064,.668],[.248,1.049],[.324,1.049],[.126,.668]],.598)
  }
  box(a,raw,.25,-.276,1.239,.072,.38,.027).rotation.z=.41
  onto(tiny(a,gun,[[.34,-.19],[.479,.103],[.404,.103],[.28,-.187],[.437,-.449],[.49,-.447]],1.242,true,.004),[0,0,-1],'drape',.001)
  for(let r=0;r<3;r++)onto(box(a,0xbc8b56,.103+r*.029,-.39,1.243,.018,.042,.01),[0,0,-1],'move',.001)
  cyl(a,white,.364,.358,1.035,.094,.045,'z');cyl(a,black,.364,.358,1.062,.081,.011,'z')
  box(a,S,.364,.358,1.072,.145,.02,.012).rotation.z=-.51
  for(let j=0;j<2;j++)onto(box(a,red,.104,.34-j*.27,1.063+.174*j,.107,.025,.002),[0,0,-1],'skin',-.001,.06)
  let fair=poly(a,raw,[[-.158,.137],[.081,-.503],[.66,-.504],[.602,.116]],.092,true);fair.position.z=1.167
  tiny(a,red,[[.029,.037],[.12,-.26],[.177,-.303],[.139,-.211]],1.236,true)
  cyl(a,white,.191,-.078,1.222,.069,.057,'z');cyl(a,yf?gun:0xe95e22,.191,-.078,1.258,.049,.027,'z')
  let pod=group(a,1.025,-.127,.866)
  oct(pod,raw,.05,0,0,.619,.756,1.244,.117)
  oct(pod,grey,.83,0,0,.616,.65,.312,.03)
  oct(pod,black,1,0,0,.537,.578,.038,.03)
  for(let j of sides){
   let lip=poly(pod,gun,[[.713,j*.285],[1.084,j*.344],[1.031,j*.102],[.897,j*.051],[.719,j*.051]],.603,true);lip.position.z=0
   box(pod,grey,.969,.195*j,0,.105,.024,.63).rotation.z=j*1.196
  }
  if(yf){
   oct(pod,fold?pack:raw,.136,.067,0,.706,.761,.981,.154)
   let hatch=onto(group(pod,.39,-.04,.376),[0,0,-1],'move',.002)
   tiny(hatch,raw,[[-.207,.19],[.187,.182],[.298,.009],[.23,-.173],[-.213,-.181]],.011,true)
   for(let k of sides){box(hatch,gun,.121,.182*k,.018,.241,.016,.014);box(hatch,grey,.254,.119*k,.022,.018,.142,.016).rotation.z=k*.49}
   cyl(hatch,gun,.241,.011,.024,.067,.02,'z');cyl(hatch,black,.241,.011,.036,.046,.022,'z')
   label(p,'PROMETHEUS',1.445,.177,1.281*s,.291,.051,'#313233',s>0?0:pi)
   let hood=poly(pod,raw,[[-.406,.226],[-.23,.52],[.047,.631],[.429,.51],[.572,.283]],.462,true)
   tiny(pod,red,[[-.21,.277],[-.21,.449],[.081,.464],[.117,.296]],.374,true)
   label(p,'19',.973,.385,1.156*s,.231,.19,'#222',s>0?0:pi)
   for(let j of sides)box(pod,black,.234,.456,j*.291,.168,.095,.048)
  }else if(boost){
   let cover=poly(pod,pack,[[-.647,-.153],[-.439,-.342],[.53,-.344],[.79,-.225],[.779,.153],[.5,.277],[-.418,.277],[-.647,.139]],.382,true)
   cover.position.z=.229
   tiny(pod,black,[[-.653,.059],[.782,.059],[.782,-.073],[-.653,-.073]],.444,true)
   tiny(pod,accent,[[-.59,.111],[-.435,.208],[-.292,.111]],.444,true)
   for(let j=0;j<5;j++)box(pod,gun,-.433+j*.052,-.137,.45,.024,.092,.012)
   for(let j of sides){cyl(pod,grey,.547,j*.181,.447,.082,.019,'z');cyl(pod,black,.547,j*.181,.461,.063,.014,'z')}
  }else{
   let side=poly(pod,raw,[[-.608,-.035],[-.492,-.302],[.681,-.305],[.723,.29],[-.422,.304]],.132,true);side.position.z=.267
   if(is(65789))tiny(pod,black,[[-.593,.041],[-.474,.146],[.392,.14],[.373,-.133],[-.463,-.133],[-.559,-.064]],.356,true)
   if(max||is(65847))box(pod,red,-.221,0,.355,.049,.589,.018)
   cyl(pod,white,.347,-.041,.36,.199,.017,'z');cyl(pod,max&&!miria?Y:max||is(65789)?red:raw,.347,-.041,.371,.18,.01,'z')
  }
  if(!yf){
   box(a,max?raw:black,1.421,-.801,1.077,.213,.115,.013)
   label(p,max?(miria?'303':'202'):is(65847)?'101':boost?'001':'011',1.421,-.793,s*1.09,.188,.091,'#ffffff',s>0?0:pi)
  }
  if(!yf)label(p,'U.N.SPACY',boost?1.028:.917,-.131,s*(boost?1.318:1.243),.548,.122,is(65847)?'#25282e':'#f3f3f3',s>0?0:pi)
  // Wings, engraved flap lines and fin livery.
  let w=part(group(a,0,yf?.113:.154,0),'wing')
  poly(w,raw,yf?[[.62,1.065],[-.05,2.196],[.381,2.166],[1.371,1.115]]:[[.252,.904],[.723,2.093],[1.258,2.077],[1.215,.902]],.043)
  let band=yf?black:max?white:is(65847)?red:black
  tiny(w,band,yf?[[.656,1.166],[.026,2.2],[.199,2.179],[.866,1.177]]:[[.453,1.03],[.786,2.101],[.966,2.097],[.69,1.042]],.043)
  tiny(w,0x848383,yf?[[1.134,1.214],[.269,2.164],[.277,2.164],[1.151,1.214]]:[[1.071,1.117],[1.165,2.081],[1.178,2.081],[1.084,1.117]],.044)
  if(s===1||yf)crest(w,yf?.484:.777,.051,1.637,.151,true)
  else if(!max&&!is(65847)){
   onto(box(w,white,.839,.054,1.692,.357,.002,.279),[0,-1,0],'skin',-.001,.06)
   let num=label(w,'00'+(boost?'1':'11'),.839,.063,1.692,.29,.169,'#191b20');num.rotation.order='YXZ';num.rotation.set(-pi/2,pi/2,0)
  }
  let fin=part(group(a,yf?.906:1.217,yf?.304:.253,yf?.832:.477),'fin');fin.rotation.x=yf?.86:.446
  let f=group(fin);f.scale.set(yf?.847:1,yf?.836:1,1)
  poly(f,yf||max?raw:white,[[0,0],[.452,.914],[.684,.913],[.556,-.102],[.061,-.091]],.038,true)
  for(let j of sides){
   tiny(f,yf||is(65789)?black:white,[[.057,.039],[.473,.886],[.647,.885],[.537,.039]],j*.041,true)
   if(yf||is(65789))tiny(f,red,yf?[[.491,.103],[.597,.883],[.667,.883],[.55,.103]]:[[.413,.851],[.694,.851],[.694,.93],[.441,.93]],j*.045,true)
  }
  if(is(65789)){
   for(let j of sides)rod(f,white,[.208,.201+j*.091,.051],[.479,.201-j*.091,.051],.013)
   ball(f,white,.421,.431,.053,.119,.122,.01)
   for(let j of sides)ball(f,black,.418+j*.058,.412,.066,.039,.029,.008)
   box(f,white,.411,.335,.057,.111,.106,.012)
  }
  // Struts, gear doors and wheels.
  let xg=yf?1.237:1.151
  // leg, brace, fairing and door all hinge from the nacelle floor, so their tops grow up into it
  onto(cyl(a,S,xg,-.832,.862,.062,.598),[0,1,0],'stretch',.025,.16);cyl(a,gun,xg,-.928,.862,.041,.468)
  onto(rod(a,steel,[xg-.28,-.594,.862],[xg,-1.046,.862],.032),[0,1,0],'stretch',.02,.16)
  onto(box(a,raw,xg-.132,-.767,.825,.052,.382,.267),[0,1,0],'stretch',.02,.16)
  tire(p,xg,-1.194,s*.932,.166,.126)
  onto(box(a,boost?pack:raw,xg+.237,-.744,1.036,.357,.261,.071),[0,1,0],'stretch',.02,.16)
  onto(box(a,red,xg+.087,-.745,1.075,.053,.264,.024),[0,1,0],'stretch',.02,.16)
 }
 cyl(p,S,-1.344,-.784,0,.069,.471);cyl(p,steel,-1.342,-1.056,0,.036,.345)
 box(p,raw,-1.449,-.808,0,.074,.291,.211)
 for(let s of sides){
  cyl(p,white,-1.447,-.79,s*.101,.072,.047,'z')
  cyl(p,steel,-1.447,-.79,s*.129,.056,.015,'z')
  box(p,white,-1.387,-.951,s*.099,.18,.034,.058).rotation.z=.384
  box(p,gun,-1.387,-.951,s*.131,.102,.022,.015).rotation.z=.384
 }
 for(let s of sides){
  rod(p,S,[-1.398,-.994,.077*s],[-1.342,-1.239,.065*s],.023)
  tire(p,-1.342,-1.233,.088*s,.127,.093)
 }
 oct(p,gun,.563,-.831,0,.22,.218,1.389)
 cyl(p,gun,-.312,-.821,0,.087,.457,'x');cyl(p,black,-.548,-.821,0,.063,.023,'x')
 for(let s of sides)label(p,'U.N.SPACY',.341,-.823,.143*s,.556,.129,'white',s>0?0:pi)
 if(boost)for(let s of sides){
  let a=group(p,0,0,0);a.scale.z=s
  oct(a,gun,.721,.639,.679,.471,.326,.684)
  let q=group(a,.714,.948,.778)
  for(let n=0;n<2;n++)onto(box(q,0xe7bf35,-.633+n*.228,.184,.297,.122,.027,.012),[0,0,-1],'move',.001)
  let shield=poly(q,pack,[[-.875,-.203],[-.926,.091],[-.624,.347],[.142,.343],[.579,.118],[.715,-.308],[-.707,-.308]],.531,true)
  oct(q,pack,-.911,.009,0,.452,.313,.54)
  if(s===-1&&strike){
   for(let k of sides){cyl(q,pack,-1.355,-.026,k*.108,.095,.727,'x');cyl(q,gun,-1.712,-.026,k*.108,.083,.048,'x');cyl(q,black,-1.738,-.026,k*.108,.062,.018,'x')}
   box(q,pack,-.917,.23,0,.41,.209,.172);box(q,red,-1.135,.222,0,.029,.149,.121)
  }else for(let k of sides)box(q,black,-1.023,k*.063,.248,.286,.048,.016)
  for(let k of sides){cyl(q,grey,.241,k*.117,.303,.083,.055,'z');cyl(q,black,.241,k*.117,.333,.064,.028,'z')}
  box(q,black,-.105,-.026,.288,1.489,.034,.006)
  if(s===1||!is(65791))onto(crest(q,-.259,0,.303,.203),[0,0,-1],'move',.001)
  else{cyl(q,black,-.259,0,.297,.202,.012,'z');ball(q,white,-.259,.034,.317,.099,.107,.016);for(let k of sides){ball(q,black,-.259+k*.044,.025,.334,.028,.024,.008);onto(rod(q,white,[-.363,-.111+k*.042,.324],[-.165,-.111-k*.042,.324],.009),[0,0,-1],'move',.002)}}
  cyl(q,grey,.839,.011,0,.236,.598,'x',.356)
  cyl(q,gun,.914,.011,0,.31,.029,'x')
  cyl(q,grey,.963,.011,0,.321,.022,'x')
  cyl(q,gun,1.146,.011,0,.311,.021,'x')
  cyl(q,black,1.163,.011,0,.262,.021,'x')
  cyl(q,grey,1.188,.011,0,.122,.053,'x')
  for(let j=0;j<4;j++)box(q,gun,-.44+j*.121,.35,0,.087,.036,.391)
 }
 if(fold){
  let aqua=mat(0x9ccc89,.43,.19)
  for(let j of sides)box(p,grey,1.216,.783,.171*j,.146,.796,.121).rotation.z=-.31
  hull(p,aqua,[[.117,.001,.001,1.232],[.261,.19,.19,1.232],[.513,.274,.274,1.232],[1.082,.199,.199,1.232],[1.482,.286,.286,1.232],[1.803,.17,.17,1.232],[1.906,.001,.001,1.232]])
  for(let x of [.538,1.475]){cyl(p,grey,x,1.232,0,.293,.276,'x');cyl(p,gun,x+.126,1.232,0,.296,.033,'x')}
  for(let j of sides)box(p,S,1.01,1.232,.184*j,1.039,.095,.062)
 }
 return p
}
