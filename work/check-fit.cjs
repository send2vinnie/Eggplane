// Compare the assembled, grounded meshes with the pre-refinement factories.
// A clean baseline checkout is optional. No renderer or photo alignment is used.
const fs=require('fs'),{chromium}=require('playwright'),path=require('path'),esbuild=require('esbuild')
const modules='fighters,props,jets,naval,special,rotor,boeing,vox,scifi'
const code=dir=>{
 const src=require(path.resolve(dir,'engine.cjs'))(modules).replace(/const renderer=new T.WebGLRenderer[\s\S]+?function group\(/,'const scene=new T.Scene();function group(')+`
 window.measure=({i,ed})=>{
  const p=plane(i,ed);p.updateMatrixWorld(true)
  const v=new T.Vector3(),groups={},contacts=[]
  let min=Infinity,max=-Infinity,vertices=0,ends=0
  p.traverse(m=>{
   if(!m.isMesh)return
   let a=m
   while(a&&a!==p&&!a.userData.part)a=a.parent
   const key=a?.userData.part||'body',g=groups[key]??=new T.Box3()
   const pos=m.geometry.attributes.position
   // Every rim segment must belong to both the side and the end face.
   for(const {rim} of m.userData.endRings||[]){
    const idx=m.geometry.index.array,first=rim[0],last=rim.at(-1)
    const seam=v.fromBufferAttribute(pos,first).distanceTo(new T.Vector3().fromBufferAttribute(pos,last))<1e-5
    const key=(a,b)=>{
     if(seam&&a===last)a=first
     if(seam&&b===last)b=first
     return Math.min(a,b)*pos.count+Math.max(a,b)
    }
    const edges=new Map()
    for(let j=1;j<rim.length;j++)edges.set(key(rim[j-1],rim[j]),0)
    for(let j=0;j<idx.length;j++){
     const a=idx[j]
     if(a<first||a>last)continue
     const edge=key(a,idx[j%3===2?j-2:j+1])
     if(edges.has(edge))edges.set(edge,edges.get(edge)+1)
    }
    if([...edges.values()].some(n=>n!==2))throw Error('Open or overlapping rim '+i+' '+ed)
    ends++
   }
   let bottom=Infinity
   vertices+=pos.count
   for(let j=0;j<pos.count;j++){
    v.fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld)
    g.expandByPoint(v)
    bottom=Math.min(bottom,v.y)
    max=Math.max(max,v.y)
   }
   if(m.userData.ground)contacts.push(bottom)
   min=Math.min(min,bottom)
  })
  p.removeFromParent()
  const dims={}
  for(const [key,b] of Object.entries(groups)){
   const size=b.getSize(v).toArray(),center=b.getCenter(v).toArray()
   if(!size.concat(center).every(Number.isFinite))throw Error('Nonfinite '+key)
   dims[key]=[...size,...center]
  }
  return {vertices,ends,min,max,contacts,dims}
 }`
 return esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const pages=[]
 for(const dir of [process.argv[2],__dirname].filter(Boolean)){
  let p=await b.newPage();await p.addScriptTag({content:code(dir)});pages.push(p)
 }
 for(const r of require('./records.cjs').records)for(const m of r.members){
  const results=[]
  for(const p of pages)results.push(await p.evaluate(a=>window.measure(a),m))
  console.log(JSON.stringify({id:m.ed||r.code,family:m.i,results}))
 }
 }finally{await b.close()}
})()
