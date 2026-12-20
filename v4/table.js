function createTable(T){
 const renderer=new T.WebGLRenderer({canvas:view,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(24,520/735,10,3600)
 const V=T.Vector3,rose=0xff375e,aqua=0x40fce0,honey=0xffc054,navy=0x221b45,steel=0x9baac9
 const size=()=>{let scale=[.76,1.15,1.75][quality.selectedIndex];renderer.setSize(520*scale,735*scale,false)}
 quality.onchange=size;size()
 scene.add(new T.HemisphereLight(0xfffaff,0x8062a4,1.65))
 for(let [x,z,color] of [[-400,-220,0xffedc4],[360,280,0x83ceff]]){
  let light=new T.DirectionalLight(color,1.8);light.position.set(x,550,z);scene.add(light)
 }
 const mats=new Map(),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,14),disc=new T.CylinderGeometry(1,1,1,32)
 function mesh(g,m,x,h,z,parent=scene){
  if(typeof m==='number'){
   if(!mats.has(m))mats.set(m,new T.MeshPhongMaterial({color:m,shininess:65,specular:0x444466}))
   m=mats.get(m)
  }
  let o=new T.Mesh(g,m);o.position.set(x,h,z);parent.add(o);return o
 }
 function shape(g,m,x,h,z,w,d,l,p){let o=mesh(g,m,x,h,z,p);o.scale.set(w,d,l);return o}
 const box=(...a)=>shape(cube,...a),egg=(...a)=>shape(sphere,...a)
 function group(x,h,z){let o=new T.Group();scene.add(o);o.position.set(x,h,z);return o}
 function glow(color){return new T.MeshBasicMaterial({color})}
 const fire=glow(0xffdf74),ice=glow(aqua),pink=glow(0xff6997)
 function wire(points,r,m){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*2,r,7,false),m,0,0,0)
 }
 const texture=new T.CanvasTexture(board);texture.colorSpace=T.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=T.LinearFilter
 box(navy,210,-15,350,429,29,706)
 mesh(new T.PlaneGeometry(420,700),new T.MeshBasicMaterial({map:texture}),210,0,350).rotation.x=-Math.PI/2
 for(let x of [1,419]){
  box(steel,x,2,350,7,23,700);box(navy,x,14,350,8,4,700)
  box(ice,x,16.3,350,2,1,680)
 }
 for(let [x,y,X,Y,r,k] of walls){
  let g=group(x,8,y),len=Math.hypot(X-x,Y-y);g.rotation.y=-Math.atan2(Y-y,X-x)
  box(k?rose:0x397588,len/2,0,0,len,15,r*2,g)
  box(k?pink:ice,len/2,8,0,len,1,3,g)
  shape(disc,steel,0,1,0,r+1,19,r+1,g)
  egg(honey,0,11,0,3,2,3,g)
 }
 const bats=flips.map(f=>{
  let p=group(f.x,10,f.y||576),l=f.len||79,r=f.len?7:10
  box(rose,l/2,0,0,l,13,2*r,p);box(0xffefc8,l/2,8,0,l,4,2*r-2,p)
  for(let x of [0,l])shape(disc,0xffefc8,x,2,0,r,16,r,p)
  box(rose,l/2,10.2,0,l-10,1,4,p);egg(steel,0,11,0,5,2,5,p)
  return p
 })
 // Raised rails and shared heights for the moving balls
 function height(track,q){
  if(track==='reverse')return 6*Math.sin(q*Math.PI)
  if(track==='mill')return 49*q
  if(track==='exit')return 49*(1-q)
  return (track==='bridge'?64:track==='rail'?39:12)*Math.sin(Math.PI*q)
 }
 for(let track of ['rail','bridge','orbit','mill','exit']){
  let color={rail:ice,bridge:pink,orbit:fire,mill:fire,exit:ice}[track]
  for(let side of [-1,1]){
   let pts=[]
   for(let j=0;j<=32;j++){
    let q=j/32,[x,y]=pathPoint(track,q),[a,b]=pathPoint(track,q+.001)
    let angle=Math.atan2(b-y,a-x)
    pts.push(new V(x-side*11*Math.sin(angle),height(track,q)+5,y+side*11*Math.cos(angle)))
    if(j%5===2&&j<31&&side===1){
     let h=height(track,q)
     box(steel,x,h+1,y,25,2,3).rotation.y=-angle-Math.PI/2
     egg(color,x,h+4,y,2,2,2)
    }
   }
   wire(pts,2.4,steel);wire(pts.map(v=>v.clone().add(new V(0,2,0))),1,color)
  }
 }
 box(0x285e78,185,45,131,116,7,51)
 for(let x of [128,242])box(honey,x,52,131,3,9,51)
 shape(disc,fire,185,49,123,14,1,14)
 box(rose,185,50,123,16,2,16).rotation.y=.78
 for(let [x,z] of [[64,275],[266,315]]){
  mesh(new T.TorusGeometry(17,3,8,32),x===64?ice:fire,x,3,z).rotation.x=Math.PI/2
 }
 // Forest, cabin and working windmill
 for(let [x,z,h] of [[27,62,70],[54,41,98],[85,32,63],[283,33,90],[313,38,72],[347,62,61],[22,349,38],[355,386,45]]){
  for(let j=0;j<3;j++)mesh(new T.ConeGeometry(h*(.27-j*.045),h*.58,8),[0x075258,0x118673,0x26ab8e][j],x,h*(.29+j*.22),z)
 }
 box(0xb65235,189,25,20,113,50,36)
 for(let s of [-1,1])box(0x972749,189+s*32,61,20,73,9,52).rotation.z=-s*.41
 for(let x of [150,163,216,229])for(let h of [21,34])box(fire,x,h,39,10,10,3)
 box(navy,189,16,39,20,32,4)
 let wind=group(111,47,44)
 shape(disc,0xffcb81,111,21,29,16,51,16)
 for(let j=0;j<4;j++){
  let a=j*Math.PI/2
  box(0xfff0bc,17*Math.cos(a),17*Math.sin(a),0,29,7,3,wind).rotation.z=a+.13
 }
 egg(rose,0,0,2,6,6,4,wind)
 for(let j=0;j<7;j++)box(j%2?ice:0x1283ce,37+j*4,13,267,3,27,6)
 const berries=pads.slice(0,3).map(([x,y])=>{
  shape(disc,steel,x,5,y,28,10,28)
  let p=group(x,11,y)
  egg(rose,0,5,0,24,17,24,p)
  for(let j=0;j<7;j++){
   let a=j*.8976
   egg(fire,17*Math.cos(a),17,17*Math.sin(a),1.7,1.5,2.5,p)
   egg(0x23ae62,6*Math.cos(a),22,6*Math.sin(a),5,3,8,p).rotation.y=-a
  }
  return p
 })
 // A small procedural reflection map keeps the steel readable in motion.
 let env=document.createElement('canvas');env.width=256;env.height=128
 let ctx=env.getContext('2d')
 for(let [y,col] of [[0,'#ffffff'],[36,'#96cdf3'],[59,'#111a35'],[75,'#617483'],[94,'#faf6ff']]){
  ctx.fillStyle=col;ctx.fillRect(0,y,256,128-y)
 }
 let map=new T.CanvasTexture(env);map.mapping=T.EquirectangularReflectionMapping
 let chrome=new T.MeshStandardMaterial({metalness:.98,roughness:.13,envMap:map,envMapIntensity:1.55,depthTest:false})
 const marbles=[0,1].map(()=>{
  let ball=egg(chrome,0,10,0,10,10,10);ball.renderOrder=10
  let shadow=egg(new T.MeshBasicMaterial({color:0x06031a,transparent:true,opacity:.58}),0,1,0,12,1,11)
  return {ball,shadow}
 })
 let mascots=[-1,1].map(s=>{
  let g=group(185+s*45,16,375),coat=s<0?0xfff4df:0xff9745
  egg(coat,0,0,0,32,22,25,g)
  for(let k of [-1,1]){
   egg(coat,k*16,9,-21,8,10,s<0?24:13,g).rotation.y=-k*.28
   egg(0xff9a95,k*16,17,-22,4,4,s<0?17:8,g)
   egg(navy,k*12,20,6,3,4,4,g);egg(0xff8292,k*20,15,12,5,3,3,g)
  }
  egg(navy,0,19,15,4,3,3,g);return g
 })
 // Batch fixed parts with identical geometry and finish.
 const batches=new Map()
 for(let item of scene.children){
  if(![disc,cube,sphere].includes(item.geometry))continue
  let key=item.geometry.uuid+item.material.uuid
  if(!batches.has(key))batches.set(key,[])
  batches.get(key).push(item)
 }
 for(let parts of batches.values()){
  if(parts.length<3||parts.some(o=>marbles.some(m=>m.ball===o||m.shadow===o)))continue
  let batch=new T.InstancedMesh(parts[0].geometry,parts[0].material,parts.length)
  parts.forEach((p,i)=>{p.updateMatrix();batch.setMatrixAt(i,p.matrix);scene.remove(p)})
  scene.add(batch)
 }
 wire(Array.from({length:33},(_,i)=>{let [x,y]=pathPoint('reverse',i/32);return new V(x,3,y)}),1.6,ice)
 const gate=box(honey,155,4,311,27,6,3)
 const plunger=box(rose,385,8,598,26,12,8)
 const sparks=Array.from({length:16},(_,i)=>egg(i%2?fire:ice,0,0,0,2,2,2))
 return function(){
  let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let a=parseInt(angle.value)*Math.PI/180,d=1690-(festival>time&&!reduced?18:0)
  camera.position.set(210,d*Math.cos(a),374+d*Math.sin(a));camera.lookAt(210,0,374)
  texture.needsUpdate=true
  gate.position.y=spinEnd>time?20:4
  plunger.position.z=598+charge*32
  wind.rotation.z+=modal.open?0:(spinEnd>time?.14:.015)
  for(let m of marbles)m.ball.material.envMapIntensity=1.6+.25*Math.sin(time*5)
 
  mascots.forEach((g,i)=>g.rotation.y=reduced?0:.15*Math.sin(2*time+i*3))
  berries.forEach((g,i)=>g.position.y=lit.has(i)?5:11)
  bats.forEach((g,i)=>g.rotation.y=flips[i].s===1?-flips[i].a:Math.PI+flips[i].a)
  marbles.forEach(({ball,shadow},i)=>{
   let b=balls[i]||(!i&&!balls.length?{x:385,y:582+charge*32}:null)
   ball.visible=shadow.visible=!!b
   if(!b)return
   let h=b.track==='loft'?49:b.track==='falls'||b.track==='scoop'?-5:b.track?height(b.track,Math.min(1,(time-b.entered)/({mill:.85,exit:.9,rail:1.05,bridge:1.28,reverse:.79,orbit:.86}[b.track]))):0
   ball.scale.setScalar(h<0?5:10);ball.position.set(b.x,h+11,b.y)
   shadow.position.set(b.x+3,1,b.y+5)
  })
  let last=fx.at(-1)
  sparks.forEach((o,j)=>{
   o.visible=!!last&&!reduced&&quality.selectedIndex>0
   if(o.visible){let q=time-last[3];o.position.set(last[0]+Math.cos(j*2.4)*q*75,12+45*Math.sin(q*5),last[1]+Math.sin(j*2.4)*q*75)}
  })
  renderer.render(scene,camera)
 }
}
let renderTable
try{renderTable=createTable(THREE)}catch(error){
 console.error(error);view.style.display='none'
 let link=document.createElement('a');link.href='../v3/';link.textContent='WebGL indisponible • Jouer en 2D / Play in 2D';view.after(link)
 renderTable=()=>{}
}
