const fs=require('fs'),path=require('path')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').trim()
const th=read('main.js').split('const data=`')[1].split('`')[0].trim().split('\n').map(r=>r.split('|'))
const old=read('observations.txt').split('\n').map(row=>{
 let [pt,c,note]=row.split('|');return {point:pt.split(' ').map(Number),crop:c.split(' ').map(Number),note}
})
const source=code=>'http://www.hasegawa-model.co.jp/product/'+code.toLowerCase()+'/'
const photo='Kit photo',art='Box art',profile='Marking guide'
const records=th.map(([name,sub,t,n],j)=>{
 const i=j+1,code='TH'+i
 return {name,sub,code,group:'TH series',title:t+' · '+n,note:old[j].note,source:source(code),kind:photo,members:[{i,ed:'',point:old[j].point,crop:old[j].crop,view:require('./views.json')[j],thumb:'kit'+i+'.webp',ref:'t'+i+'_0.jpg',label:''}],more:[13,17,25,26,27,28].includes(i)?(i===13?[1,2]:[1]).map(n=>'t'+i+'_'+n+'.jpg'):[]}
})
let group=''
for(const row of read('release-data.txt').split('\n')){
 if(row.startsWith('#')){group=row.slice(1);continue}
 let [code,name,sub,title,ms,note]=row.split('|')
 const key=group==='Egg Girls'?code:code.toLowerCase()
 let box=fs.existsSync(path.join(__dirname,'catalog',code+'.url'))
 const kind=box?art:['60508','60509','60511','60516'].includes(code)?profile:photo
 const file=n=>'catalog/'+key+'_'+n+'.jpg'
 let members=ms.split(';').map((unit,n)=>{
  let [id,y,p,x,r,...rest]=unit.split(' '),i=+id,ed=code+(n?'b':'')
  const extra=rest.length>1&&['2','3'].includes(rest.at(-1))?rest.pop():({'65847':4,SP384:2,'60520':2}[code]||1)
  const point=ed==='SP444'?[-1.19,.88,0]:i<29?old[i-1].point:i>65000?[-.834,.52,0]:i>64000?[-.012,1.148,0]:[-1.434,1.308,0]
  return {i,ed,view:[+y,+p],point,crop:[+x,+r,box?2.5:ms.includes(';')?4:3.35],label:rest.join(' '),thumb:'ex'+i+ed+'.webp',ref:file(extra)}
 })
 let more=({60503:[2],60504:[2],60506:[2],60507:[2],60510:[2],60512:[1],60513:[1],60519:[2],65789:[2],65791:[2],65796:[2],65847:[1],65863:[2],65872:[2],65899:[2],SP350:[2],SP351:[2],SP353:[2],SP354:[2],SP358:[2],SP359:[2],CW04:[2]})[code]||[]
 records.push({name,sub,code,group,title,note,kind,source:box?read('catalog/'+code+'.url'):source(code),members,more:more.map(file)})
}
const legacy=read('legacy.tsv').split('\n').slice(1).map(row=>row.split('\t'))
module.exports={records,legacy}
if(require.main===module)console.log(records.flatMap(k=>k.members).filter(a=>!fs.existsSync(path.join(__dirname,a.thumb))).map(a=>[a.i,...a.view,a.ed].join(':')).join(' '))
