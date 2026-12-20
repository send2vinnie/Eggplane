// Creator Works Piercer configuration. CW04 uses the front and aft kit
// photographs. 64703 and 64704 use the visible differences in box art.
// All three display the aircraft alone without a separate figurine.
if(is(64702,64703,64704)){
 const airframe=group(p,0,-.189,0)
 {
 const p=airframe
 const blue=i===64703,fire=i===64704
 const accent=mat(blue?0x26217b:fire?0xd73d0b:0x32a588,.28,.26),
       edge=mat(blue?0x645dc4:fire?0xf8831a:0x1a9477,.31,.28),
       chalk=mat(0xe9eaed,.2,.287),carbon=mat(0x25232f,.41,.28),
       rim=mat(0x444451,.22,.29),alloy=mat(0x919399,.61,.37),
       copper=mat(0xf48121,.4,.23),lens=mat(fire?0x9cd248:blue?0xffc821:0xfa9832,.29,.235)
 const crystal=new T.MeshPhysicalMaterial({color:blue||fire?0xf7bbd7:0xe6d4d8,metalness:.18,roughness:.135,clearcoat:.7,transparent:true,opacity:.49,depthWrite:false})
 const band=(g,c,x,y,z,r,h)=>cyl(g,c,x,y,z,r,h,'x')
 // Smooth ribbon between paired stations. Each station specifies opposite
 // edges of one section so the leading and trailing edges can curve independently.
 function ribbon(g,material,stations,thick=.045){
   let left=new T.CatmullRomCurve3(stations.map(a=>new T.Vector3(...a.slice(0,3)))),
       right=new T.CatmullRomCurve3(stations.map(a=>new T.Vector3(...a.slice(3)))),
       coords=[],tris=[]
   for(let k=0;k<=48;k++){
     let a=left.getPoint(k/48),b=right.getPoint(k/48)
     coords.push(a.x,a.y,a.z,b.x,b.y,b.z,a.x,a.y-thick,a.z,b.x,b.y-thick,b.z)
     if(k){
       let j=k*4
       for(let [u,v] of [[0,1],[1,3],[3,2],[2,0]]){
         let l=j+u,r=j+v
         tris.push(l-4,r-4,r,l-4,r,l)
       }
     }
   }
   tris.push(0,2,3,0,3,1,192,193,195,192,195,194)
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
   geo.setIndex(tris);geo.computeVertexNormals()
   // The band can be inspected from both sides.
   let m=material.clone();m.side=T.DoubleSide
   return mesh(g,geo,m,0,0,0)
 }
 // Rounded two-part hull, narrow prow and raised cockpit shoulders.
 hull(p,chalk,[[-1.63,.003,.006,-.232],[-1.44,.189,.324,-.219],[-.9,.451,.743,-.052],[-.345,.638,.93,.013],[.32,.65,.996,.041],[.94,.551,.787,.079],[1.26,.331,.518,.088],[1.46,.017,.015,.113]])
 hull(p,accent,[[-1.581,.02,.04,-.141],[-1.26,.323,.494,.063],[-.576,.55,.88,.288],[.038,.581,.995,.365],[.486,.598,.959,.389],[.974,.502,.79,.391],[1.363,.302,.479,.277],[1.484,.006,.01,.168]])
 ball(p,chalk,.587,.625,0,.659,.401,.815)
 // Bulged visor roof with inset navigation lights.
 const hood=part(group(p,-.012,1.148,0),'canopy')
 hood.rotation.z=.092
 ball(hood,carbon,-.05,-.096,0,.509,.321,.545)
 ball(hood,chalk,.024,.076,0,.507,.275,blue?.736:.644)
 ball(hood,carbon,-.048,.162,0,.49,.245,fire?.433:.38)
 if(blue)ball(hood,chalk,.061,.294,0,.23,.128,.289)
 if(fire)ball(hood,lens,-.552,-.117,0,.061,.089,.39)
 for(let s of sides){
   ball(hood,rim,.18,.27,s*.405,.109,.028,.043).rotation.z=-.2
   if(!fire){
     const light=group(hood,-.487,-.121,s*.281)
     light.rotation.y=s*.493;light.rotation.x=-s*.35
     ball(light,carbon,0,0,0,.079,.113,.211)
     ball(light,lens,-.077,0,0,.031,.046,.157)
     ball(light,W,-.104,0,.012*s,.011,.022,.098)
   }
 }
 // Pink-tinted wind fairing over the orange centre sensor.
 const screen=group(p,-.965,.478,0)
 screen.rotation.z=.419
 ball(screen,carbon,.016,-.08,0,.779,.18,.866)
 ball(screen,accent,.016,-.022,0,.68,.16,.745)
 ball(screen,copper,.076,.108,0,.208,.182,.211)
 ball(screen,crystal,-.009,.139,0,.693,.267,.803)
 const front=group(p,-1.381,-.201,0)
 ball(front,rim,.069,0,0,.352,.124,.361)

 // Narrow tricycle undercarriage with angular white doors.
 function undercarriage(parent,x,z,y){
   const g=group(parent,x,.189,z)
   y-=.189
   rod(g,alloy,[.016,-1.22,0],[.054,y,0],.031)
   tire(g,0,-1.242,0,.118,.087,alloy)
   poly(g,chalk,[[-.087,-1.131],[-.064,y],[.066,y],[.099,-1.204],[-.008,-1.271]],.015,true).position.z=.043
   rod(g,carbon,[-.05,-1.137,.073],[.073,-1.183,.073],.005)
 }
 undercarriage(p,-1.337,0,-.351)
 for(let sign of sides){
   const g=group(p);g.scale.z=sign
   loop(g,rim,[[.236,.028,1.003],[.701,.046,.936],[1.146,.081,.637],[1.423,.13,.298]],.012)
   // Double V profile formed by white lips with contrasting insets.
   const crest=[
     [-1.598,.033,-.006,-1.18,.366,-.006],
     [-1.536,.101,.41,-1.065,.438,.394],
     [-1.202,.481,.779,-.888,.707,.709],
     [-.693,.959,1.078,-.407,.971,1.014],
     [.005,.938,1.123,.15,.95,1.036],
     [.581,.593,.968,.741,.566,.847]]
   ribbon(g,chalk,crest,.154)
   ribbon(g,carbon,crest.map(([x,y,z,u,v,w])=>[x+.091*(u-x),y+.13*(v-y)+.051,z*.975,u-.013,v+.044,w-.016]),.079)
   const lower=[
     [-1.847,-.552,-.003,-1.386,-.179,-.003],
     [-1.793,-.493,.24,-1.348,-.156,.201],
     [-1.563,-.218,.43,-1.01,.105,.444],
     [-1.207,.172,.751,-.769,.461,.826],
     [-.921,.529,.978,-.682,.635,.995]]
   ribbon(g,accent,lower,.049)
   loop(g,chalk,lower.map(([x,y,z])=>[x,y-.029,z]),.022)
   if(sign===1)box(g,0xf65e82,-1.828,-.521,.009,.034,.038,.018)
   // Pivot discs bridge the fuselage and paired side turbines.
   cyl(g,chalk,.089,.003,1.008,.347,.283,'z')
   cyl(g,alloy,.071,.02,1.145,.255,.187,'z')
   cyl(g,chalk,.063,.034,1.229,.208,.117,'z')
   const low=group(g,.048,-.38,1.153)
   hull(low,chalk,[[-.749,.286,.292,0],[-.603,.379,.366,0],[-.197,.395,.429,0],[.317,.312,.376,-.016],[.83,.17,.228,-.048],[.913,.01,.01,-.05]])
   band(low,chalk,-.746,0,0,.297,.054)
   band(low,copper,-.783,0,0,.216,.035)
   band(low,carbon,-.806,0,0,.122,.016)
   band(low,0x11151d,-.817,0,0,.095,.011)
   ball(low,carbon,-.042,-.03,.36,.422,.188,.119)
   for(let a of [-.143,-.01,.125])ball(low,rim,a,-.035,.438,.029,.146,.028).rotation.z=.276
   const high=group(g,-.041,.339,1.411)
   hull(high,accent,[[-.729,.196,.214,0],[-.57,.306,.304,0],[-.238,.329,.334,.006],[.124,.261,.306,.037],[.612,.071,.077,.152]])
   band(high,chalk,-.697,.001,0,.245,.208)
   band(high,copper,-.805,.001,0,.132,.019)
   band(high,carbon,-.818,.001,0,.074,.012)
   cyl(high,rim,.652,.156,0,.082,.248,'x',.055).scale.z=1.08  // nozzle flares to fill the open end of the pod
   ball(high,chalk,-.133,0,.291,.375,.146,.064).rotation.z=.138
   ball(high,carbon,-.186,-.005,.336,.217,.097,.039)
   ball(high,accent,.086,-.213,.101,.415,.178,.186)
   ball(high,chalk,.05,-.239,.273,.239,.078,.039)
   ball(high,carbon,.078,-.239,.305,.129,.046,.026)
   undercarriage(g,.01,1.132,-.682)
   const tail=group(g,1.038,-.406,1.124)
   ball(tail,alloy,-.205,0,0,.273,.097,.104)
   ball(tail,accent,.15,0,0,.44,.113,.173)
   ball(tail,carbon,.15,.083,0,.438,.071,.12)
   ball(tail,chalk,.15,0,.137,.211,.082,.061)
   ball(tail,carbon,.15,0,.18,.147,.056,.039)
   // Swept outer blades differ in profile across the three airframes.
   const wing=blue?[
     [-.72,.608,1.302,-.673,.691,1.288],[-.38,.75,1.349,-.288,.798,1.306],
     [.09,.766,1.486,.222,.813,1.51],[.615,.719,1.737,.759,.798,1.779],
     [.939,.787,2.251,1.219,.911,2.155]]:
   fire?[
     [-.818,.414,1.354,-.758,.459,1.259],[-.486,.29,1.528,-.328,.435,1.444],
     [-.221,.404,1.796,-.085,.513,1.742],[.179,.653,2.243,.371,.759,1.978],
     [.587,.53,2.231,.731,.527,2.09],[1.021,.481,1.88,1.128,.496,1.921]]:
   [[-.748,.425,1.248,-.714,.514,1.265],[-.409,.764,1.429,-.266,.804,1.391],
    [.013,.813,1.451,.206,.811,1.407],[.454,.449,1.46,.567,.536,1.453],
    [.466,.24,1.766,.678,.327,1.74],[.669,.038,2.376,.831,.086,2.349]]
   ribbon(g,edge,wing,.046)
   loop(g,fire?accent:chalk,wing.slice(0,4).map(([x,y,z])=>[x,y+.005,z]),.019)
   if(blue){
     ribbon(g,chalk,[[-1.789,-.423,.217,-1.665,-.312,.443],[-1.603,-.371,.818,-1.434,-.294,.915],[-1.41,-.117,1.158,-1.382,-.084,1.141]],.03)
   }
 }
 }
 return p
}
