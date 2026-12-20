const {chromium}=require('playwright'),fs=require('fs'),esbuild=require('esbuild')
const src=require('./engine.cjs')('fighters,props,jets,naval,special,rotor,boeing,vox,scifi').replace(/const renderer=new T.WebGLRenderer[\s\S]+?function group\(/,'const scene=new T.Scene();function group(')+`
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
window.exportShip=async()=>{
 const ship=plane(2199,'YMT')
 ship.name='Yamato'
 const data=await new GLTFExporter().parseAsync(ship,{binary:true})
 let s=''
 for(let i=0;i<data.byteLength;i+=16384)s+=String.fromCharCode(...new Uint8Array(data,i,Math.min(data.byteLength-i,16384)))
 return btoa(s)
}`
const code=esbuild.buildSync({stdin:{contents:src,resolveDir:__dirname},write:false,bundle:true}).outputFiles[0].text
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
  const page=await b.newPage()
  await page.addScriptTag({content:code})
  const glb=Buffer.from(await page.evaluate(()=>window.exportShip()),'base64')
  if(glb.toString('ascii',0,4)!=='glTF'||glb.readUInt32LE(8)!==glb.length)throw Error('Invalid GLB')
  fs.writeFileSync(process.argv[2]||'Yamato.glb',glb)
 }finally{await b.close()}
})()
