// Guest designs are in the pavilion only. Keep the manufacturer's catalog separate.
const {records,legacy}=require('./records.cjs')
const yamato={guest:true,slug:'yamato',code:'YMT',name:'Yamato',sub:'Space Battleship',title:'Special exhibit · 宇宙戦艦ヤマト',group:'Special exhibits',kind:'Original concept',note:'The revised Yamato features gold-tipped wings, three triple turrets and a luminous bow cannon. The comparison shows the earlier concept.',source:'https://chatgpt.com/s/m_6b27deaa7bdc8191b8255c34be8b43f5',more:['yamato-views.webp'],members:[{i:2199,ed:'YMT',view:[.76,.209],point:[.17,1.37,0],crop:[.619,.118,3.2],thumb:'yamato.webp',ref:'yamato-ref.webp'}]}
function concept(i,code,slug,name,sub,note){
 return {guest:true,slug,code,name,sub,note,title:'Special exhibit',group:'Special exhibits',kind:'Side render',more:[],
 members:[{i,ed:code,bank:code==='F35'?.263:.085,view:code==='F35'?[.647,.105]:[.665,.32],point:[-.63,code==="F35"?.86:.77,0],crop:[.34,.25,2.6],thumb:slug+'.webp',ref:slug+'-side.webp'}]}
}
const lightning=concept(3501,'F35','f-35','F-35','Lightning II','A waving pilot under a clear bubble canopy, six missiles and a single petalled nozzle.')
const star=concept(3502,'DST','darkstar','DARKSTAR','01','An amber canopy, twin engines and vermilion stripes follow the supplied DARKSTAR artwork.')
module.exports={records:[...records,yamato,lightning,star],legacy}
