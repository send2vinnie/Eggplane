const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild'),path=require('path')
const [modules,...ids]=process.argv.slice(2),{YAW,PITCH,WIDTH,HEIGHT,PREFIX,BG}=process.env
let src=require('./engine.cjs')(modules)+fs.readFileSync(__dirname+'/studio.js','utf8')
let bundled=esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
;(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{let p=await b.newPage();p.on('pageerror',console.error)
await p.setContent('<body></body>');await p.addScriptTag({content:bundled})
for(let id of ids){
 let [i,yaw,pitch,edition]=id.split(':')
 let url=await p.evaluate(a=>window.capture(...a),[+i,+(yaw||YAW||.65),+(pitch||PITCH||.27),+(WIDTH||550),+(HEIGHT||360),.91,BG,edition])
 fs.writeFileSync(path.join(__dirname,(PREFIX||'view')+i+(edition||'')+'.webp'),Buffer.from(url.split(',')[1],'base64'))
 console.log('Rendered',id)
}}finally{await b.close()}})()
