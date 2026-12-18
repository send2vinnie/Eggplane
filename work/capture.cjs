const views=require('./views.json')
const ids=process.argv.slice(2)
process.env.WIDTH='840'
process.env.HEIGHT='536'
process.env.PREFIX='kit'
process.argv.splice(2,ids.length,'fighters,props,jets,naval,special,rotor',...(ids.length?ids:views.map((_,j)=>j+1)).map(n=>n+':'+views[n-1].join(':')))
require('./look.cjs')
