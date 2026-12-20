const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:1280,height:810}}),errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(100000)
 await p.goto('http://localhost:8080/#yamato')
 const snap=async name=>{await p.waitForTimeout(800);await p.screenshot({path:'/tmp/'+name+'.jpg',quality:90});console.log(name)}
 await p.waitForSelector('canvas[width="1280"]')
 assert.match(await p.locator('h1').innerText(),/Yamato/)
 await snap('yhall')
 await p.click('#info');await p.waitForSelector('#live canvas');await snap('ystudy')
 await p.click('#focus');await snap('ybridge')
 await p.click('#close');await p.setViewportSize({width:390,height:844});await snap('ymobile')
 await p.click('#grid');await p.fill('#search','yamato');await p.click('section [data-i="81"]')
 for(const [title,hash] of [[/F-35/,'#f-35'],[/DARKSTAR/,'#darkstar'],[/F-15/,'']]){
  await p.click('#next')
  assert.match(await p.locator('h1').innerText(),title)
  assert.equal(new URL(p.url()).hash,hash)
 }
 assert.equal(errors.length,0)
 }finally{await b.close()}
})()
