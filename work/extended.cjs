const {chromium}=require('playwright'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 const p=await b.newPage({viewport:{width:1366,height:850}})
 try{
 p.setDefaultTimeout(90000)
 let errors=[]
 p.on('pageerror',e=>{errors.push(e);console.log('page error',e)})
 const shot=async tag=>{await p.waitForTimeout(580);await p.screenshot({path:'work/'+tag+'.jpg',quality:92});console.log(tag)}
 const tap=async sel=>{await p.click(sel)}
 const find=async code=>{await tap('#grid');await p.fill('#search',code);console.log(code,await p.locator('section article').count());await tap('section article:first-child')}
 await p.goto('http://localhost:8080/',{timeout:90000})
 await p.waitForSelector('canvas[width="1366"]')
 await tap('#grid')
 assert.equal(await p.locator('section article').count(),80)
 await p.selectOption('#filter',{label:'Numbered editions'});assert.equal(await p.locator('section article').count(),20)
 await shot('gallery')
 await tap('#past');assert.equal(await p.locator('.timeline>div').count(),73)
 await p.fill('#search','Jumbo');await shot('legacy')
 await tap('#close');await find('60507');await shot('stack')
 await tap('#info');await shot('stackstudy');await tap('#focus');await shot('stackpilot');await tap('#close')
 await find('60512');await tap('#switch [data-pick="1"]');await shot('twins')
 await tap('#info');await tap('#focus');await tap('#tools [data-pick="0"]');await shot('twincompare');await tap('#close')
 await find('SP444');await tap('#info');await tap('#focus');await shot('seated');await tap('#close')
 await p.setViewportSize({width:390,height:844});await find('65876');await tap('#switch [data-pick="1"]');await shot('duomob')
 await tap('#info');await shot('mobstudy');await tap('#close')
 await tap('#grid');await shot('gallerymobile'); await tap('#close')
 assert.equal(errors.length,0);console.log('OK')
 }finally{await b.close()}
})()
