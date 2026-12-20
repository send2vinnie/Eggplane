const fs=require('fs'),path=require('path')
const {records,legacy}=require('./records.cjs')
const dimensions=require('./dimensions.cjs')
const previous=process.env.EGG_BASELINE
const file=f=>path.resolve(__dirname,f)
const asset=f=>{
 let b=fs.readFileSync(file(f))
 return 'data:image/'+(b[0]===137?'png':b[0]===255?'jpeg':'webp')+';base64,'+b.toString('base64')
}
const views=records.flatMap(r=>r.members.map(m=>({r,m,id:m.ed||r.code})))
const txt=raw=>String(raw).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const caption=({r,m})=>[r.code,r.name+' '+r.sub,r.title,m.label].filter(Boolean).join(' · ')
const figures=views.map(({r,m,id})=>{
 function frame(label,src,attr=''){return '<figure '+attr+'><figcaption>'+label+'</figcaption><button aria-label="Enlarge '+txt(r.name+' '+label)+'"><img src="'+asset(src)+'" alt="'+txt(label)+'"></button></figure>'}
 const source=r.kind==='Box art'?'Scalemates':'Hasegawa'
 const prev=previous?frame('Previous model',path.resolve(previous,m.thumb),'class="old"'):!m.ed?frame('First version','r'+m.i+'.webp','class="old"'):''
 const detail=frame(m.i===6?'Astronaut':'Cockpit','focus'+id+'.webp','class="closeup"')
 const ref=frame(r.kind+' · Hasegawa',m.ref,'class="ref" data-crop="'+m.crop.join(' ')+'"')
 return '<article id="'+id+'"><div class="heading"><small>'+r.code+'</small><h2>'+txt(r.name+' '+r.sub)+(m.label?' · '+m.label:'')+'</h2></div><p class="sub">'+txt(r.group)+' &nbsp; / &nbsp; '+txt(r.title)+'</p><div class="figures">'+prev+frame(!previous&&m.ed?'3D model':'Revised model',m.thumb,'class="full"')+detail+ref+'</div><p>'+txt(r.note)+'</p>'+dimensions(m.i,id)+'<a href="'+r.source+'" target="_blank" rel="noopener">'+source+' listing for '+r.code+' ↗</a></article>'
}).join('')
const content=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>Egg Plane Pavilion | Kit comparison</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:1330px;padding:0 5vw 60px;color:#162838;background:#f5f7f8;font:16px/1.48 Arial,sans-serif}header{padding:46px 0 22px}header b,small,figcaption{font:700 13px monospace;text-transform:uppercase;letter-spacing:.08em}header b,figcaption{color:#425666}h1,h2{letter-spacing:-.05em;line-height:1.06}h1{font-size:clamp(36px,5vw,72px);margin:20px 0}h2{font-size:clamp(24px,3vw,38px);margin:0}.heading{display:flex;align-items:center;gap:14px}small{display:inline-block;background:#ffcc43;vertical-align:middle;padding:.45em .72em;border-radius:5px}p{max-width:85ch;color:#415568;margin:16px 0 7px}.sub{font-weight:bold;margin:9px 0 18px;font-size:14px;color:#445668}nav{display:flex;gap:10px;align-items:center;position:sticky;top:0;background:#f5f7f8f5;z-index:2;padding:12px 0;border-bottom:1px solid #bbc5ca}select{max-width:53%;font:600 14px Arial;padding:12px 20px;border-radius:50px;border:none;color:white;background:#142b3b}article{scroll-margin-top:67px;padding:30px 0;border-bottom:1px solid #bbc5ca;break-inside:avoid}.figures{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px}button{border:0;background:linear-gradient(155deg,#bac7d2,#e1e8ef);width:100%;border-radius:12px;padding:0;cursor:zoom-in;overflow:hidden}figure{margin:0;min-width:0}figure button{aspect-ratio:1.57}figcaption{margin-bottom:9px}figure img{display:block;object-fit:contain;width:100%;height:100%}a{color:#17394f;font-size:14px;text-underline-offset:3px}dialog{border:none;padding:16px;border-radius:16px;background:#e0e8ec;max-width:96vw}dialog img{display:block;width:min(86vw,1024px);max-height:77vh;object-fit:contain;cursor:zoom-out}dialog button,nav button{background:#132738;color:white;font:600 14px Arial;width:auto;padding:11px 20px;cursor:pointer;border-radius:40px}nav button{background:#e0e8ec;color:#132738}nav button[aria-pressed=true]{background:#ffcc43}dialog::backdrop{background:#0a1420cd}nav a{margin-left:auto}
.closeup,.focus .old,.focus .full{display:none}.focus .closeup{display:block}.focus figure button{aspect-ratio:1.41}
@media(max-width:760px){body{font-size:14px}.figures{grid-template-columns:1fr 1fr;grid-auto-flow:row;gap:9px}.old{grid-column:1/3;max-width:45%}figcaption{font-size:10px}header{padding:24px 0 10px}nav{flex-wrap:wrap;gap:6px}select{max-width:100%;width:100%;font-size:13px}article{scroll-margin-top:105px}nav button{font-size:12px;padding:8px 13px}.heading{gap:9px}}
@media print{nav{display:none}body{font-size:11px;padding:0 15px}header{padding:10px 0}article{padding:15px 0}h1{font-size:28px}h2{font-size:18px;margin:0 0 9px}small,figcaption,a{font-size:10px}}
.dims{margin:14px 0 16px;font-size:14px}.dims summary{cursor:pointer;font-weight:bold}.dims table{border-collapse:collapse;width:min(100%,640px);font-variant-numeric:tabular-nums}.dims td,.dims th{padding:7px 4px;border-bottom:1px solid #cdd9df;text-align:right}.dims :is(td,th):first-child{text-align:left}.dims td:nth-child(3){font-weight:bold;background:#e4edf1}
</style><header id="top"><b>Egg Plane Pavilion &nbsp; / &nbsp; 80 releases · 91 views</b><h1>Kit comparison</h1>
<p>Choose a kit to compare its 3D model with the available reference. Switch to cockpit details to check the glazing, pilot or flight deck. Select any image to enlarge it. ${previous?'The first column shows the previous geometry at the same camera angle.':'TH1–TH28 also include the first version of each 3D model.'}</p>
<p>Hasegawa assembled-kit photos cover 68 releases. Eight others use box illustrations from Scalemates and four use Hasegawa marking guides. Those illustrations provide limited evidence of the crew. Dimensions, fine markings and hidden details remain estimates. Separate figures and dioramas are excluded.</p></header>
<nav><select aria-label="Jump to kit" onchange="location.hash=this.value"><option value="top">Jump to a kit</option>${views.map(v=>'<option value="'+v.id+'">'+txt(caption(v))+'</option>').join('')}</select><button id="whole" aria-pressed="true">Whole kits</button><button id="cockpit" aria-pressed="false">Cockpit details</button><a href="#top">Back to top</a></nav>
${figures}<dialog><button>Close</button><img alt="Enlargement"></dialog>
<script>
const d=document.querySelector('dialog'),whole=document.getElementById('whole'),cockpit=document.getElementById('cockpit')
d.onclick=()=>d.close()
document.querySelectorAll('figure button').forEach(b=>b.onclick=()=>{d.querySelector('img').src=b.querySelector('img').src;d.showModal()})
let focus=false
function crop(){
 const items=Array.from(document.querySelectorAll('.ref'))
 const width=items[0].querySelector('button').clientWidth,height=items[0].querySelector('button').clientHeight
 for(const item of items){
  const img=item.querySelector('img'),[x,y,f]=item.dataset.crop.split(' ').map(Number)
  const scale=Math.min(width/img.naturalWidth,height/img.naturalHeight)
  img.style.transform=focus?'scale('+f+') translate('+((.5-x)*img.naturalWidth*scale)+'px,'+((.5-y)*img.naturalHeight*scale)+'px)':'none'
 }
}
function setMode(value){
 const current=[...document.querySelectorAll('article')].find(a=>a.getBoundingClientRect().bottom>innerHeight*.32)
 const top=current?.getBoundingClientRect().top
 focus=value;document.body.classList.toggle('focus',value)
 whole.setAttribute('aria-pressed',!value);cockpit.setAttribute('aria-pressed',value)
 crop()
 if(current&&top<innerHeight*.5)window.scrollBy(0,current.getBoundingClientRect().top-top)
}
whole.onclick=()=>setMode(false);cockpit.onclick=()=>setMode(true);window.onresize=crop;window.onload=crop
</script></html>`
fs.writeFileSync(file('../output/comparison.html'),content)
