const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild'),path=require('path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const modules='fighters,props,jets,naval,special,rotor,boeing,vox,scifi'
const src=require('./engine.cjs')(modules)+read('studio.js')+read('detail.js')+`
window.refresh=m=>{
 const model=compact(plane(m.i,m.ed))
 const bounds=new T.Box3().setFromObject(model,true)
 if(!Number.isFinite(bounds.max.y+bounds.max.z+bounds.max.x+bounds.min.y))throw Error('Bad geometry')
 model.rotation.set(m.bank||0,0,0,"YXZ")
 const whole=capture(m.i,...m.view,m.ed?650:840,m.ed?416:536,.91,null,m.ed,model)
 model.rotation.x=0
 const side=m.side?capture(m.i,0,0,880,560,.91,null,m.ed,model):null
 const focus=detail(m,model)
 return [whole,focus,bounds.min.y,side]
}`
const code=esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
;(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
 const page=await b.newPage()
 await page.setContent('<body></body>');await page.addScriptTag({content:code})
 for(const r of require('./exhibits.cjs').records)for(const m of r.members){
 const id=m.ed||r.code
 if(process.argv.length>2&&!process.argv.slice(2).includes(id))continue
 const [whole,focus,y,side]=await page.evaluate(a=>window.refresh(a),{...m,side:r.kind==="Side render"})
 for(const [f,v] of [[m.thumb,whole],['focus'+id+'.webp',focus]])fs.writeFileSync(path.join(__dirname,f),Buffer.from(v.split(',')[1],'base64'))
 if(side)fs.writeFileSync(path.join(__dirname,m.ref),Buffer.from(side.split(",")[1],"base64"))
 console.log(id,y)
 }
}finally{await b.close()}
})()
