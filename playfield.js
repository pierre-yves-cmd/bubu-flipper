// Project dynamic pieces with the same camera as the archived V4 scene.
let pitch, cos, sin
function camera(degrees){
 pitch=degrees*Math.PI/180
 cos=Math.cos(pitch);sin=Math.sin(pitch)
}
camera(30)
angle.onchange=async()=>{
 const degrees=parseInt(angle.value),image=new Image()
 image.src='assets/night-'+degrees+'.webp'
 await image.decode()
 if(parseInt(angle.value)!==degrees)return
 view.style.backgroundImage='url('+image.src+')'
 camera(degrees)
}
quality.onchange=()=>{
 const scale=[.85,1.35,2][quality.selectedIndex]
 view.width=Math.round(520*scale);view.height=Math.round(735*scale)
 c.setTransform(view.width/520,0,0,view.height/735,0,0)
 c.lineCap=c.lineJoin='round';c.textAlign='center'
}
quality.onchange()
const focal=367.5/Math.tan(Math.PI/15)
function project(x,y,h=0){
 const z=y-374,k=focal/(1690-z*sin-h*cos)
 return [260+(x-210)*k,367.5+(z*cos-h*sin)*k,k]
}
function local(x,y,h,fn){
 const [u,v,k]=project(x,y,h)
 c.save();c.translate(u,v);c.scale(k,k*cos);fn();c.restore()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const durations={mill:.85,exit:.9,rail:1.05,bridge:1.28,reverse:.79,orbit:.86}
function ballHeight(b){
 if(!b.track)return 0
 if(b.track==='loft')return 49
 if(!durations[b.track])return -5
 const q=Math.min(1,(time-b.entered)/durations[b.track])
 if(b.track==='mill')return 49*q
 if(b.track==='exit')return 49*(1-q)
 return ({reverse:6,rail:39,bridge:64,orbit:12}[b.track])*Math.sin(q*Math.PI)
}
function marble(b){
 const h=ballHeight(b),[x,y,k]=project(b.x,b.y,h+11),r=k*(h<0?6:10)
 if(h>=0)local(b.x+3,b.y+6,1,()=>oval(0,0,12,10,'#08042399'))
 const metal=c.createRadialGradient(x-.35*r,y-.5*r,.2,x,y,r)
 ;['white','#c7f5ff','#7a9abb','#17142f','#7998c6','white'].forEach((col,i)=>metal.addColorStop(i/5,col))
 oval(x,y,r+1.5,r+1.5,'#fff',1);oval(x,y,r,r,metal)
 oval(x-r*.32,y-r*.46,r*.28,r*.16,'white')
}
function renderTable(){
 c.clearRect(0,0,520,735)
 const pulse=reduced.matches?0:Math.sin(time*5)
 local(111,44,47,()=>{
  c.rotate(reduced.matches?0:time+4*Math.min(0,time-spinEnd))
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);bar(6,0,29,0,3,cream)}
  oval(0,0,6,6,red,1)
 })
 pads.forEach(([x,y],i)=>{
  let done=lit.has(i)
  if((i<3?0:i<5?1:2)!==stage&&!done)return
  local(x,y,i<3?14:1,()=>{
   let r=(i<3?32:21)+pulse
   c.strokeStyle=done?mint:gold;c.lineWidth=3
   c.beginPath();c.arc(0,0,r,0,7);c.stroke()
   if(done){oval(18,-12,10,10,mint,1);label('✓',18,-6,16)}
  })
 })
 for(let i=0;i<3;i++){
  local(161+i*24,199,3,()=>{
   bar(-6,0,6,0,7,drops&(1<<i)?'#473751':gold)
   if(!(drops&(1<<i)))label('JAM'[i],0,4,11)
  })
  local(149+i*36,470,0,()=>{
   oval(0,0,14,14,i<=stage?gold:cream,2);label(['♥','★','♛'][i],0,6,16,i<=stage?red:ink)
  })
 }
 local(132,222,2,()=>{
  bar(-14,0,14,0,2,cream)
  oval(0,0,11,2+8*Math.abs(Math.cos(Math.max(0,spinEnd-time)*23)),red,1)
  label('✦',0,4,11,cream)
 })
 if(time<spinEnd)local(155,311,20,()=>bar(-12,0,12,0,3,mint))
 for(let s of [-1,1])local(185+s*57,473,1,()=>{
  oval(0,0,8,8,qualified?mint:gold,1);label(qualified?'✓':'↑',0,5,13)
 })
 if(time<rampUntil)local(266,315,2,()=>{oval(0,0,15,15,red);label(Math.ceil(rampUntil-time),0,6,17,cream)})
 local(185,515,1,()=>label(combo>1&&time-lastHit<1.6?'× '+combo:'✦',0,0,24,gold))
 for(let f of flips)if(f.line){
  let [x,y,X,Y,r]=f.line
  local(x,y,12,()=>{
   bar(0,0,X-x,Y-y,r,cream);line(0,0,X-x,Y-y,r*.82,red);oval(0,0,r*.6,r*.6,gold,2)
  })
 }
 if(charge)local(385,541,1,()=>{
  line(0,0,0,-charge*380,11,mint);line(0,-236,0,-296,10,gold)
 })
 local(385,598+charge*32,7,()=>{
  for(let i=0;i<7;i++)line(-8,5+i*(8-charge*5),8,12+i*(8-charge*5),3,cream)
  bar(-10,0,10,0,5,red)
 })
 fx=fx.filter(([x,y,n,start])=>{
  let age=time-start
  if(age>.6)return false
  let [u,v]=project(x,y,24)
  c.fillStyle=ink;c.font='900 16px system-ui';c.lineWidth=3;c.strokeStyle=ink
  v-=reduced.matches?0:age*55
  c.strokeText('+'+n,u,v);label('+'+n,u,v,16,cream)
  if(!reduced.matches&&quality.selectedIndex)for(let i=0;i<7;i++)oval(u+age*70*Math.sin(i*3),v+age*70*Math.cos(i*3),2,2,i%2?mint:gold)
  return true
 })
 if(!balls.length)marble({x:385,y:582+charge*32})
 else balls.forEach(marble)
 const [u,v]=project(186,653)
 line(u-150,v,u+150,v,42,ink)
 label(tilt?'TILT':festival>time?'FESTIVAL ×2 · '+Math.ceil(festival-time):time<until?notice:!balls.length?(charge?Math.round(charge*100)+' %':t('Maintiens ↓ puis relâche','Hold ↓ then release')):time<save?t('Protection • ','Ball save • ')+Math.ceil(save-time):['BERRY TIME','STAR TIME','JACKPOT ♥','MULTIBALL ✓'][stage],u,v+6,18,cream)
}
