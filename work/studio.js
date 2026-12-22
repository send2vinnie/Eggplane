window.capture=(i,yaw,pitch,width,height,fill,bg,edition,existing)=>{
 const model=existing||compact(plane(i,edition))
 model.rotation.y=yaw;model.updateMatrixWorld(true)
 renderer.setSize(width,height)
 camera.aspect=width/height;camera.fov=13;camera.updateProjectionMatrix()
 const distance=i===3504 && yaw!==0 && pitch!==0 ? 10.5 : 17
 camera.position.set(0,distance*Math.sin(pitch),distance*Math.cos(pitch));camera.lookAt(0,0,0);camera.updateMatrixWorld()
 let l=1e4,t=-1e4,r=-1e4,b=1e4,v=new T.Vector3()
 model.traverse(m=>{
  if(!m.geometry)return
  if(m.material.map&&m.material.transparent&&m.material.map.image.width===64)return
  const a=m.geometry.attributes.position,mx=new T.Matrix4().multiplyMatrices(camera.matrixWorldInverse,m.matrixWorld)
  for(let j=0;j<a.count;j++){v.fromBufferAttribute(a,j).applyMatrix4(mx);let x=v.x/(-v.z),y=v.y/(-v.z);l=Math.min(l,x);r=Math.max(r,x);t=Math.max(t,y);b=Math.min(b,y)}
 })
 let scale=Math.max((r-l)/camera.aspect,t-b)/fill
 if(!Number.isFinite(scale))throw Error('Invalid coordinates '+i)
 camera.fov=2*Math.atan(scale/2)*180/pi;camera.setViewOffset(width,height,height*(r+l)/2/scale,-height*(t+b)/2/scale,width,height)
 scene.background=bg?new T.Color(bg):null
 renderer.render(scene,camera)
 let image=renderer.domElement.toDataURL('image/webp',.96)
 if(existing)return image
 model.removeFromParent();model.traverse(a=>{a.geometry?.dispose();a.material?.map?.dispose();a.material?.dispose()})
 return image
}
