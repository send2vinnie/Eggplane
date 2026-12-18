const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:1366,height:850}})
 page.setDefaultTimeout(80000)
 let errors=[]
 page.on('pageerror',e=>{console.log(e);errors.push(e)})
 page.on('console',m=>{if(m.type()==='error'){console.log(m.text().slice(0,256));errors.push(m)}})
 const photo=async tag=>{await page.waitForTimeout(450);await page.screenshot({path:'work/'+tag+'.jpg',quality:94}); console.log(tag)}
 await page.goto('http://localhost:8080/')
 await page.waitForSelector('canvas[width="1366"]')
 await photo('newmain')
 await page.click('#info');await page.waitForSelector('#live canvas');await photo('whole7')
 await page.click('#focus');await photo('pilot7')
 await page.click('#after');await photo('pilot8')
 await page.click('#close');await page.click('#grid')
 await page.click('#compareAll');console.log('images decoded',await page.locator('.pairs img').evaluateAll(async nodes=>{await Promise.all(nodes.map(i=>i.decode()));return nodes.length}))
 await page.click('[data-compare="21"]');await page.click('#focus');await photo('pilot21')
 await page.click('#close')
 await page.setViewportSize({width:390,height:844});await photo('newmobile')
 await page.click('#info');await page.click('#focus');await photo('mobile21')
 await page.click('#close');await page.click('#grid');await page.click('section [data-i="25"]');await photo('mobile25')
 if(errors.length)throw new Error(errors.length+' errors')
 }finally{await browser.close()}
})()
