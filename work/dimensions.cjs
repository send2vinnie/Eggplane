// The size estimates are by tooling family, not individual paint scheme.
const fs = require('fs')
const path = require('path')
const csv=path.join(__dirname,'dimensions.csv')
const groups=new Map()
if(fs.existsSync(csv)){
 for(const line of fs.readFileSync(csv,'utf8').trim().split(/\r?\n/).slice(1)){
  const [i,view,name,axis,refs,ratio,old,now,target]=line.split(',')
  if(!groups.has(+i))groups.set(+i,{view,rows:[]})
  groups.get(+i).rows.push({name,axis,refs,old:+old,now:+now,target:+target})
 }
}
const labels={htail:'Tailplane',fin:'Fin',canopy:'Canopy',wing:'Wing',engine:'Engine pod',intake:'Intake',nozzle:'Nozzle'}
module.exports=(i,id)=>{
 const g=groups.get(i)
 if(!g){
  if(i===23)return '<p>Cabin and tail boom proportions were adjusted from the Hughes 500 outline overlays. No part size estimates were available.</p>'
  if(i===64702)return '<p>The frontal kit view guided the hood height. The earlier mesh grouped the hood with the body, so no separate hood measurement is available for comparison.</p>'
  if(i===64703||i===64704)return '<p>The cockpit adjustment follows the related Vox Aura tooling. Its dimensions are unverified for this release.</p>'
  return ''
 }
 return '<details class="dims"><summary>Geometry measurements · '+g.view+'</summary><p>'+
 (g.view!==id?'These values come from '+g.view+', the representative build for this family. ':'')+
 'Lengths and heights are measured on the assembled 3D meshes in model units. The target applies each kit-to-model ratio from the original photo study to the previous part. These estimates are sensitive to perspective and occlusion.</p>'+
 '<table><thead><tr><th>Part</th><th>Previous</th><th>Revised</th><th>Target</th></tr></thead><tbody>'+
 g.rows.map(({name,axis,old,now,target})=>'<tr><td>'+labels[name]+' '+axis+'</td><td>'+old.toFixed(3)+'</td><td>'+now.toFixed(3)+'</td><td>'+target.toFixed(3)+'</td></tr>').join('')+
 '</tbody></table></details>'
}
