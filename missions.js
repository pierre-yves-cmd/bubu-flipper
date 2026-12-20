// One bit per route: berries, JAM, stars. A key survives a lost single ball.
let ready=0,locks=0,pot=0
const bitCount=n=>(n&1)+((n>>1)&1)+((n>>2)&1)
const routeNumber={rail:1,exit:2,bridge:3}
function resetMissions(){
 ready=locks=0;pot=25000;stage=0;lit.clear();drops=0;rampUntil=0
}
function lightRoute(n){
 let mask=1<<(n-1)
 if(stage>=2||((ready|locks)&mask))return
 ready|=mask
 say(t('Rampe '+n+' allumée','Ramp '+n+' lit'));beep(930)
}
function finishRamp(b,track){
 const n=routeNumber[track],mask=1<<(n-1)
 if(stage===2){
  rampUntil=time+15
  say(t('Jackpot → panier !','Jackpot → basket!'));beep(1100)
 }else if(stage<2&&(ready&mask)&&b.aimed){
  ready&=~mask;locks|=mask;stage=1
  pot=25000*bitCount(locks)
  add(5000);rampUntil=time+8
  say(t('Clé +5000 • Cascade','Key +5000 • Falls'));beep(1180)
 }else{
  rampUntil=time+8
  say(t('Rampe ','Ramp ')+n+t(' ✓ · Vise le panier',' ✓ · Aim for basket'))
 }
}
function enterFalls(){
 if(stage!==1||!locks||balls.length!==1||tilt)return
 stage=2;lit.clear();ready=drops=rampUntil=0
 // The captured ball is still counted. Only one new ball may enter.
 balls.push({x:60,y:70,vx:300,vy:0})
 add(6000);say('MULTIBALL • '+pot);beep(990)
}
function basket(){
 if(stage===2&&time<rampUntil&&balls.length===2){
  stage=3;festival=0;add(pot);festival=time+15
  say('JACKPOT +'+pot);beep(1320)
 }else{
  let bonus=time<rampUntil
  add(bonus?10000:1500);say(bonus?'COMBO +10000':t('Panier +1500','Basket +1500'))
  beep(bonus?960:490)
 }
 rampUntil=0
}
function objective(){
 if(stage===3)return 'Jackpot +'+pot
 if(stage===2)return time<rampUntil?t('Panier droit','Right basket')+' • '+pot+' • '+Math.ceil(rampUntil-time)+' s':t('Multibille → une rampe','Multiball → hit a ramp')
 const targets=[1,2,3].filter(n=>ready&(1<<(n-1))).join(' / ')
 if(locks)return t('Cascade → multibille','Falls → multiball')+' • '+pot
 if(ready)return t('Vise la rampe ','Shoot ramp ')+targets
 return '🍓 '+[0,1,2].filter(i=>lit.has(i)).length+'/3  ·  JAM '+bitCount(drops)+'/3  ·  ★ '+[3,4].filter(i=>lit.has(i)).length+'/2'
}
function hint(){
 if(stage===2)return time<rampUntil?t('Panier droit !','Right basket!'):t('Rampe → panier','Ramp → basket')
 if(stage===3)return 'JACKPOT ✓'
 if(locks===7)return t('Vise la cascade','Shoot the falls')
 if(locks&&ready)return t('Clé → rampe ','Key → ramp ')+[1,2,3].filter(n=>ready&(1<<(n-1))).join(' / ')
 if(locks)return t('Autre clé +25 000','Extra key +25,000')
 if(ready)return t('Rampe → clé','Ramp → key')
 return t('Complète une série','Complete a set')
}
