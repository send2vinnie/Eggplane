const fs=require('fs'),path=require('path'),esbuild=require('esbuild')
const dir=__dirname,read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const {records,legacy}=require('./exhibits.cjs')
const modules='fighters,props,jets,naval,special,rotor,boeing,vox,scifi'
const pages=process.argv.includes('--pages')
const folder=path.join(dir,pages?'../docs':'../output')
fs.mkdirSync(folder,{recursive:true})
const assets={},cards={}
const assetDir=path.join(folder,'pavilion')
if(pages)fs.mkdirSync(assetDir,{recursive:true})
function publish(bytes,ext){
 const id=require('crypto').createHash('sha256').update(bytes).digest('hex').slice(0,20)
 const name=id+'.'+ext
 fs.writeFileSync(path.join(assetDir,name),bytes)
 return 'pavilion/'+name
}
function add(f){
 if(assets[f])return
 const bytes=fs.readFileSync(path.join(dir,f))
 if(pages){assets[f]=publish(bytes,bytes[0]===137?'png':bytes[0]===255?'jpg':'webp');return}
 assets[f]='data:image/'+(bytes[0]===137?'png':bytes[0]===255?'jpeg':'webp')+';base64,'+bytes.toString('base64')
}
for(const r of records){
 for(const m of r.members){add(m.thumb);add(m.ref)
  if(pages&&!cards[m.thumb]){
   const preview=require('child_process').execFileSync('convert',[path.join(dir,m.thumb),'-thumbnail','320x200>','-strip','-quality','82','webp:-'])
   cards[m.thumb]=publish(preview,'webp')
  }}
 r.more.forEach(add)
}
const js=require('./engine.cjs')(modules)+read('hall.js')+'\nconst {records,legacy,assets,cards}=JSON.parse(document.getElementById("archive").textContent)\n'+read('controls.js')+read('inspect.js')
const assetJS=esbuild.buildSync({stdin:{contents:js,resolveDir:dir},write:false,minify:true,bundle:true}).outputFiles[0].text
const packed=JSON.stringify({records,legacy,assets,cards}).replaceAll('<','\\u003c')
const script=pages?'<script src="'+publish(assetJS,'js')+'"></script>':'<script>'+assetJS+'\n</script>'
const html=read('index').replace('</style>',read('inspect.css')+'</style>').replace('id="close"','id="close" aria-label="Close"').replace('<script>',()=>'<script type="application/json" id="archive">'+packed+'</script>\n'+script)+'\n</html>'
fs.writeFileSync(path.join(folder,'index.html'),html)
console.log(records.length,'exhibits,',records.flatMap(r=>r.members).length,'views,',legacy.length,'archive records,',Object.keys(assets).length,'assets')
