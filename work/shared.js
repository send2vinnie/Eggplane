// Record perimeter vertices while the loft grid is known. Close it after
// fitting, using the actual deformed rim so there is no gap at the seam.
function endRing(m,start,segments,stride=1,forward=false){
 const rim=Array.from({length:segments+1},(_,j)=>start+j*stride)
 ;(m.userData.endRings??=[]).push({rim,forward})
 return m
}
function closeEnds(p){
 p.traverse(m=>{
  if(!m.userData.endRings)return
  const g=m.geometry,pos=g.attributes.position,idx=Array.from(g.index.array)
  for(const {rim,forward} of m.userData.endRings){
   const a=rim[0],b=rim.at(-1)
   // A full ring repeats the seam vertex. A half shell ends on the centreline.
   const closed=Math.hypot(pos.getY(a)-pos.getY(b),pos.getZ(a)-pos.getZ(b))<1e-5
   let area=0
   for(let j=1;j<rim.length;j++){
    const u=rim[j-1],v=rim[j]
    area+=pos.getY(u)*pos.getZ(v)-pos.getZ(u)*pos.getY(v)
   }
   area+=pos.getY(b)*pos.getZ(a)-pos.getZ(b)*pos.getY(a)
   for(let j=1;j<rim.length-(closed?2:1);j++){
    const u=rim[j],v=rim[j+1]
    if((area>0)!==forward)idx.push(a,u,v)
    else idx.push(a,v,u)
   }
  }
  g.setIndex(idx)
 })
 return p
}
// Cubic Hermite sections with monotone tangents to avoid overshooting the mould.
function hull(parent,c,stations,N=72,res=26,ends='both') {
 const pts=[],idx=[],uv=[],first=stations[0][0],last=stations[stations.length-1][0]
 const val=(i,d)=>stations[i][d]??0
 function tangent(i,d){
  const slope=j=>(val(j+1,d)-val(j,d))/(val(j+1,0)-val(j,0))
  if(i==0)return slope(0)
  if(i==stations.length-1)return slope(i-1)
  const a=slope(i-1),b=slope(i)
  return a*b<=0?0:2*a*b/(a+b)
 }
 for(let k=0;k<stations.length-1;k++){
  const x0=val(k,0),dx=val(k+1,0)-x0,steps=Math.max(4,Math.ceil(dx*res))
  for(let l=k?1:0;l<=steps;l++){
   let t=l/steps,x=x0+dx*t,u=t*t*(3-2*t)
   const interp=d=>val(k,d)*(1-u)+val(k+1,d)*u+dx*t*(1-t)*((1-t)*tangent(k,d)-t*tangent(k+1,d))
   let h=interp(1),w=interp(2),cy=interp(3)
   for(let j=0;j<=N;j++){
    let th=j/N*2*pi,id=pts.length/3
    pts.push(x,cy-h*Math.cos(th),w*Math.sin(th));uv.push((x-first)/(last-first),j/N)
    if((l||k)&&j)idx.push(id-N-2,id-1,id,id-N-2,id,id-N-1)
   }
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 let n=g.attributes.normal
 for(let j=0;j<n.count;j+=N+1){let a=new T.Vector3().fromBufferAttribute(n,j).add(new T.Vector3().fromBufferAttribute(n,j+N)).normalize();n.setXYZ(j,...a.toArray());n.setXYZ(j+N,...a.toArray())}
 const shell=mesh(parent,g,c,0,0,0)
 if(ends==='both')endRing(shell,0,N,1,true)
 if(ends!=='ports')endRing(shell,n.count-N-1,N)
 return shell
}
// Half height, half width and centre line of a hull() profile at x, by the same interpolation as hull().
function hullAt(stations,x){
 const val=(i,d)=>stations[i][d]??0,n=stations.length,slope=(j,d)=>(val(j+1,d)-val(j,d))/(val(j+1,0)-val(j,0))
 const tangent=(i,d)=>{if(i==0)return slope(0,d);if(i==n-1)return slope(i-1,d);const a=slope(i-1,d),b=slope(i,d);return a*b<=0?0:2*a*b/(a+b)}
 let k=0;while(k<n-2&&x>val(k+1,0))k++
 const x0=val(k,0),dx=val(k+1,0)-x0,t=Math.min(1,Math.max(0,(x-x0)/dx)),u=t*t*(3-2*t)
 const f=d=>val(k,d)*(1-u)+val(k+1,d)*u+dx*t*(1-t)*((1-t)*tangent(k,d)-t*tangent(k+1,d))
 return {h:f(1),w:f(2),cy:f(3)}
}
function tire(parent,x,y,z,r,width=.16,hub=0xc4c7ca){
 let g=group(parent,x,y,z)
 let rubber=mat(0x191a1f,.03,.67),rim=hub.isMaterial?hub:mat(hub,.45,.37)
 let tread=mesh(g,new T.TorusGeometry(.73*r,.27*r,16,48),rubber,0,0,0)
 tread.scale.z=width/(.54*r)
 cyl(g,rim,0,0,0,r*.55,width*.84,'z')
 for(let s of sides){
  cyl(g,0x343943,0,0,s*width*.433,r*.415,width*.042,'z')
  cyl(g,rim,0,0,s*width*.46,r*.31,width*.048,'z')
  cyl(g,0x55595e,0,0,s*width*.50,r*.14,width*.10,'z')
  for(let j=0;j<8;j++)mesh(g,new T.SphereGeometry(.053*r,7,4),rim,.36*r*Math.sin(pi*j/4),.36*r*Math.cos(pi*j/4),s*width*.45)
 }
 let map=paint(c=>{let grad=c.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#101320c7');grad.addColorStop(.5,'#181d2930');grad.addColorStop(1,'#181d2900');c.fillStyle=grad;c.fillRect(0,0,64,64)},64,64)
 mesh(g,new T.PlaneGeometry(3.9*r,width*3.4),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),0,-r+.012,0).rotation.x=-pi/2
 return g
}
function aviator(parent,x,y,z,r,helmet=0xf2f2ec,visor=0x161c25,suit=0x596456){
 let g=group(parent,x,y,z);g.scale.setScalar(r)
 let strap=0x8d927c,seal=0x23262c,mask=0x414946
 ball(g,suit,.12,-1.31,0,.81,.62,1.21)
 ball(g,seal,0,-.8,0,.62,.42,.73)
 ball(g,helmet,.03,.06,0,.98,.99,.98)
 ball(g,0xc08e74,-.52,-.21,0,.48,.51,.76)
 ball(g,seal,-.42,.085,0,.68,.50,.957)
 ball(g,visor.isMaterial?visor:mat(visor,.36,.12),-.54,.11,0,.59,.407,.918)
 ball(g,mask,-.92,-.39,0,.25,.36,.454)
 for(let s of sides){
  cyl(g,seal,.016,-.11,s*.912,.294,.113,'z')
  cyl(g,helmet,.016,-.11,s*.98,.233,.088,'z')
  cyl(g,0x50535a,.016,-.11,s*1.03,.068,.04,'z')
  rod(g,mask,[-1,-.37,.33*s],[-.23,-.25,.91*s],.065)
  box(g,strap,-.53,-1.44,s*.56,.125,.74,.175).rotation.z=.16
  box(g,S,-.61,-1.39,s*.56,.07,.17,.21)
 }
 loop(g,0x303631,[[-1.05,-.52,0],[-1.1,-.94,.09],[-.84,-1.48,.42]],.099)
 return g
}
