// Guest designs are in the pavilion only. Keep the manufacturer's catalog separate.
const {records,legacy}=require('./records.cjs')
const yamato={guest:true,slug:'yamato',code:'YMT',name:'Yamato',sub:'Space Battleship',title:'Special exhibit · 宇宙戦艦ヤマト',group:'Special exhibits',kind:'Earlier concept',note:'The hull wraps around a recessed timber deck and curves into the bow cannon.',source:'https://chatgpt.com/s/m_6b27deaa7bdc8191b8255c34be8b43f5',more:['yamato-views.webp'],members:[{i:2199,ed:'YMT',view:[.64,.29],point:[.17,1.37,0],crop:[.619,.118,3.2],thumb:'yamato.webp',ref:'yamato-ref.webp'}]}
function concept(i,code,slug,name,sub,note){
 return {guest:true,slug,code,name,sub,note,title:'Special exhibit',group:'Special exhibits',kind:'Side render',more:[],
 members:[{i,ed:code,bank:code==='F35'?.263:0,view:code==='F35'?[.647,.105]:[.665,.32],point:[-.63,code==="F35"?.86:.77,0],crop:[.34,.25,2.6],thumb:slug+'.webp',ref:slug+'-side.webp'}]}
}
const lightning=concept(3501,'F35','f-35','F-35','Lightning II','A waving pilot under a clear bubble canopy, six missiles and a single petalled nozzle.')
const star=concept(3502,'DST','darkstar','DARKSTAR','01','An amber canopy, twin engines and vermilion stripes follow the supplied DARKSTAR artwork.')
const portal=concept(3503,"PTL","portal","Portal","Utopia Labs","A rounded spindle nose leads into four swept wings. Three thrust fans sit beneath each lower wing, with blue-white plasma at the tail.")
Object.assign(portal.members[0],{label:"Flight",view:[.85,-.19],point:[.39,-.47,1.02],crop:[.65,.6,2.7]})
portal.members.push({...portal.members[0],label:"Landed",ed:"PTL-L",view:[.768,.11],point:[.31,-.72,.91],thumb:"portal-landed.webp",ref:"portal-landed-side.webp"})
const van=concept(3504,"T4","t4","Volkswagen","T4","A two-tone trail van with a snorkel, auxiliary lights, a roof-mounted minibike and a helmeted driver giving the peace sign.")
Object.assign(van.members[0],{view:[.975,.047],point:[-.56,.45,1.02],crop:[.37,.43,2.5]})
module.exports={records:[...records,yamato,lightning,star,portal,van],legacy}
