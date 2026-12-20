const fs=require('fs'),path=require('path'),esbuild=require('esbuild')
const dir=__dirname,read=f=>fs.readFileSync(path.join(dir,f),'utf8')
const {records,legacy}=require('./exhibits.cjs')
const modules='fighters,props,jets,naval,special,rotor,boeing,vox,scifi'
const assets={}
function add(f){
 if(assets[f])return
 const bytes=fs.readFileSync(path.join(dir,f))
 assets[f]='data:image/'+(bytes[0]===137?'png':bytes[0]===255?'jpeg':'webp')+';base64,'+bytes.toString('base64')
}
for(const r of records){
 for(const m of r.members){add(m.thumb);add(m.ref)}
 r.more.forEach(add)
}
const js=require('./engine.cjs')(modules)+read('hall.js')+'\nconst {records,legacy,assets}=JSON.parse(document.getElementById("archive").textContent)\n'+read('controls.js')+read('inspect.js')
const assetJS=esbuild.buildSync({stdin:{contents:js,resolveDir:dir},write:false,minify:true,bundle:true}).outputFiles[0].text
const packed=JSON.stringify({records,legacy,assets}).replaceAll('<','\\u003c')
const html=read('index').replace('</style>',read('inspect.css')+'</style>').replace('id="close"','id="close" aria-label="Close"').replace('<script>',()=>'<script type="application/json" id="archive">'+packed+'</script>\n<script>')+assetJS+'\n</script>\n</html>'
const folder=path.join(dir,'../output')
fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),html)
console.log(records.length,'exhibits,',records.flatMap(r=>r.members).length,'views,',legacy.length,'archive records,',Object.keys(assets).length,'assets')
