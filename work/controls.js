const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
$('#grid').innerHTML=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')+'Collection'
$('#full').innerHTML=icon('M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')
$('#info').innerHTML=icon('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.4')+'Compare kit'
$('#prev').innerHTML=icon('M15 5l-7 7 7 7');$('#next').innerHTML=icon('M9 5l7 7-7 7')
$('#hint').innerHTML=icon('M5 9v5a7 7 0 0 0 14 0V9a7 7 0 0 0-14 0M12 6v4')+' Drag to rotate &nbsp; · &nbsp; Scroll to zoom'
let dialog=$('dialog'),rail=$('#rail')
const total=records.length, sum=records.reduce((n,r)=>n+r.members.length,0)
let model,idx=7,member=0,yaw=.71,pitch=.24,zoom=1,spin=false,dirty=true
const current=()=>records[idx-1],aircraft=()=>current().members[member]
const codeLabel=r=>r.code.startsWith('TH')?'TH'+r.code.slice(2).padStart(2,'0'):r.code
const pairButtons=()=>current().members.length>1?'<div class="tabset twin">'+current().members.map((a,n)=>'<button data-pick="'+n+'" aria-pressed="'+(n===member)+'">'+a.label+'</button>').join('')+'</div>':''
const preview=v=>cards[v.thumb]||assets[v.thumb]
const nearby=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  target.src=target.dataset.preview
  nearby.unobserve(target)
 }
},{root:rail,rootMargin:'0px 220px'})
function change(i,version=0){
 idx=(i-1+total)%total+1;member=version
 const v=aircraft(),r=current()
 const modelWasVisible=!!model
 if(model)dispose(model)
 model=compact(plane(v.i,v.ed))
 model.traverse(m=>{if(m.material){m.material.fog=false;m.castShadow=!m.material.transparent;m.receiveShadow=!m.material.transparent}})
 $('main').classList.toggle('guest',!!r.guest)
 $('main label').textContent=r.guest?'Guest design · 特別展示':'Hasegawa · たまごひこーき'
 $('#info').lastChild.textContent=r.guest&&!r.source?'Inspect model':r.guest?'Compare design':'Compare kit'
 if(r.guest||linkedIndex())history.replaceState(null,'',location.pathname+location.search+(r.guest?'#'+r.slug:''))
 $('main small').textContent=codeLabel(r)
 $('h1').innerHTML=r.name+(r.members.length>1&&r.members[0].i!==r.members[1].i?' + <br>':' <br>')+r.sub.replace(' ',' <br>')
 $('main p').textContent=r.title
 if(window.setPlaque)setPlaque(codeLabel(r),r.name+' '+r.sub,r.title)
 $('#switch').innerHTML=pairButtons()
 $('#count').textContent=String(idx).padStart(2,'0')+' / '+total
 document.querySelectorAll('article').forEach(a=>a.classList.toggle('active',a.dataset.i==idx))
 const a=rail.children[idx-1],img=a.querySelector('img')
 img.dataset.preview=img.src=preview(v)
 rail.scrollTo({left:a.offsetLeft-rail.offsetLeft-rail.clientWidth/2+a.offsetWidth/2,behavior:modelWasVisible&&i!=7?'smooth':'instant'})
 reset()
}
function reset(){
 const [y,p]=aircraft().view
 yaw=idx===7?.714:y;pitch=Math.max(aircraft().i===3504 ? .035 : .065,Math.min(.38,p));zoom=1
 dirty=true;spin=false;$('.spin').style.background=''
}
function scale(v){zoom=T.MathUtils.clamp(zoom*v,.76,2.65);dirty=true}
;[['Zoom in','M5 12h14M12 5v14',()=>scale(1.18)],['Zoom out','M5 12h14',()=>scale(1/1.18)],['Auto rotate','M3 12c0-7 18-7 18 0s-18 7-18 0m0 0 3 3m-3-3-2 4',e=>{spin=!spin;e.currentTarget.style.background=spin?'#ffc637':''}],['Reset view','M4 10a8 8 0 1 1 1 7M4 4v6h6',reset]].forEach(([t,d,f],j)=>{let a=document.createElement('button');a.innerHTML=icon(d);a.title=t;a.setAttribute('aria-label',t);a.onclick=f;if(j==2)a.className='spin';$('aside').append(a)})
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#prev').onclick=()=>change(idx-1);$('#next').onclick=()=>change(idx+1)
$('#close').onclick=()=>dialog.close()

function card(r,j,gallery=false){
 const a=document.createElement('article'),pair=r.members.length>1
 a.dataset.i=j+1;a.tabIndex=0;a.setAttribute('role','button')
 a.setAttribute('aria-label',r.code+' '+r.name+' '+r.sub+' '+r.title)
 a.classList.toggle('active',idx===j+1)
 a.innerHTML='<img alt=""><span class="cardTitle">'+(r.name==='Hughes'||r.name==='Space'||r.name==='Vox'||r.name==='747'||pair&&r.members[0].i!==r.members[1].i?r.name+(pair?' + ':' ')+r.sub:r.name)+'</span>'+(gallery?'<div class="caption">'+r.title+'</div>':'')+'<em>'+r.code+'</em>'+(pair?'<b class="two">×2</b>':'')
 const img=a.querySelector('img')
 img.decoding='async'
 if(gallery){img.loading='lazy';img.src=preview(r.members[0])}
 else{img.dataset.preview=preview(r.members[0]);nearby.observe(img)}
 return a
}
records.forEach((r,j)=>rail.append(card(r,j)))
