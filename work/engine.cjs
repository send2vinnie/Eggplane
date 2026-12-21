// Compose model factories inside the shared Three.js scope, then bundle for offline use.
const fs=require('fs'),read=f=>fs.readFileSync(__dirname+'/'+f,'utf8')
module.exports=(modules)=>read('main.js')
 .replace('// PART_RESIDUALS',()=>read('refinement.js'))
 .replace('// SHARED_PARTS',()=>read('shared.js'))
 .replace('// AIRCRAFT_GROUPS',()=>('transporter,portal,stealth,yamato,'+modules).split(',').map(m=>read(m+'.js')).join('\n'))
