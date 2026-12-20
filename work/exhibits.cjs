// Guest designs are in the pavilion only. Keep the manufacturer's catalog separate.
const {records,legacy}=require('./records.cjs')
const yamato={guest:true,code:'YMT',name:'Yamato',sub:'Space Battleship',title:'Special exhibit · 宇宙戦艦ヤマト',group:'Special exhibits',kind:'Original concept',note:'The revised Yamato features gold-tipped wings, three triple turrets and a luminous bow cannon. The comparison shows the earlier concept.',source:'https://chatgpt.com/s/m_6b27deaa7bdc8191b8255c34be8b43f5',more:['yamato-views.webp'],members:[{i:2199,ed:'YMT',view:[.76,.209],point:[.17,1.37,0],crop:[.619,.118,3.2],thumb:'yamato.webp',ref:'yamato-ref.webp'}]}
module.exports={records:[...records,yamato],legacy}
