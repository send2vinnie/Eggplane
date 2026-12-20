// Guest designs are in the pavilion only. Keep the manufacturer's catalog separate.
const {records,legacy}=require('./records.cjs')
const yamato={guest:true,code:'YMT',name:'Yamato',sub:'Space Battleship',title:'Special exhibit · 宇宙戦艦ヤマト',group:'Special exhibits',kind:'Concept art',note:'An egg-shaped interpretation of Yamato, with a recessed wave-motion gun, twin triple turrets and a luminous stern engine.',source:'https://chatgpt.com/s/m_6b27deaa7bdc8191b8255c34be8b43f5',more:['yamato-views.webp'],members:[{i:2199,ed:'YMT',view:[.777,.263],point:[.35,1.52,0],crop:[.619,.118,3.2],thumb:'yamato.webp',ref:'yamato-ref.webp'}]}
module.exports={records:[...records,yamato],legacy}
