window.detail=(m,existing)=>{
 const model=existing||compact(plane(m.i,m.ed))
 const [yaw,pitch]=m.view
 model.rotation.y=yaw;model.updateMatrixWorld(true)
 renderer.setSize(464,330)
 camera.clearViewOffset()
 camera.aspect=464/330;camera.fov=2*Math.atan(([6,24,23,60503,60504,60507].includes(m.i)?1.97:1.49)/34)*180/pi
 camera.updateProjectionMatrix()
 const focus=new T.Vector3(...m.point);model.userData.warp?.(focus);focus.applyAxisAngle(new T.Vector3(0,1,0),yaw)
 camera.position.set(0,17*Math.sin(pitch),17*Math.cos(pitch)).add(focus);camera.lookAt(focus)
 renderer.render(scene,camera)
 const output=renderer.domElement.toDataURL('image/webp',.89)
 model.removeFromParent();model.traverse(a=>{a.geometry?.dispose();a.material?.map?.dispose();a.material?.dispose()})
 return output
}
