if(is(13,16,19,20,22)){
  const trainer=i===13,sabre=i===16,harrier=i===19,naval=i===20,mig=i===22
  const blue='#005092',navy='#123f80',black='#11141a',white='#faf9f6',yellow='#ffd600',red='#b5071b',slate='#66717f',ink='#464c52',olive='#515d52'
  const aluminium=mat(0xb5b9c0,.54,.415),grey=mat(0xa7aeb8,.25,.42),green=mat(0x42483d,.2,.38),wire=0x747985
  let skin=harrier?mat(0x626e7e,.21,.41):naval?grey:trainer?mat(0xdadfe2):aluminium
  const ashiya=edition==='60501',taiwan=edition==='60515'
  const anniversary=edition.startsWith('60509'),ruby=edition==='60509b',testUnit=edition==='60513b',witch=edition==='60518b'
  const sara=edition==='SP387',claire=edition==='SP405',mikumo=edition==='SP422'
  const commemorative=anniversary||testUnit,feature=commemorative||sara||mikumo||ashiya
  const lineColor=ruby?'#cc1024':'#0d4e98',flame='#0071ae',scarlet='#811726',candy='#f95692',orange='#fa4825'
  const special=ashiya?'#b81923':sara?scarlet:mikumo?candy:commemorative?'#899baa':blue
  if(commemorative)skin=mat(0x909eae,.3,.41)
  // Blue Impulse Sabre kit photo shows gloss white plastic, not bare metal.
  if(sabre&&!taiwan)skin=mat(0xeff0f1,.1,.27)
  if(feature)trim=mat(special,.2,.41)
  const serial=ruby?'612':anniversary?'778':testUnit?'601':witch?'731':'805'
  let area=trainer?
   [[-1.91,.004,.004,-.36],[-1.82,.21,.20,-.33],[-1.54,.394,.38,-.232],[-1.12,.62,.602,-.107],[-.6,.825,.756,-.008],[.01,.94,.882,.014],[.65,.83,.756,.064],[1.16,.586,.526,.137],[1.56,.247,.291,.226],[1.78,.005,.005,.269]]:
   sabre?
   [[-1.58,.305,.342,-.228],[-1.47,.421,.453,-.19],[-1.16,.655,.623,-.119],[-.61,.827,.761,-.054],[-.05,.886,.822,-.018],[.68,.78,.684,.078],[1.19,.545,.446,.183],[1.59,.28,.303,.253],[1.67,.248,.263,.241]]:
   harrier?
   [[-1.59,.005,.005,.022],[-1.475,.321,.303,.015],[-1.19,.57,.54,.012],[-.75,.816,.711,.041],[-.24,.965,.848,.021],[.24,.972,.873,.012],[.86,.777,.719,.118],[1.32,.502,.438,.285],[1.67,.178,.206,.411],[1.782,.02,.026,.422]]:
   naval?
   [[-1.546,.002,.002,-.035],[-1.49,.258,.222,-.044],[-1.362,.494,.439,-.025],[-1.15,.687,.637,-.02],[-.72,.919,.821,-.015],[-.12,1.04,.931,.01],[.482,.939,.855,.055],[1.004,.717,.621,.165],[1.34,.41,.325,.312],[1.45,.14,.184,.36],[1.52,.048,.083,.416]]:
   [[-1.532,.349,.359,-.021],[-1.438,.456,.441,-.02],[-1.21,.608,.588,-.046],[-.667,.848,.784,-.082],[-.05,.958,.881,-.078],[.591,.853,.79,-.006],[1.106,.62,.592,.126],[1.498,.36,.393,.219],[1.58,.331,.371,.22]]
  // Nose intake mouth size and height from the part fit (front loft station).
  if(sabre||mig){const k=K('inS',1),nx=K('noseX',0);area[0][1]*=k;area[0][2]*=k;area[0][3]+=K('inY',0);area[0][0]+=nx;area[1][0]+=nx*.5}
  // Paint is wrapped onto the loft. Both fuselage sides read correctly.
  function stroke(c,t,a,k=.002,fill=false){c.beginPath();a.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));if(fill){c.closePath();c.fillStyle=t;c.fill()}else{c.lineWidth=k;c.strokeStyle=t;c.stroke()}}
  function patch(c,t,...a){stroke(c,t,a,0,true)}
  function disk(c,t,x,y,w,h){c.fillStyle=t;c.beginPath();c.ellipse(x,y,w/2,h/2,0,0,pi*2);c.fill()}
  function star(c,x,y,w,h,t,k=0){patch(c,t,...Array.from({length:10},(_,a)=>[x+w*(a%2?.218:.5)*Math.sin(k+a*pi/5),y-h*(a%2?.218:.5)*Math.cos(k+a*pi/5)]))}
  function type(c,txt,col,x,y,w,h,reverse=false,font='900 160px Arial',border='',thick=7){
    c.save();c.font=font;c.textAlign='center';c.textBaseline='alphabetic';c.translate(x,y+h/2);c.scale((reverse?-1:1)*w/Math.max(1,c.measureText(txt).width),h/113)
    if(border){c.strokeStyle=border;c.lineWidth=thick;c.strokeText(txt,0,0)}c.fillStyle=col;c.fillText(txt,0,0);c.restore()
  }
  function us(c,x,y,w,h){
    c.fillStyle='#0b1729';c.fillRect(x-w/2,y-h*.21,w,h*.42)
    c.fillStyle=white;c.fillRect(x-w*.478,y-h*.159,w*.956,h*.318)
    c.fillStyle=red;c.fillRect(x-w*.478,y-h*.062,w*.956,h*.124)
    disk(c,'#0b1729',x,y,w*.535,h);star(c,x,y,w*.466,h*.86,white)
  }
  function warning(c,x,y,w,h,color=red){patch(c,color,[x-w/2,y-h/2],[x+w/2,y-h/2],[x,y+h/2]);patch(c,white,[x-w*.39,y-h*.39],[x+w*.39,y-h*.39],[x,y+h*.32]);patch(c,color,[x-w*.29,y-h*.31],[x+w*.29,y-h*.31],[x,y+h*.19])}
  function surface(m,draw){
    let a=m.clone()
    a.color.set(0xffffff)
    a.map=paint((c,w,h)=>{
      c.fillStyle='#'+m.color.getHexString();c.fillRect(0,0,w,h)
      for(let side of sides){c.save();c.translate(0,h*.5);c.scale(w,h*.5*side);draw(c,side<0,side);c.restore()}
    },1536,2048)
    return a
  }
  function taiwanRoundel(c,x,y,w,h){
    c.save();c.translate(x,y);c.scale(w,h)
    disk(c,'#0b284a',0,0,1,1)
    for(let j=0;j<12;j++){c.rotate(pi/6);patch(c,white,[-.068,-.236],[0,-.444],[.068,-.236])}
    disk(c,white,0,0,.413,.413);c.restore()
  }
  function checks(c,x,y,w,h,cols,rows){
    for(let j=0;j<cols;j++)for(let k=0;k<rows;k++){
      c.fillStyle=(k+j)%2?black:yellow
      c.fillRect(x+w*j/cols,y+h*k/rows,w/cols+.001,h/rows+.001)
    }
  }
  function medallion(c,x,y,w,h,rev,chips=false){
    c.save();c.translate(x,y);c.scale(w,h)
    disk(c,black,0,0,1.01,1.01);disk(c,chips?red:yellow,0,0,.978,.978)
    for(let j=0;j<(chips?8:28);j++){
      c.rotate(pi/(chips?4:14));c.fillStyle=white;c.fillRect(chips?-.104:-.018,-.474,chips?.208:.036,.105)
    }
    disk(c,black,0,0,.785,.785)
    if(chips)disk(c,red,0,0,.629,.629)
    type(c,chips?'09':'10',white,0,0,.498,.361,rev)
    c.restore()
  }
  function flash(c,x,y,w,h){
    c.save();c.translate(x,y);c.scale(w,h)
    c.beginPath();c.moveTo(.02,0)
    c.bezierCurveTo(.328,.088,.328,.282,.813,.078)
    c.bezierCurveTo(.916,.031,.975,.087,.994,.168)
    c.bezierCurveTo(.723,.073,.547,.53,.364,.33)
    c.bezierCurveTo(.383,.574,.747,.32,.96,.523)
    c.bezierCurveTo(.671,.497,.7,.912,.933,.875)
    c.bezierCurveTo(.64,1.034,.541,.621,.295,.807)
    c.bezierCurveTo(.468,.756,.446,1.074,.718,.943)
    c.bezierCurveTo(.458,1.229,.321,.94,0,1)
    c.closePath();c.strokeStyle=yellow;c.lineWidth=.054;c.stroke();c.fillStyle=flame;c.fill();c.restore()
  }
  function rainbow(c,x,y,size){
    c.save();c.translate(x,y);c.scale(size,1)
    for(let j=0;j<6;j++){c.fillStyle=['#d43345','#ffc319','#84b249','#3388c6','#873876','#a91653'][j];c.fillRect(0,.017*j,1,.018)}
    c.restore()
  }
  // Small printed emblems simplified to hair, costume and face colours.
  function motif(c,x,y,w,h,hair,clothes){
    c.save();c.translate(x,y);c.scale(w,h)
    disk(c,black,0,.284,.525,.46);disk(c,clothes,0,.242,.496,.455)
    disk(c,black,0,-.131,.91,.787);disk(c,hair,0,-.145,.875,.754)
    disk(c,'#f8d6c0',.015,-.073,.741,.529)
    patch(c,hair,[-.373,-.106],[-.334,-.375],[.37,-.345],[.345,-.145],[.046,-.25],[.072,-.143],[-.116,-.228])
    for(let j of [-1,1]){
      disk(c,hair,j*.352,.038,.221,.252);disk(c,'#312638',j*.135,-.055,.074,.113)
      disk(c,white,j*.125,-.081,.023,.032);disk(c,'#ffd3b4',j*.263,.211,.114,.11)
      disk(c,'#33243b',j*.112,.435,.157,.116)
    }
    disk(c,'#ac312f',0,.077,.107,.05);c.restore()
  }
  hull(p,surface(skin,(c,rev)=>{
    if(ashiya){
      patch(c,special,[0,1],[0,0],[.566,0],[.449,.203],[.178,.303],[.197,.503],[.338,.58],[.349,1])
      patch(c,black,[0,.833],[.428,.773],[.876,.893],[1,1],[0,1])
      patch(c,yellow,[0,.881],[.428,.826],[.807,.912],[1,1],[0,1])
      patch(c,black,[.055,0],[.079,.174],[.166,.26],[.185,0])
      patch(c,special,[.223,.341],[.496,.207],[.319,.373],[.661,.12],[.769,.307],[.596,.211],[.335,.386],[.273,.653])
      patch(c,yellow,[.247,.363],[.637,.156],[.737,.277],[.607,.192],[.279,.404])
      star(c,.175,.381,.033,.058,black);star(c,.175,.381,.029,.051,yellow)
      type(c,'802','#efe7e6',.156,.56,.079,.058,rev,'900 160px Arial',black,4)
      disk(c,white,.237,.562,.079,.13);disk(c,red,.237,.562,.073,.12)
      for(let j=0;j<2;j++)warning(c,.261+j*.107,.222-j*.041,.031,.046,white)
    }else if(commemorative){
      if(anniversary){
        patch(c,black,[.017,0],[.118,.187],[.282,.22],[.407,.169],[.589,.077],[.729,0])
        stroke(c,lineColor,[[.039,.13],[.11,.207],[.279,.23],[.5,.128],[.656,0]],.017)
        patch(c,black,[.102,.57],[.132,.526],[.509,.496],[.514,.601],[.131,.624])
      }else patch(c,black,[.049,0],[.09,.212],[.161,.26],[.192,0])
      type(c,serial,black,.174,.565,.081,.069,rev,'900 160px Arial',white,3)
      disk(c,white,.259,.546,.083,.123);disk(c,red,.259,.546,.076,.112)
      for(let j=0;j<2;j++)warning(c,.289+j*.121,.289-j*.04,.046,.05)
      c.fillStyle=black;c.fillRect(.149,.636,.085,.037)
      type(c,'RESCUE',yellow,.191,.653,.067,.021,rev)
    }else if(trainer){
      patch(c,special,[0,.573],[.176,.637],[.39,.578],[.559,.59],[.79,.583],[.886,.645],[1,.8],[1,1],[0,1])
      patch(c,special,[.073,0],[.14,.144],[.25,.195],[.425,.195],[.556,.129],[.608,0])
      if(edition==='SP444'){
        patch(c,blue,[.095,0],[.133,.235],[.234,.241],[.366,.186],[.458,.176],[.545,.034],[.55,0])
        patch(c,black,[.044,0],[.065,.105],[.125,.249],[.132,0])
      }else patch(c,black,[.055,0],[.079,.174],[.139,.281],[.225,0])
      if(sara){
        patch(c,white,[.031,.56],[.044,.585],[.069,1],[.053,1])
        flash(c,.441,.024,.418,.223)
        motif(c,.167,.506,.122,.241,'#1c6299',scarlet);return
      }
      if(mikumo){
        rainbow(c,.087,.507,.297)
        motif(c,.173,.521,.123,.211,'#9e2d39',candy)
        c.save();c.translate(.36,.23);c.rotate(-.243);type(c,'Egg Girls Collection',black,0,0,.287,.035,rev,'bold 160px serif');c.restore()
        medallion(c,.623,.214,.103,.126,rev);return
      }
      type(c,serial,black,.177,.572,.073,.064,rev)
      disk(c,red,.255,.546,.073,.125)
      for(let k=0;k<3;k++){let x=.151+k*.012;stroke(c,ink,[[x,.592],[x+.008,.572]],.002)}
      c.fillStyle=black;c.fillRect(.149,.638,.081,.033)
      type(c,'WARNING',yellow,.189,.651,.069,.018,rev)
      warning(c,.414,.22,.042,.035,'#777b81')
    }else if(taiwan){
      patch(c,'#0e315c',[0,0],[.452,0],[.493,.134],[.221,.301],[.154,.38],[.079,.757],[0,.805])
      for(let j=0;j<2;j++){disk(c,slate,.25,.39+j*.074,.071,.03);disk(c,black,.219,.39+j*.074,.018,.019)}
      type(c,'373',black,.411,.484,.201,.127,rev)
      checks(c,.525,0,.137,1,4,24)
      stroke(c,red,[[.806,0],[.806,1]],.006)
      taiwanRoundel(c,.736,.491,.124,.171)
    }else if(sabre){
      patch(c,navy,[.043,0],[.175,.117],[.322,.192],[.598,.18],[.767,.206],[.974,.137],[1,0])
      patch(c,navy,[.198,.484],[.646,.412],[.865,.426],[1,.424],[1,.597],[.773,.528],[.593,.514])
      c.fillStyle='#'+skin.color.getHexString();c.fillRect(.361,.394,.232,.167)
      type(c,'966',black,.478,.464,.216,.126,rev)
      stroke(c,red,[[.76,0],[.762,.765]],.004);disk(c,white,.761,.453,.124,.223);disk(c,red,.761,.453,.118,.214)
      warning(c,.626,.326,.068,.079)
      for(let y of [.392,.533]){disk(c,'#ebedf1',.284,y,.095,.041);disk(c,'#949ca6',.28,y,.089,.031)}
      patch(c,black,[0,0],[.031,0],[.036,.165],[0,.232])
    }else if(harrier){
      patch(c,olive,[0,0],[.28,0],[.29,.162],[.246,.316],[.191,.344],[.153,.311],[.045,.347],[0,.315])
      patch(c,olive,[.031,.67],[.191,.515],[.319,.439],[.59,.529],[.788,.388],[.899,.211],[.894,.512],[.59,.695],[.28,.814],[.019,.772])
      patch(c,white,[0,.69],[.196,.704],[.346,.659],[.701,.647],[.951,.664],[1,.547],[1,1],[0,1])
      stroke(c,red,[[.416,0],[.419,.12],[.651,.12],[.66,0]],.006)
      type(c,'X',red,.509,.045,.044,.066,rev,'bold 160px Arial',white)
      type(c,'VMA-231 VELTA',black,.543,.145,.202,.032,rev)
      type(c,'4','#0067af',.122,.443,.076,.129,rev,'900 160px Arial',white,2)
      warning(c,.306,.332,.048,.05);stroke(c,black,[[.212,.317],[.235,.322],[.229,.39],[.198,.395]],.012);stroke(c,red,[[.217,.328],[.211,.383]],.011)
    }else if(naval){
      patch(c,white,[0,.616],[.401,.546],[.68,.551],[1,.553],[1,1],[0,1])
      patch(c,'#ffefe4',[0,0],[.042,0],[.068,.345],[.091,.536],[.047,.764],[0,.837])
      patch(c,black,[.033,0],[.067,.149],[.223,.241],[.394,.196],[.464,0])
      type(c,'515',black,.23,.472,.147,.074,rev)
      disk(c,'#142d4d',.395,.321,.105,.113)
      patch(c,yellow,[.35,.325],[.42,.267],[.389,.32],[.425,.35])
      for(let j=0;j<4;j++)disk(c,yellow,.367+j*.012,.295-.004*j,.006,.007)
      type(c,'NAVY',black,.677,.479,.172,.095,rev,'bold 160px Arial')
      type(c,'USS MIDWAY',black,.682,.385,.187,.036,rev);us(c,.761,.279,.154,.12)
      stroke(c,red,[[.535,.361],[.535,.504]],.019);patch(c,red,[.511,.497],[.563,.497],[.535,.56])
      type(c,'D',white,.535,.381,.015,.024,rev)
      c.fillStyle=yellow;c.fillRect(.586,.319,.13,.02)
    }else if(claire){
      for(let j=0;j<9;j++){
        c.fillStyle=j%2?black:'#ac1826';c.fillRect(.084,j/9,.089,.114)
        c.save();c.translate(.128,(j+.5)/9);c.rotate(-pi/2);type(c,String(j||9).padStart(2,'0'),white,0,0,.081,.043,rev);c.restore()
      }
      medallion(c,.74,.325,.186,.211,rev,true)
      c.save();c.translate(.445,.313);c.rotate(.57);type(c,'CLAIRE',ink,0,-.023,.14,.04,rev);type(c,'FROST',ink,0,.026,.131,.041,rev);c.restore()
      c.save();c.translate(.29,.363);c.rotate(.196);c.fillStyle='#d9e3ef';c.fillRect(-.072,-.106,.144,.212)
      for(let k of [-1,1])disk(c,black,k*.039,-.122,.028,.092)
      motif(c,0,.006,.137,.187,'#856b85',black);c.restore()
    }else{
      type(c,'15','#a0081d',.217,.468,.181,.193,rev,'900 160px Arial','#181923',6)
      for(let j of [0,1,2])star(c,.714,.318,.193-j*.019,.266-j*.025,[black,white,red][j],-.26)
      stroke(c,'#999ea3',[[.123,0],[.123,1]],.0016)
    }
    for(let x of [.721,.906]){stroke(c,'#3035434f',[[x,0],[x,1]],.001);for(let k=0;k<45;k++)disk(c,'#26283363',x+.005,k/45,.0024,.0027)}
  }),area,72,26,sabre||mig?'ports':'both')
  // Intake and exhaust wells
  function port(g,x,y,z,r,depth,lip,oval=1,sign=-1,tube=.073){
    let a=group(g,x,y,z);a.rotation.y=sign<0?0:pi;a.scale.y=oval
    let ring=part(mesh(a,new T.TorusGeometry(r*(.998-tube),r*tube,10,56),lip,0,0,0),'body');ring.rotation.y=pi/2
    let inner=mat(0x23272c,.15,.54);inner.side=T.DoubleSide
    let well=mesh(a,new T.CylinderGeometry(r*.87,r*.69,depth,48,1,true),inner,depth*.5,0,0);well.rotation.z=pi/2
    cyl(a,0x090b11,depth,0,0,r*.72,.017,'x')
  }
  if(sabre||mig){
    PART='intake';port(p,area[0][0]-.003,area[0][3],0,area[0][2],.246,aluminium,area[0][1]/area[0][2],-1,K('lipT',.073));PART=''
    if(mig){box(p,aluminium,-1.457,-.019,0,.05,.649,.029);cyl(p,dark,-1.497,.356,0,.049,.072,'x')}
    else{const k=K('inS',1);ball(p,dark,area[0][0]+.018,area[0][3]+.938*area[0][1],0,.095*k,.06*k,.118*k)}  // ranging radome rides on the upper lip
    let a=area.at(-1);PART='nozzle';port(p,a[0],a[3],0,a[2],.28,dark,a[1]/a[2],1);PART=''
  }
  if(trainer||harrier)rod(p,steel,[trainer?-1.608:-1.55,trainer?-.073:.024,0],[trainer?-2.087:-1.91,trainer?-.094:.021,0],.015)
  if(trainer)rod(p,B,[-1.61,-.073,0],[-2.018,-.088,0],.02)
  if(naval)loop(p,grey,[[-1.228,.343,0],[-1.614,.741,0],[-1.776,.727,0]],.039)
  if(naval)cyl(p,dark,-1.789,.721,0,.031,.061,'x')
  if(edition==='SP444'){
    // Recess the cockpit opening into the T-4, retaining the solid coaming.
    const fuselage=p.children[0],geo=fuselage.geometry,pos=geo.attributes.position
    const interior=[]
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
      const r=Math.hypot((x+.935)/.535,z/.294)
      const inside=y>.06?1-T.MathUtils.smoothstep(r,.8,1.07):0
      if(inside>0)pos.setY(j,y-inside*Math.max(0,y-.236))
      const shade=1-.95*inside
      interior.push(shade,shade,shade)
    }
    geo.computeVertexNormals()
    geo.setAttribute('color',new T.Float32BufferAttribute(interior,3))
    fuselage.material.vertexColors=true
    const suit=mat(0x075797,.22,.34),piping=mat(0x084075,.18,.45),seat=mat(0x303d48,.11,.5)
    ball(p,seat,-.931,.218,0,.509,.089,.238)
    ball(p,seat,-.601,.518,0,.167,.308,.248).rotation.z=-.272
    ball(p,0x18191f,-1.297,.345,0,.112,.059,.249).rotation.z=.177
    ball(p,0x282b31,-1.27,.307,0,.115,.086,.206)
    // Scale the figure independently of the aircraft and keep the head a separate part.
    const figure=group(p,-.913,1.062,0)
    const head=group(figure,-.047,0,0)
    head.rotation.y=.063
    const skinTone=0xffceb0,hair=mat(0x492d2d,.055,.52),locks=mat(0x492c29,.06,.49)
    function section(parent,material,rows,face=false){
      // Horizontal sections through the resin parts, from bottom to top.
      let pts=[],uv=[],ids=[],steps=face?88:48
      const values=rows[0].map((_,j)=>new T.CatmullRomCurve3(rows.map(r=>new T.Vector3(r[0],r[j]||0,0)),false,'catmullrom',.4))
      let levels=(rows.length-1)*5
      for(let k=0;k<=levels;k++){
        const [y,cx,rx,rz,cz]=values.map(s=>s.getPoint(k/levels).y)
        for(let j=0;j<=steps;j++){
          const a=(j/steps-.5)*2*pi,idx=pts.length/3
          const chin=face?.025*Math.max(0,-y-.098)*3*Math.pow(Math.max(0,Math.cos(a)),3):0
          pts.push(cx-rx*Math.cos(a)-chin,y,(cz||0)+rz*Math.sin(a))
          uv.push(.5+a/2.7,(y+.43)/.86)
          if(k&&j)ids.push(idx-steps-2,idx-steps-1,idx,idx-steps-2,idx,idx-1)
        }
      }
      let g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(ids);g.computeVertexNormals()
      return mesh(parent,g,material,0,0,0)
    }
    const cheeks=mat(0xffffff,.01,.57)
    cheeks.map=paint((c,w,h)=>{
      c.fillStyle='#ffceb1';c.fillRect(0,0,w,h)
      c.scale(w/1024,h/860)
      for(let s of sides){
        c.save();c.translate(512,0);c.scale(s,1)
        let g=c.createRadialGradient(257,658,4,257,658,107)
        g.addColorStop(0,'#e3685b9c');g.addColorStop(1,'#e9776a00')
        c.fillStyle=g;c.fillRect(129,501,266,302)
        disk(c,'#fffcf4',267,649,26,21)
        c.fillStyle='#fff7f3';c.beginPath();c.moveTo(103,538)
        c.bezierCurveTo(97,422,296,431,272,572)
        c.bezierCurveTo(255,656,93,634,103,538);c.fill()
        g=c.createLinearGradient(0,446,0,618)
        g.addColorStop(0,'#23191b');g.addColorStop(.61,'#763225');g.addColorStop(1,'#bb6229')
        disk(c,'#301e1d',187,539,145,165);disk(c,g,187,536,137,161)
        disk(c,'#cc743e',184,592,69,29)
        disk(c,'#fffdf9',179,543,32,45);disk(c,'#fff7f1',139,501,28,12);disk(c,'#ffeace',231,582,14,15)
        c.fillStyle='#2c1a1c';c.beginPath();c.moveTo(99,527)
        c.bezierCurveTo(96,436,192,412,263,457);c.lineTo(292,454);c.lineTo(279,475)
        c.lineTo(305,489);c.lineTo(288,502);c.lineTo(274,561)
        c.bezierCurveTo(275,442,132,429,99,527);c.fill()
        c.beginPath();c.moveTo(73,377);c.quadraticCurveTo(156,308,255,369)
        c.quadraticCurveTo(152,331,73,377);c.fill()
        stroke(c,'#52322b',[[110,471],[130,448]],6)
        c.restore()
      }
      c.beginPath();c.moveTo(477,732);c.quadraticCurveTo(512,762,547,732)
      c.strokeStyle='#602f26';c.lineWidth=6;c.lineCap='round';c.stroke()
    },1024,860)
    section(head,cheeks,[[-.416,-.18,.002,.002],[-.397,-.159,.112,.124],[-.347,-.127,.229,.244],[-.272,-.098,.305,.343],[-.192,-.079,.343,.379],[-.028,-.049,.381,.404],[.17,-.029,.374,.396],[.322,-.018,.265,.265],[.382,.001,.001,.001]],true)
    // Bob, ears, tapered side pieces and swept fringe.
    section(head,locks,[[-.34,.235,.002,.002],[-.266,.261,.095,.268],[-.071,.212,.205,.436],[.125,.128,.295,.491],[.32,.064,.317,.416],[.486,.032,.208,.23],[.527,.013,.002,.002]])
    for(let s of sides){
      ball(head,skinTone,-.041,-.128,.38*s,.088,.105,.064)
      section(head,hair,[[-.318,.16,.002,.002,.395*s],[-.255,.204,.091,.055,.412*s],[-.096,.186,.201,.089,.425*s],[.144,.112,.204,.083,.417*s],[.336,.062,.187,.097,.314*s],[.467,.031,.092,.073,.194*s],[.498,.032,.002,.002,.126*s]])
      section(head,locks,[[-.198,-.135,.001,.001,s*.391],[-.088,-.115,.05,.042,s*.387],[.109,-.085,.102,.084,s*.371],[.265,-.045,.05,.034,s*.316],[.391,-.011,.001,.001,s*.26]])
    }
    ball(head,hair,-.066,.233,0,.356,.293,.444)
    // The scarlet headband follows an arch just behind the fringe.
    const bandPts=[],bandUV=[],bandCells=[]
    for(let k=0;k<=56;k++)for(let j=0;j<=6;j++){
      const t=(k/56-.5)*pi*1.123,u=j/6,n=bandPts.length/3
      const a=Math.cos(t),b=Math.sin(t),z=.481-.016*(1-u)**2-.126*Math.max(0,.314-a)
      bandPts.push(-.176+.122*u,.166+(.382-.01*(1-u)**2)*a,z*b)
      bandUV.push(u,k/56)
      if(k&&j)bandCells.push(n-8,n-7,n,n-8,n,n-1)
    }
    let band=new T.BufferGeometry();band.setAttribute('position',new T.Float32BufferAttribute(bandPts,3));band.setAttribute('uv',new T.Float32BufferAttribute(bandUV,2));band.setIndex(bandCells);band.computeVertexNormals()
    let satin=mat(0xce1d27,.12,.39);satin.side=T.DoubleSide
    mesh(head,band,satin,0,0,0)
    section(head,hair,[[-.026,-.168,.001,.001,.552],[.036,-.215,.074,.112,.411],[.122,-.272,.115,.163,.296],[.241,-.312,.121,.196,.18],[.349,-.303,.107,.181,.088],[.439,-.249,.092,.132,.015],[.493,-.174,.008,.01,-.016]])
    section(head,hair,[[.034,-.334,.003,.002,-.347],[.126,-.329,.079,.093,-.328],[.289,-.328,.108,.121,-.225],[.42,-.237,.103,.112,-.135],[.478,-.176,.001,.001,-.034]])
    section(head,hair,[[.029,-.449,.002,.001,.085],[.08,-.456,.046,.101,.005],[.161,-.448,.073,.142,-.08],[.29,-.394,.101,.157,-.135],[.399,-.311,.093,.147,-.112],[.474,-.209,.078,.089,-.042],[.496,-.173,.003,.004,-.029]])
    section(figure,suit,[[-.813,0,.012,.013],[-.734,0,.143,.179],[-.527,0,.142,.182],[-.436,0,.086,.102],[-.404,0,.012,.014]])
    ball(figure,0xe7eff2,-.085,-.455,0,.089,.099,.089)
    rod(figure,piping,[-.154,-.756,0],[-.133,-.546,0],.012)
    box(figure,B,-.132,-.604,.077,.023,.044,.085)
    for(let s of sides){
      rod(figure,suit,[.005,-.54,s*.154],[-.086,-.717,s*.193],.061)
      ball(figure,suit,.004,-.541,s*.149,.066,.079,.063)
      cyl(figure,piping,-.005,-.527,s*.209,.042,.013,'z')
      cyl(figure,S,-.005,-.527,s*.218,.029,.009,'z')
      rod(figure,piping,[-.147,-.549,0],[-.111,-.465,.104*s],.017)
    }
    cyl(figure,steel,-.131,-.594,-.085,.036,.018,'x')
    cyl(figure,0x0d5291,-.143,-.594,-.085,.028,.01,'x')
  }else{
  // Longitudinal windscreen profiles (station, sill, crown height, half breadth, rake).
  const cage=trainer?
    [[-1.502,.101,.092,.15,.012],[-1.429,.153,.59,.35,.099],[-1.325,.222,.702,.461,.095],[-1.183,.322,.789,.504,.044],[-1.02,.397,.854,.512,.052],[-.841,.509,.776,.492,0],[-.673,.575,.695,.468,-.012],[-.554,.631,.574,.438,.013],[-.371,.719,.37,.41,.005],[-.214,.834,.107,.281,0]]:
    sabre?
    [[-1.111,.486,.106,.227,.047],[-1.029,.499,.389,.311,.146],[-.929,.524,.534,.372,.138],[-.768,.549,.604,.417,.066],[-.583,.577,.601,.412,0],[-.41,.627,.504,.391,0],[-.225,.709,.344,.351,0],[-.065,.792,.123,.26,0]]:
    harrier?
    [[-1.353,.31,.111,.227,.04],[-1.237,.346,.439,.368,.123],[-1.091,.396,.654,.434,.174],[-.9,.498,.674,.465,.109],[-.711,.589,.627,.447,.01],[-.541,.706,.426,.439,0],[-.402,.837,.181,.354,0]]:
    naval?
    [[-1.34,.505,.102,.241,.05],[-1.254,.535,.429,.417,.162],[-1.12,.55,.692,.518,.221],[-.918,.618,.772,.565,.107],[-.716,.695,.742,.579,0],[-.56,.775,.602,.551,0],[-.365,.855,.381,.473,-.022],[-.28,.923,.19,.37,0]]:
    [[-1.079,.534,.073,.225,.031],[-.964,.579,.377,.291,.121],[-.852,.601,.538,.345,.135],[-.674,.661,.595,.354,.07],[-.513,.709,.568,.351,.022],[-.364,.743,.453,.337,.01],[-.208,.777,.315,.319,0],[-.086,.816,.147,.286,0]]
  // Bubble placement and proportions from the part fit: shift, length about the windscreen, crown height, width.
  {const cx=K('cx',0),cl=K('cl',1),cy=K('cy',0),ch=K('ch',1),cw=K('cw',1),x0=cage[0][0]
   cage.forEach(r=>{r[0]=x0+(r[0]-x0)*cl+cx;r[1]+=cy;r[2]*=ch;r[3]*=cw;r[4]*=cl})}
  let cp=(j,t)=>{let [x,y,h,d,dx]=cage[j],f=Math.sin(t);return [x+dx*f,y+h*f,d*Math.cos(t)]}
  let points=[],cells=[]
  for(let k=0;k<cage.length;k++)for(let j=0;j<=36;j++){
    let n=points.length/3;points.push(...cp(k,pi*j/36))
    if(k&&j)cells.push(n-38,n-37,n,n-38,n,n-1)
  }
  glass.opacity=trainer?.388:.671;glass.color.set(trainer?0x527187:0x252634);glass.side=T.DoubleSide
  let cg=new T.BufferGeometry()
  cg.setAttribute('position',new T.Float32BufferAttribute(points,3));cg.setIndex(cells);cg.computeVertexNormals()

  PART='canopy'
  mesh(p,cg,glass,0,0,0)
  let frame=trainer?(feature?mat(special):0x0063aa):sabre?0xa6aab2:skin
  for(let j of (trainer?[0,2,6,9]:mig?[0,2,5,7]:[0,2,cage.length-1]))
    loop(p,frame,Array.from({length:37},(_,k)=>cp(j,k*pi/36)),j==2?(trainer?.027:.033):.017)
  for(let side of sides){
    loop(p,frame,cage.map((v,k)=>cp(k,side>0?0:pi)),.023)
    if(!trainer)loop(p,frame,[cp(0,side>0?.22:pi-.22),cp(1,side>0?.591:pi-.591),cp(2,side>0?.942:pi-.942)],.023)
  }
  if(naval)loop(p,frame,[cp(0,pi/2),cp(1,pi/2),cp(2,pi/2)],.024)
  PART=''
  let deck=group(p,(cage[0][0]+cage.at(-1)[0])*.5,(cage[0][1]+cage.at(-1)[1])*.5,0)
  deck.rotation.z=trainer?.463:harrier?.487:.323
  ball(deck,0x2e3840,0,.02,0,(cage.at(-1)[0]-cage[0][0])*.52,.136,cage[3][3]*.94)
  if(trainer){
    ball(p,feature?trim:0x1267a1,-1.362,.128,0,.159,.094,.265)
    aviator(p,-.836+K('cx',0),.838+K('cy',0),0,.295,feature?mat(ashiya?0x666673:commemorative?0x505865:special):0x142e52,0x0f1723,ashiya?0x464f2d:feature?0x34393e:0x296098)
    ball(p,grey,-1.308,.337,0,.115,.12,.28)
    // the kit's helmet decal: the team name in yellow script, in two lines, on each side of the helmet
    if(!feature)for(let s of sides)for(const [t,x,y,w] of [['Blue',-.9,1.098,.088],['Impulse',-.855,1.06,.13]]){
      let crest=label(p,t,x,y,s*.237,w,.047,'#ffe147',s>0?0:pi,'italic 700 170px Georgia, "Times New Roman", serif');crest.rotation.x=-.56*s}
  }else{
    for(let n of naval?[-1,1]:[0]){
      let x=(naval?-.57:mig?-.437:-.51)+K('cx',0),y=(naval?1.117:mig?.992:.932)+K('cy',0)
      box(p,0x303138,x,y,n*.208,.163,.246,naval?.235:.296).rotation.z=-.15
      box(p,0x252932,x-.061,y-.064,n*.208,.141,.248,naval?.243:.31).rotation.z=-.15
    }
  }
  }
  function fin(coords,draw){
    let m=part(poly(p,skin,coords,.065,true),'fin')
    let a=m.geometry.attributes.position,u=m.geometry.attributes.uv
    let xs=coords.map(v=>v[0]),ys=coords.map(v=>v[1]),l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),t=Math.max(...ys)
    for(let k=0;k<a.count;k++)u.setXY(k,(a.getX(k)-l)/(r-l),1-(t-a.getY(k))/(t-b))
    let pa=m.material.clone();pa.color.set(0xffffff)
    pa.map=paint((c,w,h)=>{c.scale(w,h);c.fillStyle='#'+skin.color.getHexString();c.fillRect(0,0,1,1);draw(c)},768,768)
    m.material=pa
    for(let side of sides){
      let g=group(p,0,0,.056*side);if(side<0)g.rotation.y=pi
      let mark=(txt,x,y,w,h,col='#14171d',font)=>label(g,txt,(l+(r-l)*x)*side,t-(t-b)*y,0,w,h,col,0,font)
      if(ashiya){
        mark('16-5802',.647,.633,.441,.144,'#e3e2df')
        mark('10th ANNIVERSARY',.63,.442,.396,.039,'#ffffff')
      }else if(anniversary){
        mark(ruby?'86-5612':'96-5778',.626,.635,.419,.105,'#e1e1db');mark(ruby?'32nd HIKOTAI':'31st HIKOTAI',.661,.454,.362,.04,'#f0f0ed')
      }else if(testUnit){
        // kit sheet: the serial sits forward on the fin over the white flight paths, the italic 60 at the trailing edge
        mark('56-5601',.44,.575,.58,.15);mark('60',.84,.51,.14,.1,'#ececE8','italic 900 180px Arial')
      }else if(sara){mark('06',.719,.446,.268,.243,'#eaeef1').rotation.z=-.179*side}
      else if(trainer&&!mikumo){mark(witch?'2':'6',.776,.212,.16,.293,'#ebf3f9').rotation.z=-.288*side;mark(witch?'46-5731':'26-5805',.667,.671,.418,.114)}
      if(sabre&&!taiwan)mark('02-7966',.575,.55,.429,.121)
      if(harrier){mark('WF',.512,.407,.353,.257,'#197ac0');mark('159252',.51,.553,.316,.096);mark('MARINES',.472,.64,.437,.099)}
      if(naval){mark('N',.748,.461,.16,.264,'#f9b620');mark('F',.622,.461,.144,.264);mark('151826',.702,.628,.317,.089);mark('15',.904,.301,.137,.092)}
    }
  }
  if(trainer)fin([[.632,.602],[1.386,1.64],[1.445,1.676],[1.782,1.676],[1.597,.341],[1.019,.316]],c=>{
    if(ashiya){
      c.fillStyle=special;c.fillRect(0,0,1,1)
      patch(c,white,[0,.414],[1,.42],[1,.47],[0,.58])
      disk(c,white,.733,.242,.181,.131);disk(c,blue,.733,.242,.155,.116);disk(c,white,.733,.242,.098,.065)
      stroke(c,white,[[.562,.196],[.725,.27],[.9,.194]],.017)
    }else if(anniversary){
      c.fillStyle=black;c.fillRect(0,0,1,1)
      patch(c,lineColor,[0,0],[1,0],[1,.465],[0,.481])
      // The 778 guide has an all-blue fin cap; only 612 carries the brighter red tip.
      if(ruby){c.fillStyle='#e52c28';c.fillRect(0,0,1,.093)}
      c.save();c.translate(.191,.352);c.transform(1,-.117,-.532,1,0,0)
      for(let k=0;k<4;k++)for(let j=0;j<16;j++){c.fillStyle=(k+j)%2?black:yellow;c.fillRect(.055*j,.036*k,.056,.037)}c.restore()
    }else if(testUnit){
      c.fillStyle=orange;c.fillRect(0,0,1,.109)
      for(let j=0;j<4;j++)stroke(c,white,[[.447+.023*j,.753],[.457+.036*j,.6],[.585+.069*j,.409]],.011)
      disk(c,navy,.748,.287,.186,.147);disk(c,'#a5c3df',.748,.287,.144,.116);stroke(c,navy,[[.633,.343],[.834,.24]],.025)
    }else if(sara){
      c.fillStyle=special;c.fillRect(0,0,1,1)
      for(let j of [.235,.312])stroke(c,white,[[0,j+.097],[1,j-.078]],.036)
    }else if(mikumo){
      c.fillStyle=candy;c.fillRect(0,0,1,1)
      patch(c,black,[0,.266],[1,.17],[1,.543],[0,.677])
      patch(c,white,[0,0],[1,0],[1,.178],[0,.296])
      medallion(c,.672,.506,.279,.243,false)
    }else patch(c,blue,[0,0],[1,0],[1,.459],[0,.605])
    stroke(c,ink,[[1,.081],[.913,.081],[.762,.721],[.886,.741]],.009)
  })
  if(sabre)fin([[.564,.573],[1.367,1.678],[1.43,1.721],[1.651,1.721],[1.384,.381],[1,.224]],c=>{
    if(taiwan){
      checks(c,0,0,1,.241,19,4);taiwanRoundel(c,.656,.405,.17,.146)
      return
    }
    patch(c,navy,[0,.753],[.717,.613],[1,0],[1,1],[0,1])
    patch(c,navy,[.427,.316],[.994,.089],[.997,.193]);patch(c,navy,[.322,.525],[.974,.294],[1,.361])
    stroke(c,red,[[.349,.575],[.391,.928]],.022)
  })
  if(harrier)fin([[.251,.605],[.898,1.129],[1.324,1.727],[1.463,1.768],[1.959,1.781],[1.689,.477]],c=>{
    patch(c,olive,[0,.639],[.322,.601],[.55,.687],[.782,.593],[.964,.693],[1,1],[0,1])
    patch(c,'#125695',[.783,.064],[.946,.064],[.807,.938],[.651,.938])
    for(let j=0;j<5;j++)star(c,.849-.0218*j,.127+.154*j,.092,.118,white)
  })
  if(naval)fin([[.39,.59],[.901,1.536],[1.02,1.692],[1.158,1.759],[1.58,1.785],[1.502,.397],[1.106,.322]],c=>{
    patch(c,white,[.911,0],[1,0],[1,1],[.877,1])
    patch(c,'#118652',[.298,.151],[.955,.018],[.955,.154],[.317,.251])
    stroke(c,yellow,[[.035,.552],[.315,.161],[.982,.01],[.985,.152],[.315,.234],[.065,.591],[.85,.581]],.031)
    for(let j=0;j<4;j++)star(c,.482+.132*j,.151-.018*j,.094,.091,yellow)
    patch(c,'#848c96',[.811,.208],[1,.184],[1,.389],[.814,.389])
  })
  if(mig){
    fin([[.375,.779],[1.445,1.815],[1.54,1.869],[1.983,1.869],[1.458,.266],[1.006,.266]],c=>{
      if(!claire)for(let j=0;j<3;j++)star(c,.523,.427,.367-.03*j,.389-.032*j,[black,white,red][j],.243)
      stroke(c,'#767e87',[[.883,0],[.603,.951]],.005)
    })
    rod(p,aluminium,[.311,.857,0],[.938,.855,0],.028)
  }
  function wing(g,shape,m,h,draw){
    let panel=poly(g,m,shape,h)
    let a=panel.geometry.attributes.position,u=panel.geometry.attributes.uv
    let xs=shape.map(v=>v[0]),ys=shape.map(v=>v[1]),l=Math.min(...xs),r=Math.max(...xs),b=Math.min(...ys),t=Math.max(...ys)
    for(let k=0;k<a.count;k++)u.setXY(k,(a.getX(k)-l)/(r-l),1-(t-a.getY(k))/(t-b))
    let pa=m.clone();pa.color.set(0xffffff)
    pa.map=paint((c,w,h)=>{c.scale(w,h);c.fillStyle='#'+m.color.getHexString();c.fillRect(0,0,1,1);draw(c)},512,768)
    panel.material=pa
  }
  for(let s of sides){
    let flank=group(p);flank.scale.z=s
    let mount=part(group(flank,0,trainer?.301:sabre?-.278:harrier?.973:naval?-.044:-.24,0),'wing')
    mount.rotation.x=trainer?.125:sabre?-.031:harrier?.42:naval?-.02:.032
    if(trainer)wing(mount,[[-.679,.612],[-.369,1.247],[-.027,2.088],[.278,2.127],[.273,.684]],skin,.037,c=>{
      if(ashiya){
        patch(c,special,[0,0],[1,0],[.608,1],[0,1])
        patch(c,yellow,[.635,.24],[.23,1],[.514,1])
        disk(c,white,.731,.201,.234,.152);disk(c,red,.731,.201,.212,.14)
        return
      }
      if(sara||mikumo){
        c.fillStyle=white;c.fillRect(0,0,1,1);patch(c,special,[0,0],[.861,0],[.43,1],[0,1])
        if(sara){flash(c,1,.9,-.466,-.809);c.save();c.translate(.561,.388);c.rotate(-1.173);type(c,'SARA MAYUKI',white,0,0,.521,.058,s<0);c.restore()}
        else patch(c,black,[.714,0],[.829,0],[.455,1],[.36,1])
        return
      }
      if(commemorative){c.fillStyle=orange;c.fillRect(0,0,1,.054)}
      if(anniversary){patch(c,black,[.291,.11],[.656,.123],[.276,.944],[0,.906]);stroke(c,lineColor,[[.56,.131],[.215,.932]],.084)}
      disk(c,red,.703,.214,.248,.171)
      if(!commemorative)patch(c,blue,[.266,.662],[1,.416],[1,.293])
      stroke(c,slate,[[.226,.534],[.655,.031],[.892,.03],[.865,.924]],.009)
      stroke(c,slate,[[.205,.579],[.996,.551]],.009)
    })
    if(sabre)wing(mount,[[-.631,.591],[.335,2.354],[.397,2.401],[.886,2.401],[.953,2.322],[.605,.582]],skin,.044,c=>{
      if(taiwan){
        checks(c,.118,.052,.896,.194,16,4);taiwanRoundel(c,.572,.391,.28,.224)
        stroke(c,navy,[[.418,.003],[1,.003]],.024);return
      }
      disk(c,red,.549,.379,.263,.23);stroke(c,navy,[[.438,.242],[1,.21]],.016)
      patch(c,navy,[.513,0],[.982,.078],[1,.145],[.318,0]);stroke(c,ink,[[.897,0],[.692,.967]],.004)
    })
    if(harrier)wing(mount,[[-.363,.3],[.177,2.322],[.697,2.322],[.772,.398]],skin,.043,c=>{
      patch(c,olive,[.42,0],[.411,.223],[.668,.4],[.554,.747],[.642,.79],[1,.56],[1,.039]);stroke(c,ink,[[.848,.056],[.824,.936]],.006)
      if(s===-1){c.save();c.translate(.529,.338);c.rotate(-pi/2);type(c,'MARINES',black,0,0,.447,.127);c.restore()}else us(c,.689,.303,.442,.149)
    })
    if(naval)wing(mount,[[-.317,.6],[.157,2.574],[.237,2.628],[.819,2.628],[.989,.663]],skin,.038,c=>{
      stroke(c,slate,[[.728,0],[.852,.891]],.007);stroke(c,ink,[[.214,.225],[.989,.225]],.003)
      if(s===-1){c.save();c.translate(.578,.126);c.rotate(-pi/2);type(c,'NF',black,0,0,.144,.263);c.restore()}else us(c,.57,.245,.426,.147)
    })
    if(mig)wing(mount,[[-.582,.658],[.207,2.424],[.281,2.501],[.717,2.511],[.788,2.467],[.559,.611]],skin,.037,c=>{
      if(claire){
        c.fillStyle=black;c.fillRect(0,.393,1,.232);c.fillStyle=red;c.fillRect(0,.625,1,.337)
        medallion(c,.618,.248,.33,.229,s<0,true)
      }else for(let j=0;j<3;j++)star(c,.624,.225,.412-.032*j,.33-.033*j,[black,white,red][j],-pi/2)
      stroke(c,ink,[[.885,0],[.736,1]],.005);stroke(c,ink,[[.528,.07],[.991,.055]],.005)
    })
    if(mig||naval)for(let k of [.34,.582]){
      let z=mig?.717+k*1.53:.717+k*1.65,x=mig?-.546+k*.7:-.25+k*.393
      ball(mount,skin,(x+.62)/2,.047,z,(.64-x)/2,.031,.012)
    }
    // The Sabre and MiG carry their tailplanes on the fin. The other
    // three roots seat on the tapered tail cone, with separate tip droop.
    const tail=part(group(flank,0,mig?1.224:harrier?.584:sabre?.692:naval?.398:.361,0),'htail')
    tail.rotation.x=trainer?.158:harrier?.244:sabre?-.047:naval?0:.032
    const pts=trainer?[[1.045,.229],[1.496,1.039],[1.785,1.026],[1.562,.113]]:
      sabre?[[.974,.006],[1.518,1.193],[1.836,1.168],[1.445,.007]]:
      harrier?[[1.128,.21],[1.595,1.344],[1.908,1.312],[1.648,.075]]:
      naval?[[.988,.235],[1.463,1.323],[1.677,1.301],[1.414,.089]]:
      [[.929,.001],[1.514,1.276],[1.791,1.269],[1.534,.003]]
    wing(tail,pts,skin,.02,c=>{
      if(claire){c.fillStyle=s>0?red:black;c.fillRect(0,0,1,.782)}
      if(anniversary){patch(c,black,[0,0],[.877,0],[.346,1],[0,1]);patch(c,lineColor,[.496,0],[.62,0],[.195,1],[.091,1])}
      if(sara||mikumo){patch(c,special,[0,0],[.729,0],[.24,1],[0,1]);if(sara)flash(c,1,0,-.455,1);else patch(c,black,[.71,0],[.82,0],[.27,1],[.124,1])}
      if(ashiya){patch(c,special,[0,0],[1,0],[1,.091],[.252,1],[0,1]);patch(c,white,[.564,.089],[.93,.09],[.249,.937])}
      if((trainer&&!sara&&!mikumo&&!ashiya)||(sabre&&!taiwan))patch(c,commemorative?orange:navy,[0,0],[1,0],[1,.083],[0,.167])
      stroke(c,'#53586466',[[.934,0],[.671,1]],.005)
    })
    if(mig||sabre){
      let tank=group(flank,mig?.056:.22,mig?-.638:-.57,mig?1.461:1.143)
      let tMat=taiwan?aluminium:claire?mat(s<0?red:black,.25,.33):mig?aluminium:mat(0xb71824,.16,.34)
      hull(tank,tMat,[[-.62,.004,.005],[-.537,.136,.127],[-.292,.186,.175],[.107,.178,.172],[.47,.102,.102],[.721,.005,.005]])
      box(tank,skin,-.033,.217,0,.507,.167,.077)
      if(mig)tank.scale.set(1.04,1.27,1.18);if(sabre&&!taiwan)label(p,'Blue Impulse',.114,-.544,s*1.319,.407,.066,'#f1f2f3',s===1?0:pi)
    }
    if(naval){
      let rack=group(flank,.147,-.396,1.981)
      poly(rack,skin,[[-.298,.015],[-.19,.387],[.099,.392],[.341,.057]],.109,true)
      box(rack,0x3e4349,.02,-.035,0,.56,.11,.15)  // ejector rack beam: the bombs hang from it, the pylon carries it
      for(let j=0;j<3;j++){
        let munition=group(rack,0,j===1?-.161:-.033,(j-1)*.142)
        ball(munition,0x323735,0,0,0,.482,.084,.084)
        ball(munition,0xebb21b,-.423,0,0,.081,.048,.048)
        cyl(munition,0x303433,.391,0,0,.042,.171,'x',.072)
        for(let a=0;a<4;a++){let f=group(munition);f.rotation.x=pi*a/2;box(f,0x363b42,.413,.077,0,.139,.073,.011)}
      }
    }
    // Curved side nacelles with paired inlet, exhaust and markings.
    if(trainer||harrier||naval){
      let nacelle=group(flank,0,trainer?-.123:harrier?.084:-.537,trainer?.852:harrier?.843:.792)
      let shell=trainer?
        [[-.798,.215,.136],[-.712,.323,.175],[-.537,.485,.273],[.027,.687,.329],[.492,.591,.262],[.863,.312,.22],[.989,.179,.178]]:
        harrier?
        [[-1.029,.369,.215],[-.865,.429,.271],[-.636,.446,.31],[-.296,.426,.306],[.173,.378,.239],[.493,.203,.16],[.668,.013,.021]]:
        [[-1.049,.204,.176],[-.875,.289,.225],[-.624,.363,.31],[.056,.392,.328],[.55,.288,.266],[.834,.177,.165]]
      hull(nacelle,surface(trainer?skin:harrier?green:mat(0xd9d8d5),(c,rev)=>{
        if(ashiya){
          patch(c,special,[0,0],[.44,.187],[.823,.771],[.533,.969],[0,.987])
          patch(c,black,[0,.737],[.448,.791],[.913,.93],[1,1],[0,1])
          stroke(c,yellow,[[0,.785],[.611,.864],[1,.973]],.036)
          if(!rev){
            stroke(c,white,[[.061,.329],[.317,.542],[.057,.584],[.061,.329]],.018)
            type(c,'10th',white,.197,.539,.141,.073,s<0)
          }
        }else if(commemorative){
          if(anniversary){c.fillStyle=black;c.fillRect(0,.466,1,.168)}
          stroke(c,red,[[.021,.393],[.256,.531],[.042,.643]],.038)
          disk(c,red,.369,.695,.076,.067);disk(c,'#8d9ea9',.369,.695,.062,.055)
          if(anniversary&&!rev){
            type(c,'60',lineColor,.396,.513,.181,.188,s<0,'italic 900 160px Arial',white,6)
            type(c,'th JASDF',lineColor,.679,.464,.309,.101,s<0,'italic 900 160px Arial',white,6)
            type(c,'Anniversary',white,.693,.562,.365,.072,s<0,'italic 900 160px Arial')
          }
        }else if(trainer){
          patch(c,special,[0,.645],[.339,.568],[.861,.539],[1,.536],[1,1],[0,1])
          if(sara){
            flash(c,.029,.292,.337,.294)
            if(!rev)type(c,'SARA MAYUKI',black,.622,.445,.443,.069,s<0,'bold 160px serif')
          }else if(mikumo){
            rainbow(c,0,.474,1)
            if(!rev)for(let j=0;j<5;j++)motif(c,.146+.18*j,.441,.121,.153,['#413836','#b18549','#866587','#36323a','#1176bc'][j],candy)
          }else if(!rev){
            disk(c,'#0b3355',.283,.499,.134,.151)
            for(let j=0;j<5;j++)star(c,.283+.034*Math.sin(pi*j/2.5),.487+.034*Math.cos(pi*j/2.5),.021,.019,yellow)
            patch(c,red,[.23,.509],[.329,.517],[.273,.539])
            type(c,'Blue Impulse',navy,.641,.455,.294,.061,s<0,'italic bold 160px serif')   // below the wing root, beside the badge, as on the kit
            disk(c,ink,.196,.655,.068,.088);disk(c,blue,.196,.655,.055,.072)
          }
        }
        if(harrier){
          patch(c,'#7e899c',[0,.096],[.153,.065],[.192,.419],[.387,.526],[.61,.326],[1,.183],[1,1],[0,1])
          if(!rev)us(c,.381,.486,.369,.224)
          for(let j=0;j<4;j++){c.fillStyle=ink;c.fillRect(.223,.138+j*.072,.061,.046)}
        }
        if(naval&&!rev){
          warning(c,.351,.52,.106,.179)
          patch(c,red,[.097,.664],[.335,.631],[.186,.803],[.085,.816])
          type(c,'DANGER',white,.188,.707,.116,.03,s<0)
          c.save();c.translate(.342,.331);c.rotate(1.12)
          c.fillStyle=black;c.fillRect(-.14,-.072,.271,.144);c.fillStyle=yellow;c.fillRect(-.131,-.058,.255,.116)
          type(c,'RESCUE',black,0,0,.202,.071,s<0);c.restore()
        }
      }),shell,72,26,'aft')
      let f=shell[0];PART='intake';port(nacelle,f[0],0,0,f[2],.025,naval?R:trainer?skin:green,f[1]/f[2]);PART=''
      if(testUnit){
        ball(flank,skin,-.146,-.071,1.403,.568,.103,.125)
        box(flank,skin,-.107,.078,1.403,.318,.142,.039)
      }
      if(naval)rod(nacelle,0xb01927,[-1.064,-.113,.176],[-1.079,.174,-.069],.033)
      if(!harrier){
        let e=shell.at(-1)
        PART='nozzle'
        cyl(nacelle,dark,e[0]+.034,0,0,.175,.102,'x')
        port(nacelle,e[0]+.109,0,0,.173,.019,steel,1,1)
        PART=''
      }else{
        for(let x of [-.114,.521]){
          let nozzle=part(group(flank,x,-.079,x<0?1.034:.848),'nozzle');nozzle.rotation.z=-.241
          cyl(nozzle,x<0?green:steel,.026,0,0,.137,.206,'x',.116)
          port(nozzle,.163,0,0,.126,.033,dark,1,1)
        }
        let ord=group(flank,.082,-.036,1.654)
        box(ord,green,.239,.174,0,.37,.166,.065);ball(ord,green,0,0,0,.565,.147,.147)
        poly(mount,green,[[.231,2.301],[-.114,2.321],[.149,2.499],[.643,2.497],[.67,2.314]],.017)
        {const pod=onto(group(mount),[0,1,0],'move',.012,.15);cyl(pod,grey,.037,-.167,2.305,.083,.724,'x');cyl(pod,dark,-.423,-.167,2.305,.006,.211,'x',.081)}  // outrigger pod hangs from the tip
      }
    }
  }
  const sink=trainer?.083:sabre?.176:harrier?.19:naval?.118:.171
  function gear(x,z,top,r,w,tip=false){
    let y=-1.36+r+sink,sign=Math.sign(z)||1
    tire(p,x,y,z,r,w)
    let zx=z-sign*w*.61
    rod(p,steel,[x,y,z],[x,y,zx],.029)
    rod(p,W,[x,y,zx],[x-.049,top,zx],tip?.03:.042)
    let q=(top+y)*.5
    cyl(p,steel,x-.031,q,zx,.05,.092)
    for(let a of [q+.048,q-.048])cyl(p,dark,x-.031,a,zx,.052,.013)
    if(!tip){
      if(!z){
        rod(p,W,[x,y,w*.58],[x-.02,q,0],.021)
        rod(p,steel,[x-.03,q,0],[x+.252,top,.029],.021)
      }else{
        rod(p,W,[x-.03,q,zx],[x+.19,top,zx*.552],.035)
        if(trainer){box(p,trim,x-.069,q+.081,zx+sign*.132,.208,.353,.044);box(p,W,x-.062,q+.068,zx+sign*.101,.192,.32,.026)}
        if(naval)box(p,grey,x-.043,q+.083,zx-sign*.081,.214,.281,.04)
      }
    }else{
      cyl(p,W,x-.024,q-.157,zx,.055,.224)
      ball(p,skin,x-.044,top,z,.164,.098,.085)
    }
  }
  if(trainer){gear(-1.324,0,-.511,.162,.113);for(let s of sides){gear(.173,1.14*s,-.493,.214,.157);rod(p,W,[.163,-.981,s*1.048],[.134,-.703,s*.658],.042)}}
  if(sabre){gear(-.942,0,-.536,.114,.089);for(let s of sides)gear(.298,.702*s,-.439,.162,.133)}
  if(harrier){gear(-.928,0,-.544,.145,.109);for(let s of sides){gear(.559,.086*s,-.51,.175,.117);gear(.423,2.132*s,.031,.103,.069,true)}}
  if(naval){
    for(let s of sides){gear(-.956,.072*s,-.786,.117,.067);gear(.272,1.292*s,.012,.191,.125)}
    box(p,W,-1.025,-.978,0,.041,.21,.207).rotation.z=.174
  }
  if(mig){gear(-1.134,0,-.528,.121,.072);for(let s of sides)gear(.338,.672*s,-.49,.177,.104)}
  for(let ob of p.children)ob.position.y-=sink
  return p
}
