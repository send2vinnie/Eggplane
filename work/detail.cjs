const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild'),path=require('path')
const ids=process.argv.slice(2)
let src=require('./engine.cjs')('fighters,props,jets,naval,special,rotor,boeing,vox,scifi')+fs.readFileSync(__dirname+'/detail.js','utf8')
let bundled=esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
;(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{let p=await b.newPage();p.on('pageerror',console.error)
await p.setContent('<body></body>');await p.addScriptTag({content:bundled})
const {records}=require('./records.cjs')
for(let r of [...records.slice(28),...records.slice(0,28)])for(let m of r.members){
 const f='focus'+(m.ed||r.code)+'.webp'
 if(ids.length?!ids.includes(m.ed||r.code):fs.existsSync(path.join(__dirname,f)))continue
 const url=await p.evaluate(a=>window.detail(a),m)
 fs.writeFileSync(path.join(__dirname,f),Buffer.from(url.split(',')[1],'base64'))
 console.log(f)
}}finally{await b.close()}})()
