// Project dynamic pieces with the same camera as the archived V4 scene.
let pitch, cos, sin
function camera(degrees){
 pitch=degrees*Math.PI/180
 cos=Math.cos(pitch);sin=Math.sin(pitch)
}
camera(35)
angle.onchange=async()=>{
 const degrees=parseInt(angle.value),image=new Image()
 image.src='assets/v6-'+degrees+'.webp'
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
 if(b.track==='loft')return 25
 if(!durations[b.track])return -5
 const q=Math.min(1,(time-b.entered)/durations[b.track])
 return railHeight(b.track,q)
}
function marble(b){
 const h=ballHeight(b),[x,y,k]=project(b.x,b.y,h+11),r=k*(h<0?6:10)
 if(h>=0)local(b.x+3,b.y+6,1,()=>oval(0,0,12,10,'#08042399'))
 const metal=c.createRadialGradient(x-.35*r,y-.5*r,.2,x,y,r)
 ;['white','#c7f5ff','#7a9abb','#17142f','#7998c6','white'].forEach((col,i)=>metal.addColorStop(i/5,col))
 oval(x,y,r+1.5,r+1.5,'#fff',1);oval(x,y,r,r,metal)
 oval(x-r*.32,y-r*.46,r*.28,r*.16,'white')
}
// Build the light strips only when the camera changes.
const ramps=[
 {id:'rail',w:18,color:'#40ffcd',shade:'#126565'},
 {id:'mill',w:16,color:'#ffdb54',shade:'#a64c12'},
 {id:'bridge',w:17,color:'#ff79bb',shade:'#9d235e'}
]
function strip(id,q){
 const [x,y]=pathPoint(id,q)
 return project(x,y,railHeight(id,q)+4)
}
function rampLights(){
 for(const [index,r] of ramps.entries()){
  const {id,w,color,shade}=r
  const required=stage===2?time>=rampUntil:!!(ready&(1<<index))
  const won=stage<2&&!!(locks&(1<<index))
  if(r.pitch!==pitch){
   r.pitch=pitch
   r.path=new Path2D()
   for(let j=0;j<=60;j++){
    const [x,y]=strip(id,j/60)
    if(!j)r.path.moveTo(x,y)
    else r.path.lineTo(x,y)
   }
  }
  const riding=balls.some(b=>b.track===id||id==='mill'&&['loft','exit'].includes(b.track))
  c.save()
  c.globalAlpha=riding?.84:required?.85:.30
  c.lineWidth=14;c.strokeStyle=shade;c.stroke(r.path)
  c.lineWidth=3;c.strokeStyle=color;c.stroke(r.path)
  c.restore()
  for(let j=1;j<16;j++){
   const [x,y]=strip(id,j/16)
   const flash=!reduced.matches&&required&&Math.floor(time*10)%5===j%5
   const radius=flash||riding?3:1.75
   oval(x,y,radius,radius,flash||riding?cream:color)
  }
  const [x,y]=pathPoint(id,0)
  local(x,y,5,()=>{
   // The span between the posts matches the game's entry test.
   for(const s of [-1,1]){
    line(s*w,0,s*11,-29,8,ink)
    line(s*w,0,s*11,-29,5,color)
    oval(s*w,0,4,4,cream,1)
   }
   line(11-w,-15,w-11,-15,23,ink)
   line(11-w,-15,w-11,-15,19,riding?cream:color)
   if(required){
    c.strokeStyle=cream;c.lineWidth=3
    c.beginPath();c.roundRect(-w-2,-30,2*w+4,30,8);c.stroke()
   }
   label(riding||won?'✓':index+1,0,-8,19,ink)
   for(let j=0;j<3;j++){
    const d=10+12*j
    const bright=required&&(reduced.matches||Math.floor(time*6)%3===2-j)
    for(const [width,col] of [[9,ink],[5,bright||riding?cream:color]]){
     c.beginPath();c.moveTo(-10,d+7);c.lineTo(0,d);c.lineTo(10,d+7)
     c.lineWidth=width;c.strokeStyle=col;c.stroke()
    }
   }
  })
 }
 if(reduced.matches)return
 for(const b of balls){
  if(!['rail','mill','bridge','exit'].includes(b.track))continue
  const q=(time-b.entered)/durations[b.track]
  for(let j=1;j<=6;j++){
   const f=q-j*.014
   if(f<0)break
   const [x,y]=pathPoint(b.track,f)
   const [u,v]=project(x+(b.track==='exit'?(b.exitX-210)*Math.max(0,1-4*f):0),y,railHeight(b.track,f)+10)
   oval(u,v,6-j*.8,6-j*.8,'#fffae4da')
  }
 }
}

function renderTable(){
 c.clearRect(0,0,520,735)
 const pulse=reduced.matches?0:Math.sin(time*5)
 local(111,44,47,()=>{
  c.rotate(reduced.matches?0:time+4*Math.min(0,time-spinEnd))
  for(let i=0;i<4;i++){c.rotate(Math.PI/2);bar(6,0,29,0,3,cream)}
  oval(0,0,6,6,red,1)
 })
 // The logo is printed on the playfield, outside the shot mouths.
 local(185,419,0,()=>{
  c.rotate(-.07)
  c.font='italic 900 29px Georgia'
  c.strokeStyle=ink;c.lineWidth=7;c.strokeText('Berry Picnic',0,2)
  c.strokeStyle='#c13b61';c.lineWidth=4;c.strokeText('Berry Picnic',0,0)
  c.fillStyle=cream;c.fillText('Berry Picnic',0,0)
  for(let s of [-1,1])label('✦',s*61,21,12,gold)
 })
 // Water and timber give the two scoops different visual landmarks.
 local(62,315,0,()=>{
  for(let i=0;i<5;i++){
   let x=(i-2)*5
   line(x-4,-47,x,-9,4,['#2489a8','#47c8d7','#9efcff'][i%3])
   let y=-45+(reduced.matches?i*4:(time*58+i*13)%26)
   line(x-3,y,x-2,y+5,1.8,cream)
  }
 })
 local(266,315,0,()=>{
  c.beginPath();c.arc(0,-11,16,Math.PI,2*Math.PI);c.strokeStyle='#e99c4a';c.lineWidth=4;c.stroke()
  for(let j=0;j<3;j++)line(-15+j*2,9+j*5,15-j*2,9+j*5,4,j%2?'#f7b755':'#ca7438')
 })
 rampLights()
 for(const id of ['reverse','orbit']){
  const [x,y]=pathPoint(id,0)
  local(x,y,7,()=>{
   if(id==='orbit')c.translate(-6,0)
   oval(0,0,12,14,ink,1)
   label(id==='orbit'?'↶':'↷',0,7,21,cream)
  })
 }
 for(let [x,y,col] of [[62,315,mint],[266,315,gold]])local(x,y,3,()=>{
  oval(0,0,18,18,col,2);oval(0,0,15,15,'#070d26');oval(0,4,12,9,'#292141')
  const open=x===62?stage===1:stage===2&&time<rampUntil
  if(open){
   c.lineWidth=3;c.strokeStyle=cream;c.beginPath();c.arc(0,0,22+pulse,0,7);c.stroke()
   label(x===62?'×2':'JP',0,6,16,gold)
   for(let j=0;j<2;j++)label('⌃',0,37+j*10,18,cream)
  }else label('↓',0,7,20,col)
 })
 pads.forEach(([x,y],i)=>{
  let done=lit.has(i),active=(stage<2&&i<5&&!done)||(stage===2&&i===5&&pot<100000)
  local(x,y,i<3?12:9,()=>{
   if(i<3){
    for(let j=-1;j<2;j++)for(let row=0;row<2;row++){
     let dx=j*(row?8:12)
     oval(dx,row*8-5,1.4,2.4,'#ffeaaa',0,dx*.026)
    }
   }
   if(i>=3){
    oval(0,5,21,21,'#aa4e30',2)
    oval(0,0,21,21,active?cream:gold,2)
    oval(0,0,17,17,i===5?'#c83258':'#6b2751')
    label(i===5?'♥':'★',0,9,24,active?cream:gold)
   }
   if(!done&&!active)return
   let r=(i<3?31:24)+pulse
   c.strokeStyle=done?mint:gold;c.lineWidth=3
   c.beginPath();c.arc(0,0,r,0,7);c.stroke()
   if(active){
    for(let j=0;j<8;j++)oval(r*Math.cos(j*.7854),r*Math.sin(j*.7854),2,2,cream)
   }else{oval(16,-10,11,11,mint,1);label('✓',16,-4,17,ink)}
  })
 })
 for(let i=0;i<3;i++){
  local(161+i*24,199,3,()=>{
   if(stage>=2)return
   bar(-6,0,6,0,7,drops&(1<<i)?'#473751':gold)
   if(!(drops&(1<<i)))label('JAM'[i],0,4,11)
  })
  local(122+i*63,472,0,()=>{
   const won=locks&(1<<i),litRamp=ready&(1<<i)
   const color=ramps[i].color
   if(stage>=2){
    if(i===1)label(stage===2?'MULTIBALL':festival>time?'FESTIVAL':'JACKPOT ✓',0,7,19,gold)
    return
   }
   line(-15,0,15,0,29,ink)
   line(-15,0,15,0,25,won?mint:litRamp?gold:'#393050')
   label(won?'✓':litRamp?'↑':['🍓','JAM','★'][i],-10,6,i===1&&!won&&!litRamp?12:17,won||litRamp?ink:cream)
   oval(15,0,11,11,color,1);label(i+1,15,6,16,ink)
   if(!won&&!litRamp){
    const count=i===2?2:3
    for(let j=0;j<count;j++){
     let done=i===1?drops&(1<<j):lit.has(i===0?j:3+j)
     oval((j-(count-1)/2)*11,19,4,4,done?color:'#756486',1)
    }
   }
  })
 }
 local(121,222,2,()=>{
  bar(-14,0,14,0,2,cream)
  oval(0,0,11,2+8*Math.abs(Math.cos(Math.max(0,spinEnd-time)*23)),red,1)
  label('✦',0,4,11,cream)
 })
 if(time<spinEnd)local(155,311,20,()=>bar(-12,0,12,0,3,mint))
 if(stage!==2&&time<rampUntil)local(266,315,2,()=>{oval(0,0,15,15,red);label(Math.ceil(rampUntil-time),0,6,17,cream)})
 local(185,526,1,()=>label(combo>1&&time-lastHit<1.6?'× '+combo:'✦',0,0,24,gold))
 for(let f of flips)if(f.line){
  let [x,y,X,Y,r]=f.line
  const [u,v,k]=project(x,y,12),[U,V]=project(X,Y,12)
  bar(u,v,U,V,r*k,cream)
  line(u,v,U,V,r*k*.84,red)
  line(u,v-2,U,V-2,1.5,'#ffb5ab')
  oval(u,v,r*.67*k,r*.67*k,gold,2);oval(u,v,2,2,ink)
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
 label(tilt?'TILT':time<until?notice:festival>time?'FESTIVAL ×2 · '+Math.ceil(festival-time):!balls.length?(charge?Math.round(charge*100)+' %':t('Maintiens ↓ puis relâche','Hold ↓ then release')):time<save?t('Protection • ','Ball save • ')+Math.ceil(save-time):hint(),u,v+6,18,cream)
}
