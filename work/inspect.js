const canvas=renderer.domElement,backdrop=scene.background,haze=scene.fog
let inspecting=false,cockpit=false,fit=null,previous=null
let lastSize='',lastFrame=0
function dispose(m){
 m.removeFromParent()
 m.traverse(a=>{a.geometry?.dispose();a.material?.map?.dispose();a.material?.dispose()})
}
function fitModel(){
 const c=new T.PerspectiveCamera(17,1,.1,100)
 const [y,p]=aircraft().view
 c.position.set(0,17*Math.sin(p),17*Math.cos(p));c.lookAt(0,0,0);c.updateMatrixWorld()
 model.rotation.x=0;model.rotation.y=y;model.updateMatrixWorld(true)
 const v=new T.Vector3()
 let l=1e4,r=-1e4,b=1e4,t=-1e4
 model.traverse(m=>{
  if(!m.geometry||m.material.map?.image?.width===64&&m.material.transparent)return
  const a=m.geometry.attributes.position,mx=new T.Matrix4().multiplyMatrices(c.matrixWorldInverse,m.matrixWorld)
  for(let j=0;j<a.count;j++){
   v.fromBufferAttribute(a,j).applyMatrix4(mx)
   const x=v.x/(-v.z),y=v.y/(-v.z)
   l=Math.min(l,x);r=Math.max(r,x);t=Math.max(t,y);b=Math.min(b,y)
  }
 })
 return {x:(l+r)/2,y:(t+b)/2,w:r-l,h:t-b}
}
function draw(){
 const parent=inspecting?$('#live'):null
 const w=parent?parent.clientWidth:innerWidth,h=parent?parent.clientHeight:innerHeight,mob=w<=700
 if(!w||!h)return
 const dpi=Math.min(devicePixelRatio,1.65)
 const size=[w,h,dpi].join('-')
 if(size!==lastSize){renderer.setPixelRatio(dpi);renderer.setSize(w,h);lastSize=size}
 plaque.visible=hall.visible=roof.visible=!inspecting;sun.castShadow=!inspecting
 scene.background=inspecting?null:backdrop;scene.fog=inspecting?null:haze
 camera.clearViewOffset();camera.aspect=w/h
 model.rotation.set(inspecting?0:aircraft().bank||0,yaw,0,"YXZ")
 if(inspecting){
  let span=Math.max(fit.w/camera.aspect,fit.h)/.91
  const look=new T.Vector3()
  if(cockpit){
   look.fromArray(cockpit===2?[-1.43,4.126,0]:aircraft().point);model.userData.warp?.(look);look.applyAxisAngle(new T.Vector3(0,1,0),yaw)
   span=([6,24,23,60503,60504,60507].includes(aircraft().i)?1.97:1.49)/17*Math.max(1,1.45/camera.aspect)
  }
  camera.position.set(0,17*Math.sin(pitch),17*Math.cos(pitch)).add(look);camera.lookAt(look)
  span/=zoom
  camera.fov=2*Math.atan(span*.5)*180/pi
  camera.setViewOffset(w,h,cockpit?0:h*fit.x/span,cockpit?0:-h*fit.y/span,w,h)
 }else{
  const stack=aircraft().i===60507,sz=stack?2.02:[6,24,25,26,60503,60504,65825].includes(aircraft().i)?1.16:1,dist=10.5/Math.max(1,zoom)
  camera.position.set(0,dist*Math.sin(pitch)+(stack?2.05:0),dist*Math.cos(pitch));camera.lookAt(0,stack?2.05:0,0)
  camera.fov=2*Math.atan(.311*sz*Math.max(1,(stack?5.52:mob?9.9:13.2)/camera.aspect/10.5)/Math.min(1,zoom))*180/pi
  camera.setViewOffset(w,h,mob?0:-w*.105,mob?-h*.022:h*.034,w,h)
  hall.rotation.y=.23;roof.position.y=stack?2:0;roof.visible=camera.position.y<5+roof.position.y
 }
 renderer.render(scene,camera)
}
function frame(t){
 if(spin&&!dialog.open){yaw+=Math.min(t-lastFrame,45)*.00061;dirty=true}
 lastFrame=t
 if(dirty){draw();dirty=false}
 requestAnimationFrame(frame)
}
const drawings=new Map()
// Keep guest drawings on this browser only. Fall back to the in-memory
// comparison when storage is unavailable (for example, offline file URLs).
const drawingKey=code=>new URL('./local-drawing/'+code,location.href).href
const drawingStore=window.isSecureContext&&window.caches
 ?caches.open('eggplane-drawings-v1').catch(()=>null):Promise.resolve(null)
const drawingReady=drawingStore.then(async store=>{
 if(!store)return
 for(const r of records.filter(r=>r.guest)){
  const result=await store.match(drawingKey(r.code))
  if(result)drawings.set(r.code,URL.createObjectURL(await result.blob()))
 }
}).catch(()=>{})
async function saveDrawing(code,file){
 const store=await drawingStore
 if(!store)return false
 try{
  if(file)await store.put(drawingKey(code),new Response(file))
  else await store.delete(drawingKey(code))
  return true
 }catch{return false}
}

function toggleFocus(show){
 cockpit=show;zoom=1;[yaw,pitch]=aircraft().view
 const image=$('#photo')
 const [x,y,m]=drawings.has(current().code)?[.5,.5,1]:show===2?[.355,.207,3.6]:aircraft().crop
 if(image){
  const w=image.parentNode.clientWidth,h=image.parentNode.clientHeight
  const z=Math.min(w/image.naturalWidth,h/image.naturalHeight)
  let mx=(.5-x)*image.naturalWidth*z,my=(.5-y)*image.naturalHeight*z
  image.style.transform=show?'scale('+m+') translate('+mx+'px, '+my+'px)':'none'
  image.style.cursor=show?'zoom-out':'zoom-in'
 }
 $('#whole').setAttribute('aria-pressed',!show);$('#focus').setAttribute('aria-pressed',show===true);$('#orbiter')?.setAttribute('aria-pressed',show===2)
 dirty=true
}
function inspect(i,detail=false,version=i===idx?member:0){
 if(!inspecting){previous={idx,member,yaw,pitch,zoom,spin};spin=false}
 if(i!==idx||version!==member)change(i,version)
 inspecting=true
 const r=current(),v=aircraft(),{name,sub,more:extra}=r,box=r.kind==='Box art'
 const html='<h2><small>'+codeLabel(r)+'</small>'+name+(r.members.length>1&&r.members[0].i!==r.members[1].i?' &amp; ':' ')+sub+'</h2>'+
 '<div id="tools"><div class="tabset"><button id="whole">'+(r.code==='YMT'?'Whole ship':r.code==='T4'?'Whole van':r.guest?'Whole aircraft':'Whole kit')+'</button><button id="focus">'+(r.code==='YMT'?'Bridge':r.code==='PTL'?'Thrust fans':r.code==='T4'?'Driver':idx===6?'Astronaut':v.i===60507?'747 cockpit':'Cockpit')+'</button>'+(v.i===60507?'<button id="orbiter">Shuttle cockpit</button>':'')+'</div>'+
 (pairButtons()||'<p class="mini">Drag to rotate · Scroll to zoom</p>')+'<div class="buttons"><button id="before" aria-label="Previous kit">'+$('#prev').innerHTML+'</button><span>'+idx+' / '+total+'</span><button id="after" aria-label="Next kit">'+$('#next').innerHTML+'</button></div></div>'+
 '<div class="study"><figure><div class="modelview" id="live"></div><figcaption>Interactive 3D model'+(v.label?' · '+v.label:'')+'</figcaption></figure><figure><div class="photo"><img id="photo" alt="'+r.kind+' of '+name+'"></div><figcaption>'+r.kind+(r.guest?' · '+r.name:' · Hasegawa')+(box?' via Scalemates':'')+'</figcaption></figure></div>'+
 '<p class="description"><strong>'+r.title+'</strong> · '+r.note+'</p>'+
 '<p class="disclosure">'+(r.guest?'Special exhibit based on the supplied concept art. Dimensions and hidden details are estimated.':(r.kind!=='Kit photo'?'No assembled-kit photo is included for this release. ':'')+'Dimensions, markings and hidden cockpit details are estimates. Separate figures and dioramas are excluded.')+'</p>'+
 (extra.length?'<details class="alternate"><summary>Additional references ('+extra.length+')</summary>'+extra.map(f=>'<img loading="lazy" alt="Additional design reference" src="'+assets[f]+'">').join('')+'</details>':'')+
 (r.source?'<a class="source" href="'+r.source+'" rel="noopener" target="_blank">'+(r.guest?'Original design':box?'Scalemates listing':'Hasegawa product page')+' ↗</a>':'')+'<button class="return">Collection</button>'
 $('#content').innerHTML=html
 $('#live').append(canvas);fit=fitModel()
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#before').onclick=()=>inspect(idx===1?total:idx-1,cockpit)
 $('#after').onclick=()=>inspect(idx===total?1:idx+1,cockpit)
 $('#whole').onclick=()=>toggleFocus(false)
 $('#focus').onclick=()=>toggleFocus(true)
 if($('#orbiter'))$('#orbiter').onclick=()=>toggleFocus(2)
 if(detail===2&&v.i!==60507)detail=true
 const img=$('#photo')
 img.onload=()=>{if(inspecting&&img===$('#photo'))toggleFocus(cockpit)}
 img.onclick=()=>toggleFocus(!cockpit)
 if(r.guest){
  const caption=img.closest('figure').querySelector('figcaption')
  const original=caption.textContent
  const input=document.createElement('input')
  input.type='file';input.accept='image/png,image/jpeg,image/webp';input.hidden=true
  const choose=document.createElement('button'),resetImage=document.createElement('button')
  choose.textContent='Compare local drawing'
  resetImage.textContent='Restore'
  const update=()=>{
   const custom=drawings.get(r.code)
   img.src=custom||assets[v.ref]
   img.alt=custom?'Local drawing of '+name:r.kind+' of '+name
   caption.textContent=custom?'Local drawing · '+name:original
   if(custom)choose.textContent='Change drawing'
   resetImage.hidden=!custom
   caption.append(choose,resetImage,input)
  }
  choose.disabled=true
  drawingReady.then(()=>{choose.disabled=false;update()})
  choose.onclick=()=>input.click()
  resetImage.onclick=async()=>{
   await saveDrawing(r.code,null)
   URL.revokeObjectURL(drawings.get(r.code))
   drawings.delete(r.code);update()
  }
  input.onchange=async()=>{
   const file=input.files[0]
   if(!file)return
   input.value=''
   const url=URL.createObjectURL(file),probe=new Image()
   probe.src=url
   try{await probe.decode()}catch{
    URL.revokeObjectURL(url);choose.textContent='Invalid image · Try again';return
   }
   if(drawings.has(r.code))URL.revokeObjectURL(drawings.get(r.code))
   drawings.set(r.code,url);update()
   const saved=await saveDrawing(r.code,file)
   choose.textContent=saved?'Change drawing':'Change drawing · session only'
  }
  update()
 }else img.src=assets[v.ref]
 toggleFocus(detail)
}
function leave(){
 if(inspecting){
  document.body.prepend(canvas)
  inspecting=false;cockpit=false;dirty=true
  if(previous.idx===idx&&previous.member===member)({yaw,pitch,zoom,spin}=previous)
  else reset()
 }
 $('#content').innerHTML=''
}
dialog.onclose=leave
$('#info').onclick=()=>inspect(idx)
let activeGroup='',term='',catalogMode='kits'
function browse(mode){
 leave()
 catalogMode=mode
 const grid=mode==='kits',past=mode==='past'
 const groups=[...new Set((past?legacy.map(r=>r[2]):records.map(r=>r.group)))]
 if(!groups.includes(activeGroup))activeGroup=''
 $('#content').innerHTML='<div class="browsebar"><h2>'+(past?'Release history':grid?'Collection · '+total+' exhibits':'Kit comparison')+'</h2><div class="tabset"><button id="kits" aria-pressed="'+grid+'">Collection</button><button id="compareAll" aria-pressed="'+(!past&&!grid)+'">Compare all</button><button id="past" aria-pressed="'+past+'">History · '+legacy.length+'</button></div></div>'+
 '<p class="intro">'+(past?'Earlier releases are linked to related airframes. Paint, markings and accessories may differ.':grid?sum+' views across '+records.filter(r=>!r.guest).length+' releases and '+records.filter(r=>r.guest).length+' guest exhibits. Select a ×2 kit to switch between both aircraft.':'Select a pair to inspect the model alongside its reference.')+'</p>'+
 '<div class="find"><input type="search" id="search" placeholder="Search by kit, aircraft or name" aria-label="Search collection"><select id="filter" aria-label="Filter collection"><option value="">'+(past?'All periods':'All series')+'</option>'+groups.map(g=>'<option>'+g+'</option>').join('')+'</select><strong id="matches"></strong></div>'+
 (grid?'<section id="results"></section>':'<div id="results" class="'+(past?'timeline':'pairs')+'"></div>')+
 '<p class="footnote">Independent model study · Hasegawa たまごひこーき. The catalog counts product numbers. It excludes retailer assortments and external bundles. Photos and illustrations belong to their respective rights holders.</p>'
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#search').value=term;$('#filter').value=activeGroup
 $('#search').oninput=()=>{term=$('#search').value;renderResults()}
 $('#filter').onchange=()=>{activeGroup=$('#filter').value;renderResults()}
 for(const tag of ['kits','compareAll','past'])$('#'+tag).onclick=()=>{
   if((tag==='past')!==past){term='';activeGroup=''}
   browse(tag)
 }
 renderResults()
}
function renderResults(){
 const target=$('#results'),past=catalogMode==='past'
 const tidy=s=>s.toLowerCase().replace(/[ .–‐-]/g,'').replace(/th0([1-9])/g,'th$1')
 const query=tidy(term)
 let count=0
 target.replaceChildren()
 if(past){
  legacy.forEach(([code,title,period,base,source])=>{
   if((activeGroup&&activeGroup!==period)||!tidy([code,title,period,base].join(' ')).includes(query))return
   count++
   if(code==='EW01'||code==='EW02')base='60517'
   if(code.startsWith('NE13'))base='60505'
   const j=records.findIndex(r=>r.code===base)
   const row=document.createElement('div')
   row.innerHTML='<strong>'+code+'</strong><span>'+title+'</span><span>'+period+'</span><button data-history="'+(j+1)+'" data-side="'+(code==='EW02'?1:0)+'">View '+base+'</button><a href="'+source+'" rel="noopener" target="_blank">Source ↗</a>'
   target.append(row)
  })
 }else{
  records.forEach((r,j)=>{
   if((activeGroup&&activeGroup!==r.group)||!tidy([r.code,r.name,r.sub,r.title,r.group,...r.members.map(a=>a.label)].join(' ')).includes(query))return
   if(catalogMode==='kits'){target.append(card(r,j,true));count++;return}
   for(const [k,v] of r.members.entries()){
    count++
    const item=document.createElement('div')
    item.setAttribute('role','button');item.tabIndex=0;item.dataset.compare=j+1;item.dataset.side=k
    item.innerHTML='<h3>'+r.code+' · '+r.name+' '+r.sub+(v.label?' · '+v.label:'')+' ↗</h3><div class="compare pair"><figure><img alt="3D rendering"><figcaption>3D model</figcaption></figure><figure><img alt="'+r.kind+'"><figcaption>'+r.kind+(r.guest?' · '+r.name:' · Hasegawa')+(r.kind==='Box art'?' via Scalemates':'')+'</figcaption></figure></div><p>'+r.note+'</p>'
    const [a,b]=item.querySelectorAll('img');a.loading=b.loading='lazy';a.src=assets[v.thumb];b.src=assets[v.ref]
    if(r.guest)drawingReady.then(()=>{
     const custom=drawings.get(r.code)
     if(!custom)return
     b.src=custom;b.alt='Local drawing of '+r.name
     b.nextElementSibling.textContent='Local drawing · '+r.name
    })
    target.append(item)
   }
  })
 }
 $('#matches').textContent=count+' '+(past?'entries':catalogMode==='kits'?'exhibits':'views')
 if(!count)target.innerHTML='<p>No matches. Try a different name or series.</p>'
}
$('#grid').onclick=()=>{activeGroup=term='';browse('kits')}
document.onclick=e=>{
 if(e.target.closest('.return')){browse('kits');return}
 const pick=e.target.closest('[data-pick]')
 if(pick){if(inspecting)inspect(idx,cockpit,+pick.dataset.pick);else change(idx,+pick.dataset.pick);return}
 const link=e.target.closest('[data-compare]')
 if(link){inspect(+link.dataset.compare,false,+link.dataset.side);return}
 const old=e.target.closest('[data-history]')
 if(old){dialog.close();change(+old.dataset.history,+old.dataset.side);return}
 const a=e.target.closest('article')
 if(a){if(dialog.open)dialog.close();change(+a.dataset.i)}
}
document.onkeydown=e=>{
 if(e.target.matches('article,[data-compare]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click();return}
 if(dialog.open&&!inspecting)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  const delta=e.key==='ArrowRight'?1:-1
  if(inspecting)inspect((idx+delta-1+total)%total+1,cockpit)
  else change(idx+delta)
 }
}
const fingers=new Map()
function gap(){let [a,b]=[...fingers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
canvas.onpointerdown=e=>{fingers.set(e.pointerId,e);canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 const last=fingers.get(e.pointerId)
 if(!last)return
 if(fingers.size===2){const initial=gap();fingers.set(e.pointerId,e);if(initial>1)scale(gap()/initial);return}
 yaw+=(e.clientX-last.clientX)*.011
 pitch=T.MathUtils.clamp(pitch+(e.clientY-last.clientY)*.007,inspecting?-1.44:.035,1.47)
 fingers.set(e.pointerId,e);dirty=true
}
canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
canvas.addEventListener('wheel',e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))},{passive:false})
onresize=()=>{if(inspecting)toggleFocus(cockpit);dirty=true}

if(navigator.maxTouchPoints)$('#hint').innerHTML='Drag to rotate · Pinch to zoom'
const linkedIndex=()=>records.findIndex(r=>r.slug&&location.hash==='#'+r.slug)+1
window.addEventListener('hashchange',()=>{if(linkedIndex()){if(dialog.open)dialog.close();change(linkedIndex())}})
change(linkedIndex()||7);requestAnimationFrame(frame)
