const {chromium}=require('playwright'),esbuild=require('esbuild')
const modules='fighters,props,jets,naval,special,rotor,boeing,vox,scifi'
// Test the final meshes in world coordinates, after fitting and grounding.
// Bound the intersection search by the tail panel and each of its triangles.
function tailContacts(p){
 const meshes=[]
 p.traverse(m=>{
  if(!m.isMesh||m.material.transparent||m.userData.settle)return
  let a=m
  while(a!==p&&!a.userData.part)a=a.parent
  const tag=a.userData.part||'body'
  const bounds=new T.Box3().setFromBufferAttribute(m.geometry.attributes.position).applyMatrix4(m.matrixWorld)
  meshes.push({m,tag,bounds})
 })
 function triangles(o){
  if(o.tris)return o.tris
  const {geometry:g,matrixWorld:M}=o.m,pos=g.attributes.position,index=g.index?.array
  const pts=Array.from({length:pos.count},(_,j)=>new T.Vector3().fromBufferAttribute(pos,j).applyMatrix4(M))
  const at=j=>pts[index?index[j]:j]
  o.tris=[]
  for(let j=0;j<(index?.length||pos.count);j+=3){
   const vertices=[at(j),at(j+1),at(j+2)]
   o.tris.push({vertices,box:new T.Box3().setFromPoints(vertices)})
  }
  return o.tris
 }
 const ray=new T.Ray(),point=new T.Vector3()
 function crosses(a,b){
  for(let j=0;j<3;j++){
   ray.origin.copy(a[j])
   ray.direction.subVectors(a[(j+1)%3],a[j])
   const len=ray.direction.lengthSq()
   ray.direction.normalize()
   if(ray.intersectTriangle(...b,false,point)&&point.distanceToSquared(ray.origin)<=len)return true
  }
  return false
 }
 function touches(a,b){
  const candidates=triangles(b).filter(t=>t.box.intersectsBox(a.bounds))
  for(const t of triangles(a)){
   if(!t.box.intersectsBox(b.bounds))continue
   for(const u of candidates)if(t.box.intersectsBox(u.box)&&(crosses(t.vertices,u.vertices)||crosses(u.vertices,t.vertices)))return true
  }
  return false
 }
 const result=[]
 for(const a of meshes){
  if(!['htail','fin'].includes(a.tag))continue
  const size=a.bounds.getSize(new T.Vector3())
  if(size.x<.35||(a.tag==='fin'?size.y:size.z)<.5)continue
  const hits=new Set()
  for(const b of meshes){
   if(a.tag===b.tag||hits.has(b.tag)||!a.bounds.intersectsBox(b.bounds))continue
   if(touches(a,b))hits.add(b.tag)
  }
  result.push({tag:a.tag,side:Math.sign(a.bounds.getCenter(new T.Vector3()).z),hits:[...hits]})
 }
 return result
}

const src=require('./engine.cjs')(modules).replace(/const renderer=new T.WebGLRenderer[\s\S]+?function group\(/,'const scene=new T.Scene();function group(')+`
 ${tailContacts}
 window.inspectTails=({i,ed})=>{
  const p=plane(i,ed)
  p.updateMatrixWorld(true)
  return tailContacts(p)
 }`
const code=esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
const families=[1,2,3,4,5,13,14,15,16,17,19,20,21,22,27,60503,60504,60507]
const twins=[1,2,4,15,17,21]
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
  const page=await browser.newPage()
  await page.addScriptTag({content:code})
  for(const r of require('./records.cjs').records)for(const m of r.members){
   const id=m.ed||r.code
   if(!families.includes(m.i)||process.argv.length>2&&!process.argv.slice(2).includes(id))continue
   const parts=await page.evaluate(arg=>window.inspectTails(arg),m)
   const fins=parts.filter(o=>o.tag==='fin')
   const tails=parts.filter(o=>o.tag==='htail')
   const pair=panels=>panels.length===2&&panels[0].side*panels[1].side===-1
   const ok=(twins.includes(m.i)?pair(fins):fins.length===1)&&pair(tails)
    &&fins.every(o=>o.hits.includes('body')&&!o.hits.includes('canopy'))
    &&tails.every(o=>o.hits.some(t=>t==='body'||t==='fin')&&!o.hits.includes('wing'))
   console.log(id,ok?'OK':JSON.stringify(parts))
   if(!ok)process.exitCode=1
  }
 }finally{await browser.close()}
})()
