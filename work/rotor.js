// The three bubble-cabin kits share a coordinate system for painting onto
// compound curves. Zero longitude is the windshield mullion, +90 is port.
if(is(23,24,25)){
 const medical=edition==='SP386', police=edition==='SP396', field=edition==='SP423', usaf=edition==='60506'
 const tan=medical?0xe0e1e0:field?0x56614f:0x8f7152,olive=(medical||field)?tan:0x353c30,
       verm=police?0x141519:0x800514, pearl=0xbab7b8,
       orange=0xf18c13,ink=0x19181d, gunmetal=0x363943,
       blueGrey=usaf?0x737783:0x7a8692
 const screen=new T.MeshPhysicalMaterial({color:0x30303b,opacity:i==25?.38:(medical||police||field)?.26:.58,transparent:true,
    metalness:.4,roughness:.16,clearcoat:.4,depthWrite:false})
 function enamel(col,draw,metal=.23,rough=.43){
   const map=paint((c,w,h)=>{c.fillStyle='#'+col.toString(16).padStart(6,'0')
     c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.scale(w/360,h/180)
     c.lineJoin='round';c.lineCap='round'
     function path(d,fill,stroke,width){
       const shape=new Path2D(d)
       if(fill=='window'){c.save();c.globalCompositeOperation='destination-out';c.fill(shape);c.restore()}
       else if(fill){c.fillStyle=fill;c.fill(shape)}
       if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(shape)}
     }
     draw(c,path)
   },2048,1024)
   map.anisotropy=8
   return new T.MeshStandardMaterial({map,metalness:metal,roughness:rough,alphaTest:.42,side:T.DoubleSide})
 }
 function cabin(g,axes,col,draw,shape=(x,y,z)=>[x,y,z]){
   const [ax,ay,az]=axes,geo=new T.PlaneGeometry(1,1,128,72)
   const pos=geo.attributes.position,uv=geo.attributes.uv
   for(let j=0;j<pos.count;j++){
     const a=(2*uv.getX(j)-1)*pi,b=(uv.getY(j)-.5)*pi
     pos.setXYZ(j,...shape(-Math.cos(a)*Math.cos(b)*ax,Math.sin(b)*ay,Math.sin(a)*Math.cos(b)*az))
   }
   geo.computeVertexNormals()
   mesh(g,geo,enamel(col,draw),0,0,0)
   mesh(g,geo.clone(),screen,0,0,0).scale.setScalar(.997)
 }
 function shadowPad(g,x,z,l,w){
   let map=paint((c)=>{const a=c.createRadialGradient(64,64,0,64,64,64)
     a.addColorStop(0,'rgba(12,17,23,.68)');a.addColorStop(1,'rgba(12,17,23,0)')
     c.fillStyle=a;c.fillRect(0,0,128,128)
   },128,128)
   mesh(g,new T.PlaneGeometry(l,w),new T.MeshBasicMaterial({transparent:true,map,depthWrite:false}),x,-1.348,z).rotation.x=-pi/2
 }
 function stick(g,x,y,z){
   loop(g,ink,[[x,y,z],[x+.035,y+.22,z],[x+.025,y+.29,z],[x-.045,y+.36,z]],.016)
   rod(g,dark,[x-.045,y+.36,z],[x-.06,y+.44,z],.028)
 }
 function mainHub(g,x,y,n,len,rotation){
   const v=group(g,x,y,0);v.userData.rigid=1
   cyl(v,steel,0,-.043,0,.136,.043)
   cyl(v,gunmetal,0,0,0,.097,.075)
   cyl(v,steel,0,.045,0,.074,.031)
   for(let k=0;k<n;k++){
     const blade=group(v);blade.rotation.y=rotation+2*pi*k/n
     let color=medical||police?0xd4d6d7:i==23?ink:i==24?0xbfc1c9:0x101016
     rod(blade,steel,[.064,0,0],[.27,0,0],.034)
     cyl(blade,steel,.16,.019,0,.027,.03)
     const profile=i==25?[[.15,-.026],[.3,-.118],[len,-.062],[len,.043],[.36,.105],[.17,.04]]:
       [[.15,-.035],[.3,-.076],[len-.014,-.079],[len,.062],[.28,.073],[.15,.035]]
     let m=poly(blade,color,profile,.009);m.rotation.x+=i==25?.21:.06
     if(i==25){
       if(usaf){
         for(let j=0;j<3;j++)box(blade,j==1?0xbd2a2d:0xd1dbe6,len-.039*j,0,0,.039,.049,.147).rotation.x=.21
         ball(blade,ink,.267,.113,0,.042,.073,.046)
       }
       for(let x of [len-.218,len-.19]){
         box(blade,0xb9c8d6,x,.001,0,.015,.053,.163).rotation.x=.21
       }
     }else{
       if(medical||police){
         for(let j=0;j<(police?3:2);j++) box(blade,0xbe1824,len-.103-j*.49,0,0,.254,.054,.197).rotation.x=.06
       }else box(blade,i==23?orange:verm,len-.102,0,0,.256,.054,.197).rotation.x=.06
     }
   }
 }
 function tailRotor(g,x,y,z,angle){
   let v=group(g,x,y,z);v.userData.rigid=1
   v.rotation.z=angle
   cyl(v,steel,0,0,0,.08,.16,'z')
   for(let s of sides){
     box(v,pearl,0,s*.248,0,.122,.395,.021)
     for(let j=0;j<3;j++)box(v,medical||police?0xb72429:orange,0,s*(.166+j*.124),0,.123,.064,.023)
   }
   cyl(v,gunmetal,0,0,Math.sign(z)*.09,.036,.03,'z')
 }
 function shoe(g,x,z,len,color){
   const a=x-len*.5,b=x+len*.5
   rod(g,color,[a,-1.313,z],[b,-1.313,z],.047)
   loop(g,color,[[a+.03,-1.313,z],[a,-1.313,z],[a-.095,-1.308,z],[a-.22,-1.252,z],[a-.25,-1.232,z]],.047)  // toe starts inside the tube
   ball(g,color,a-.25,-1.232,z,.047)
   ball(g,color,b,-1.313,z,.047)
   shadowPad(g,x,z,len*1.69,.27)
 }
 function emptyCab(g,offset){
   // Both Hughes photographs show unoccupied seats behind the glazing.
   box(g,gunmetal,offset-.12,-.351,0,.93,.073,.97)
   for(const side of sides){
     const z=side*.252
     ball(g,0x564d40,offset-.055,-.252,z,.326,.115,.224)
     ball(g,0x4e493f,offset+.203,.004,z,.085,.405,.21).rotation.z=-.11
     if(i==23)stick(g,offset-.415,-.33,z)
   }
 }
 if(i==23){
   const pod=group(p,-.43,-.09,0)
   PART='canopy'
   cabin(pod,[medical?1.229:1.267,medical?.879:.864,field?.803:.83],tan,(c,path)=>{
     for(let s of sides){
       c.save();c.scale(s,1)
       if(medical){
         path('M110 -90 H131 L121 90 H92 Z M72 3 H153 V21 H72Z','#bb1024')
         path('M117 4 H135 V19 H117Z','#e8e8ec')
         path('M110 -52 H115 V-59 H121 V-52 H127 V-46 H121 V-39 H115 V-46 H110Z','#fdf9ff')
         path('M78 -32 Q90 -41 115 -38 Q110 -34 104 -34 Q105 -29 97 -30 Q97 -27 90 -29 Q84 -25 78 -32Z','#f2f0f5','#b44f76',.62)
       }else if(!field){
       path('M-1 -90H181V90H-1Z','#383c2e')
       path('M39 90 Q31 50,36 27 Q43 24,57 20 L76 19 L79 -43 L55 -67 L54 -90 H114 V90Z','#8f7152')
       path('M151 90 C151 30 113 -9 172 -39 L185 -43 V90Z','#8f7152')
       }
       path('M1.3 -5 L1.6 -73 Q18 -73,37 -60 L40 -20 L31 -6Z','window','#202322',.93)
       path('M1.4 -2.2 L31 -3 C36 29,32 54,2 59Z','window','#202322',.86)
       path('M43 -19 Q49 -29 58 -29 L72 -25 Q77 -19 77 -13 L77 16 Q76 27 63 27 Q43 25 43 11Z','window','#212322',1)
       if(field){
         path('M47 15 Q60 24 69 9 Q55 15 47 15Z','#f1f2f3','#131516',1.89)
         path('M0 54 Q30 52 46 34 Q53 50 0 62Z','#b7232c','#151515',1)
         for(let k=0;k<7;k++){
           const x=k*6,y=54-.0098*x*x
           path('M'+x+' '+y+' l3 3 l2 -5Z','#f5f5f5')
         }
       }
       path('M40 -49 L47 -67 L81 -64 L77 -43Z','window','#292625',.9)
       path('M83 -90 Q81 -54 83 -18 L84 29 L109 36 M32 -32 Q29 17 42 41 L77 52','#0000','#534837',.32)
       path('M91 -18 Q91 -22 96 -22 L102 -22 Q108 -21 108 -13 L109 30 L91 31Z','#11171a','#c2b28f',.53)
       c.restore()
     }
   })
   emptyCab(pod,-.13)
   PART=''
   // the floor runs forward under the instrument console, and the console stands on it
   box(pod,gunmetal,-.78,-.351,0,.2,.073,.62)
   onto(ball(pod,0x303030,-.779,-.067,0,.142,.19,.46),[0,-1,0],'stretch',.015,.2)
   // Tapered boom with wrapped banding and the army title.
   const tilt=K('tilt',.113),rb=K('boomR',1)*(medical?.89:field?.91:.946),boom=group(p,.28,.21,0);boom.rotation.z=tilt
   cyl(boom,olive,.88,0,0,.273*rb,2.28,'x',.091*rb)
   for(let [x,len,col] of (medical?[[1.839,.28,0xb61320]]:field?[[1.506,.224,0xed4916]]:[[.72,.31,tan],[1.13,.22,tan],[1.51,.25,verm],[1.816,.356,tan]])){
     const r=(.255-.079*x)*rb
     cyl(boom,col,x,0,0,r+len*.04,len,'x',r-len*.04)
   }
   // the tail unit rides on the end of the boom
   const dt=tilt-.113
   let tail=group(p,.28+1.86*Math.cos(dt)-.208*Math.sin(dt),.21+1.86*Math.sin(dt)+.208*Math.cos(dt),0)
   poly(tail,medical?0xb61320:tan,[[-.29,-.48],[-.077,-.48],[.157,-.04],[.21,.05],[.105,.87],[-.07,.87],[-.207,.21]],.069,true)
   poly(tail,medical?0xb61320:olive,[[-.165,.41],[.203,.41],[.104,.88],[-.076,.88]],.078,true)
   box(tail,olive,.02,.89,0,.405,.041,1.018)
   tailRotor(tail,.122,.02,-.113,.33)
   for(let s of sides){
     let g=group(p);g.scale.z=s
     if(!medical&&!field)for(let k=0;k<4;k++)box(tail,[0x317045,pearl,0x921b28,pearl][k],-.002,.44+.047*k,.062*s,.31,.047,.01)
     poly(tail,medical?0xb61320:tan,[[-.2,.9],[-.07,.777],[.17,.785],[.19,1.023],[-.155,1.023]],.018,true).position.z=s*.512
     if(medical||field){
       if(medical){
         label(tail,'05',.015,.528,s*.068,.172,.131,'#fff',s>0?0:pi)
         label(p,'MEDICAL',-.488,-.532,s*.736,.626,.142,'#152951',s>0?0:pi)
       }
       label(boom,medical?'CLAIRE FROST':'LUCY MCDONNELL',1.017,.038,s*.181*rb,.835,.108,medical?'#171725':'#eeeeff',s>0?.079:pi-.079)
     }else{
     label(tail,'513',.014,.901,s*.547,.23,.086,'#ffffff',s>0?0:pi)
     label(boom,'518 ARMY',.536,.09,s*.214*rb,.426,.105,'#eeeeec',s>0?0:pi)
     label(boom,'DANGER',1.508,0,s*.148*rb,.227,.05,'#121311',s>0?0:pi)
     const insignia=group(g,.086,.127,.757)
     insignia.rotation.y=.29
     for(let [j,col] of [ink,pearl,verm,pearl,0x1d622e].entries())cyl(insignia,col,0,0,j*.003,.123-j*.024,.013,'z')
     }
     shoe(g,-.38,.716,1.526,ink)
     for(let x of [-.84,-.044]){
       rod(g,medical?ink:tan,[x,-1.314,.716],[x,-.405,.453],.05)
       rod(g,medical?ink:olive,[x,-1.31,.716],[x,-1.08,.65],.051)
     }
     if(medical)continue
     // Paired launch tubes under each side fairing.
     box(g,olive,-.21,-.51,.835,.36,.113,.61)
     // launcher length grows aft of the muzzle ring, which stays put
     const sl=K('storeL',1),store=group(g,-.708+.525*sl+K('storeX',0),-.622+K('storeY',0),1.078);store.scale.x=sl
     box(store,tan,-.102,0,0,.82,.368,.323)
     for(let z of [-.152,.152]){
       cyl(store,tan,-.107,0,z,.195,.826,'x')
       cyl(store,tan,.451,0,z,.196,.298,'x',.094)
       cyl(store,tan,.63,0,z,.089,.132,'x')
       for(let [j,col] of [0x836b4c,0x393330,0x16171b].entries())cyl(store,col,-.525-.003*j,0,z,.122-j*.023,.017,'x')
     }
   }
   cyl(p,tan,-.206,.794,0,.125,.233)
   cyl(p,steel,-.206,.969,0,.063,.221)
   mainHub(p,-.206,1.065,5,field?1.728:1.801,K('rot',.54))
   if(medical)return p
   cyl(p,tan,-.206,1.173,0,.17,.185)
   let cap=group(p,-.206,1.326,0);cap.scale.setScalar(K('cap',1))
   box(cap,tan,0,0,0,.628,.151,.397)
   for(let s of sides)cyl(cap,tan,0,0,.202*s,.085,.612,'x')
   return p
 }
 if(i==24){
   const pod=group(p,-.607+K('podX',0),.089+K('podY',0),0);pod.rotation.z=K('podTilt',.241);pod.scale.setScalar(K('pod',1))
   // Egg-shaped bubble: semi-axes and the taper from the wide bottom to the narrower crown come from the part fit.
   const bx=.827*K('ax',1),by=1.058*K('ay',1),bz=.8*K('az',1),egg=K('egg',0)
   PART='canopy'
   cabin(pod,[bx,by,bz],verm,(c,path)=>{
     for(let s of sides){
       c.save();c.scale(s,1)
       path('M.4 -89 L61 -89 L56 -44 Q49 -29,46 -12 L.4 -12Z','window','#dedde1',1.1)
       path('M.4 -11 H46 Q41 8 52 28 L.4 28Z','window','#fffaf2',1.1)
       path('M67 -34 C75 -45 107 -49 121 -38 Q132 -4 123 16 Q103 32 77 23 C62 12 56 -20 67 -34Z','window',police?'#15171b':'#610c17',1.27)
       path('M68 -33 C76 -44 106 -48 120 -37 Q131 -4 122 15 Q103 31 78 22 C63 12 57 -19 68 -33Z',null,police?'#55585c':'#dc4550',.45)
       for(let [x,y] of [[78,9],[106,-16]]){
         c.fillStyle='#e4e2dc';c.beginPath();c.ellipse(x,y,4.37,3.04,0,0,pi*2);c.fill()
       }
       path('M0 -11 L47 -11 M0 -45 L55 -45 M0 29 L51 29',null,'#fffaf4',1.87)
       path('M0 -89 V29',null,'#fffaf4',2.37)
       c.restore()
     }
   },(x,y,z)=>{const t=1-egg*y/by;return [x*t,y,z*t]})
   emptyCab(group(p,-.613+K('podX',0),.065+K('podY',0),0),.06)
   PART=''
   box(p,pearl,.325,-.501,0,.947,.357,.775)
   for(let x=.018;x<.56;x+=.12)box(p,0xcfcfcf,x,-.566,0,.05,.254,.793)
   const mast=group(p,.37,-.101,0)
   cyl(mast,pearl,0,.692,0,.047,1.939)
   cyl(mast,steel,0,1.58,0,.032,.34)
   mainHub(mast,0,1.715,3,police?1.812:1.875,K('rot',.113))
   const boom=group(p,.473,.04,0);boom.rotation.z=K('tilt',.091)
   cyl(boom,police?ink:pearl,.837,0,0,.113,1.9,'x',.051)
   if(!police)cyl(boom,orange,1.04,0,0,.079,.238,'x')
   box(boom,pearl,1.406,0,0,.163,.029,.917)
   poly(boom,verm,[[1.028,-.35],[1.176,-.35],[1.188,0],[1.012,0]],.015,true)
   tailRotor(boom,1.649,0,.099,-.392)
   for(const s of sides){
     box(boom,verm,1.406,0,.399*s,.164,.036,.128)
     if(police){
       label(boom,'AMY MCDONNELL',.858,.008,.098*s,.916,.072,'#fafbff',s>0?0:pi)
       label(p,'POLICE',-.634,-.485,.708*s,.544,.132,'#dbe7ff',s>0?0:pi)
     }else{
     label(boom,'U.S. ARMY',.742,0,.099*s,.398,.075,'#121318',s>0?0:pi)
     label(boom,'N6421',1.042,0,.082*s,.205,.07,'#3a3536',s>0?0:pi)
     }
     let g=group(p);g.scale.z=s
     shoe(g,-.151,.712,1.46,police?ink:pearl)
     box(g,police?ink:pearl,-.049,-.871,.666,1.13,.075,.076)
     for(let x of [-.56,.343]){
       rod(g,police?ink:pearl,[x,-1.292,.712],[x,-.867,.666],.033)
       box(g,police?ink:pearl,x,-.858,.334,.07,.063,.707)
     }
     rod(g,pearl,[.472,-.873,.663],[.851,.065,.559],.038)
     rod(g,pearl,[.463,-.873,.663],[.381,.065,.559],.037)
     rod(g,pearl,[.734,.028,.475],[.376,1.218,0],.022)
     cyl(g,verm,.535,.058,.629,.405,.174,'z')
     ball(g,verm,.535,.058,.719,.405,.407,.041)
     cyl(g,0x6c1527,.535,.058,.546,.343,.034,'z')
   }
   return p
 }
 // TH25 depicts the VMM-265 Marine tiltrotor with black proprotor
 // blades, outer red fins and a single crew member with visor down.
 const cabinOrigin=group(p,-.18,-.023,0)
 const Sgn=(v,k)=>Math.sign(v)*Math.pow(Math.abs(v),k)
 cabin(cabinOrigin,[1.435,.891,.71],blueGrey,(c,path)=>{
   const seal='#171e28',fr='#637487'
   if(usaf)path('M-180 22 L-144 21 Q-72 34 0 28 Q72 34 144 21 L180 22 V90 H-180Z','#999fa7');else path('M-180 14H180V90H-180Z','#6b7781')
   for(let s of sides){
     c.save();c.scale(s,1)
     path('M1.3 -26 L27 -26 L28 0 H1.3Z','window',seal,.63)
     path('M30 -26 H53 V0 H30Z','window',seal,.65)
     path('M31 -25 V-1 H33 V-13 H40 V-1 H42 V-13 H52 V-15 H33 V-29Z',fr)
     path('M4 -30 H52 V-47 Q39 -63 9 -60Z','window',seal,.65)
     path('M0 2 H55 V-28 H0 M55 -28 L51 -57 M0 -62 L41 -66',null,'#343d48',.44)
     path('M24 10 Q24 6 27 6 L32 6 Q36 6 36 10 L29 16 Q25 16 24 14Z','#292830',seal,.35)
     path('M73 -11 Q73 -14 76 -14 H84 Q86 -14 86 -11 V1 Q86 2 84 2 H76 Q73 2 73 1Z',null,usaf?'#dbe1f0':seal,usaf?.94:.43)
     path('M75 -6 A4.5 4.5 0 1 0 84 -6 A4.5 4.5 0 1 0 75 -6','#20212a',fr,.62)
     if(usaf){
       for(let x of [39,60]){
         path('M'+x+' 5 h9 v-1 l4 2 l-4 2 v-1 h-9Z','#cdd6e7')
         c.fillStyle='#535862';c.font='bold 1.55px Arial';c.fillText('RESCUE',x+.45,6.5)
       }
     }else for(let x of [60,71])path('M'+x+' 11 h8 v9 h-8Z','#65707d','#17151b',1.65)
     path('M111 17 H124 V24 H111Z M132 16 H137 V23 H132Z',null,seal,.63)
     for(let [x,y] of [[39,6],[49,7],[56,-15],[67,-5],[87,10],[118,4]]){
       for(let j=0;j<4;j++)path('M'+x+' '+(y+j*.74)+'h'+(j%2?4:3),null,'#b3bec6',.4)
     }
     c.restore()
   }
 },(x,y,z)=>[1.435*Sgn(x/1.435,.72)+Math.max(y,0)*.19,.891*Sgn(y/.891,.79),.71*Sgn(z/.71,.78)])
 // Rounded beak, seams, chin turret and refuelling probe.
 hull(p,blueGrey,[[-1.926,.003,.003,-.374],[-1.89,.118,.227,-.36],[-1.79,.226,.342,-.323],[-1.651,.277,.44,-.305],[-1.39,.349,.526,-.298],[-1.076,.047,.02,-.24]])
 loop(p,0x212631,[[-1.6,-.449,-.443],[-1.735,-.336,-.389],[-1.845,-.301,-.297],[-1.923,-.31,0],[-1.845,-.301,.297],[-1.735,-.336,.389],[-1.6,-.449,.443]],.006)
 if(usaf){
   const radar=group(p,-1.774,-.381,.349)
   radar.rotation.y=.14
   cyl(radar,blueGrey,0,0,0,.112,.363,'x',.126)
   cyl(radar,0xacb4c1,-.181,0,0,.106,.018,'x')
   ball(radar,0x62636f,-.191,0,0,.074,.105,.105)
 }
 ball(p,0x798490,-1.587,-.585,0,.153,.172,.133)
 cyl(p,blueGrey,-1.661,-.51,-.347,.073,.29,'x')
 cyl(p,steel,-1.853,-.51,-.347,.032,.13,'x')
 ball(p,steel,-1.916,-.51,-.347,.044)
 ball(p,blueGrey,-1.184,.64,0,.146,.121,.072)
 const pit=group(p,-1.102,.231,-.269)
 box(p,0x555968,-.76,.071,0,.16,.84,.988)
 box(p,0x282a32,-1.019,-.054,0,.824,.093,.963)
 for(let s of sides)ball(p,0x45464b,-.822,.226,s*.261,.093,.284,.241)
 ball(pit,0x5b604e,.034,-.323,0,.152,.162,.241)
 ball(pit,0xc38b68,-.034,-.065,0,.193,.216,.19)
 ball(pit,usaf?0x434335:0xd5d6d9,.014,.042,0,.224,.211,.233)
 for(let s of sides){
   cyl(pit,usaf?0x393931:0xb4b7b8,.015,-.046,s*.211,.095,.042,'z')
   cyl(pit,0x656973,.015,-.046,s*.239,.049,.017,'z')
   cyl(pit,usaf?0x383934:0x898a8a,.002,-.067,.232*s,.099,.033,"z")
   
 }
 ball(pit,0x12141b,-.149,.005,0,.109,.109,.236)
 ball(pit,mat(0x1b1a1f,.26,.21),-.176,.003,0,.092,.102,.221)
 ball(pit,0xce9877,-.225,-.096,0,.032,.027,.021)
 loop(pit,0x292833,[[-.209,-.171,-.051],[-.211,-.177,0],[-.209,-.171,.051]],.006)
 ball(pit,0x292833,-.225,-.151,.046,.021)
 loop(pit,0x292833,[[.013,-.067,.247],[-.121,-.148,.222],[-.225,-.151,.046]],.011)
 // Tail fairing, upper wing and striped anti-slip walkways.
 hull(p,blueGrey,[[.025,.612,.57,0],[.594,.727,.651,-.024],[.94,.532,.493,.081],[1.354,.31,.34,.289],[1.614,.139,.267,.408],[1.7,.015,.021,.44]])
 function wingPanel(g,x,y,z,L,H,D){
   const topMat=mat(blueGrey,.25,.36)
   topMat.map=paint((c,w,h)=>{
     c.fillStyle='#fff';c.fillRect(0,0,w,h)
     c.strokeStyle='#54585f';c.lineWidth=4
     for(let v of [.19,.52,.9]){c.beginPath();c.moveTo(0,v*h);c.lineTo(w,v*h);c.stroke()}
     for(let j=0;j<19;j++){c.fillStyle='#ddd';c.fillRect(w*(.258+j*.026),h*.064,w*.013,h*.786)}
   })
   const m=box(g,topMat,x,y,z,L,H,D)
   m.rotation.y=pi/2
   return m
 }
 part(wingPanel(p,0,.751,0,2.94,.156,.656),'wing')
 for(let s of sides){
   box(p,0x272a34,0,.685,s*1.09,.652,.049,.47)
   box(p,0x3f4c57,-.329,.744,s*1.072,.006,.012,.65)
   for(let x of [-.236,-.17,.251])box(p,0x252938,x,.83,s*.846,.005,.009,1.086)
   for(let z of [.401,.706,.773,1.193])box(p,0x343c45,0,.832,s*z,.655,.006,.007)
 }
 ball(p,blueGrey,.042,.791,0,.428,.123,.282)
 part(wingPanel(p,1.394,.449,0,2.22,.107,.678),'htail')
 for(let s of sides){
   const g=group(p);g.scale.z=s
   rod(g,blueGrey,[.396,-.407,.56],[.4,-1.108,.789],.087)
   rod(g,gunmetal,[.348,-.642,.75],[.4,-1.108,.789],.039)
   box(g,blueGrey,.43,-.695,.75,.42,.04,.6)   // sponson ledge over the main wheels: runs into the fuselage side, not a shelf on the leg
   cyl(g,gunmetal,.402,-1.114,.806,.047,.387,'z')
   for(let j of [-1,1])tire(g,.402,-1.098,.806+j*.119,.262,.157,blueGrey)
   tire(g,-1.243,-1.188,.099,.172,.099,blueGrey)
   box(g,0x5e6874,-1.243,-1.154,.036,.045,.174,.075)
   // Flat outer face of the fin carries only the red EP 8220 scheme.
   const fin=part(group(g,1.394,.435,1.059),'fin')
   const outline=[[-.449,-.241],[-.289,-.496],[.394,-.496],[.376,.611],[-.029,.611]]
   poly(fin,blueGrey,outline,.035,true)
   const inkRed=usaf?blueGrey:0xb20e21
   const finSkin=poly(fin,inkRed,outline,.001,true);finSkin.position.z=.029
   for(let [a,b] of [
     [[-.258,-.476],[-.258,.111]],[[-.267,.118],[-.01,.6]],[[.084,-.49],[.094,.607]],
     [[.166,-.489],[.159,.611]],[[-.091,.492],[.382,.492]],[[-.446,-.23],[.386,-.23]],
     [[-.374,-.375],[.396,-.375]],[[-.285,.075],[.384,.075]]]){
     rod(fin,usaf?0x353340:0x3e1820,[...a,.05],[...b,.05],.005)
     rod(fin,0x3d424e,[...a,-.037],[...b,-.037],.004)
   }
   const sideAngle=s==1?0:pi
   if(usaf){
     label(p,'0027',1.405,.391,s*1.118,.522,.203,'#d7dbe9',sideAngle)
     label(p,'58 OG',1.421,.523,s*1.118,.305,.096,'#e9edf9',sideAngle)
     box(fin,0x643633,.153,.388,.053,.023,.145,.011)
   }else{
   for(let [t,x,y,w,h] of [['竜',.039,.236,.267,.354],['8220',.006,-.069,.426,.154],['EP',-.115,-.289,.179,.098],['00',.209,-.428,.199,.104]]){
     label(p,t,1.394+x,.435+y,s*1.118,w,h,'#13151b',sideAngle)
   }
   label(p,'MARINES',.951,.341,s*.555,.582,.134,'#151825',sideAngle).rotation.y+=s*.363
   label(p,'VMM-265',.939,.239,s*.589,.336,.067,'#171923',sideAngle).rotation.y+=s*.363
   badge(p,25,.434,.267,s*.626,.095,s)
   }
   const engine=group(g,-.025,.766,1.561)
   cyl(engine,0x53606d,0,0,-.324,.315,.2,'z')
   cyl(engine,0x30333e,0,0,-.31,.235,.244,'z')
   const shell=enamel(blueGrey,(c,path)=>{
     for(let x of [-172,-124,-89,-55,-5,42,67,95,132])path('M'+x+' -42 V43',null,'#282b36',.62)
     for(let y of [-34,-14,17,31,34])path('M-180 '+y+'H180',null,'#272c39',.66)
     path('M-180 -40 H180 V-34 H-180Z','#5a6270')
     for(let f of [-101,-22,65,131]){
       path('M'+f+' 22 h22 v7 h-22Z',null,'#111622',.78)
       for(let j=0;j<3;j++)path('M'+(f+2)+' '+(23+j*1.9)+' h17',null,'#111622',.51)
     }
     path('M-180 39 H180 V45 H-180Z','#71808e')
   })
   if(usaf){
     const mark=group(engine);mark.rotation.y=-.936
     for(let j of [-1,1])rod(mark,0xb4bfd3,[0,.092,.346],[j*.109,.299,.341],.016)
     rod(mark,0xb4bfd3,[0,.191,.352],[0,.299,.357],.013)
   }
   cyl(engine,shell,0,-.045,0,.352,.758,'y',.291)
   cyl(engine,blueGrey,0,-.44,0,.291,.055)
   cyl(engine,B,0,-.471,0,.231,.034)
   cyl(engine,blueGrey,0,-.491,0,.186,.024)
   cyl(engine,gunmetal,0,-.509,0,.117,.026)
   cyl(engine,blueGrey,0,.362,0,.317,.079)
   cyl(engine,0x353e49,0,-.333,0,.302,.017)
   cyl(engine,0x242632,0,.406,0,.313,.027)
   const black=mat(0x0f0d14,.22,.42)
   ball(engine,black,0,.459,0,.323,.306,.323)
   cyl(engine,black,0,.449,0,.322,.054)
   mainHub(engine,0,.51,3,.826,usaf?-.07:.17)
   ball(engine,blueGrey,.135,-.243,.257,.13,.072,.064)
   ball(g,blueGrey,-.024,-.228,.62,.27,.043,.128)
 }
 // the nose leg and its collar reach up into the gear bay
 onto(cyl(p,steel,-1.243,-.972,0,.04,.349),[0,1,0],'stretch',.02,.1)
 onto(cyl(p,blueGrey,-1.243,-.877,0,.072,.163),[0,1,0],'stretch',.02,.1)
 cyl(p,ink,-1.243,-1.192,0,.04,.274,'z')
 return p
}
