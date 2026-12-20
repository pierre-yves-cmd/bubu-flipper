from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=1100,height=820))
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(url)
 page.wait_for_function('flips[0].line && view.width>400')
 page.wait_for_timeout(2150)
 page.screenshot(path='docs/game.png')
 page.keyboard.down('ArrowDown')
 page.wait_for_timeout(400)
 page.keyboard.up('ArrowDown')
 page.wait_for_function('balls.length && !balls[0].lane',timeout=12000)
 print(page.evaluate('[balls,score]'))
 assert page.evaluate('balls.length && !balls[0].lane')
 page.keyboard.press('Escape')
 assert page.evaluate('modal.open')
 page.keyboard.press('Escape')
 page.set_viewport_size(dict(width=375,height=740))
 page.wait_for_timeout(100)
 assert page.evaluate('document.body.scrollHeight<=innerHeight')
 print(page.evaluate("""()=>{let result=[];for(let i=0;i<=10;i++){reset();input('D',true);charge=i/10;input('D',false);while(time<25&&balls.length)step();result.push([i,Math.round(time),score,balls[0]?.x])}return result}"""))
 assert page.evaluate("""()=>{reset();balls=[{x:138,y:572,vx:0,vy:100}];input('L',true);input('R',true);for(let i=0;i<14;i++)step();return balls[0].vy<0&&flips.every(f=>f.a<0)}""")
 assert page.evaluate("""()=>{
 reset()
 const ball=(x,y,vy=0)=>({x,y,vx:0,vy})
 balls=[ball(180,390)]
 const key=()=>{
   for(let i=0;i<3;i++)hit(balls[0],i)
   finishRamp({aimed:true},'rail')
 }
 for(let i=0;i<3;i++)hit(balls[0],0)
 if(ready||locks)return false
 key()
 if(locks!==1||stage!==1)return false
 balls[0]=ball(62,329,-400);step()
 if(balls.length!==2||stage!==2||rampUntil)return false
 for(let n=0;n<100;n++){
  for(let i=0;i<6;i++)hit(balls[0],i)
  enterFalls()
  if(balls.length!==2||stage!==2||pot>100000)return false
 }
 finishRamp(balls[0],'rail')
 time=rampUntil+.1;step()
 if(rampUntil||stage!==2)return false
 basket();if(stage!==2)return false
 finishRamp(balls[0],'bridge')
 let before=score;basket()
 if(score-before!==100000||stage!==3||festival!==time+15)return false
 for(let i=0;i<100;i++){enterFalls();basket()}
 if(balls.length!==2||stage!==3)return false
 balls[1].y=720;step()
 if(stage!==0||balls.length!==1||life!==1)return false
 key();enterFalls()
 if(balls.length!==2)return false
 balls.forEach(b=>b.y=720);step()
 if(life!==2||balls.length)return false
 reset();balls=[ball(104,317,-600)];step()
 if(balls[0].track!=='rail')return false
 for(let i=0;i<260;i++)step()
 if(score!==2000||balls[0].track)return false
 balls=[ball(266,330,-400)];step()
 if(score!==12000||balls[0].track!=='scoop')return false
 for(let i=0;i<165;i++)step()
 if(balls[0].track||balls[0].vy<=0)return false
 balls=[ball(104,316.2,-200)];step()
 return balls[0].vy>0&&!balls[0].track
 }""")
 direct=page.evaluate("""()=>{
 const counts=[{},{}],old=collide
 let contact
 collide=(...args)=>{let hit=old(...args);if(hit)contact=args;return hit}
 for(let s of [1,-1])for(let x=119;x<=163;x+=2)for(let y=499;y<=580;y+=2){
 reset();keys.L=keys.R=false;step()
 balls=[{x:s===1?x:370-x,y,vx:0,vy:270}]
 keys[s===1?'L':'R']=true
 let b=balls[0],name,aim=false
 for(let i=0;i<180;i++){
 contact=null;step()
 if(!aim){if(b.aimed)aim=true;continue}
 if(b.track){name=b.track;break}
 if(contact){name='hit'+contact[1]+','+contact[2];break}
 if(b.vy>0)break
 }
 let row=counts[s===1?0:1]
 if(name)row[name]=(row[name]||0)+1
 }
 collide=old;return counts
 }""")
 print('First contact after single bat',direct)
 for row in direct:
  assert all(row.get(target,0)>0 for target in ['rail','mill','bridge','scoop','falls'])
 assert all(any(row.get('hit'+xy,0) for row in direct) for xy in ['105,149','265,149','185,253','55,365','315,354'])
 shots=page.evaluate("""()=>{
 const found={}
 for(let s of [1,-1])for(let x=102;x<=166;x++)for(let y=513;y<=575;y++){
 reset();keys.L=keys.R=false;step()
 balls=[{x:s===1?x:370-x,y,vx:0,vy:270}]
 keys.L=keys.R=true
 for(let i=0;i<300&&balls.length;i++){
 step()
 if(balls[0]?.track){found[balls[0].track]??=[s,x,y,i];break}
 }
 if(Object.keys(found).length===7)return found
 }
 return found
 }""")
 print(shots)
 assert set(shots)=={'rail','bridge','scoop','orbit','mill','falls','reverse'}
 page.evaluate("()=>{reset();keys.L=keys.R=false;step();draw()}")
 page.wait_for_timeout(2150)
 page.screenshot(path="docs/mobile.png")
 assert page.evaluate("""()=>{
 reset();keys.L=keys.R=false
 balls=[{x:218,y:317,vx:0,vy:-600,aimed:true}]
 for(let i=0;i<5;i++)hit(balls[0],i)
 if(balls.length!==1)return false
 step()
 if(balls[0].track!=='bridge')return false
 for(let i=0;i<310;i++)step()
 if(balls.length!==1||stage!==1||locks!==4||ready!==1)return false
 finishRamp({aimed:true},'rail')
 if(pot!==50000||locks!==5)return false
 lightRoute(2);finishRamp({aimed:true},'exit')
 if(pot!==75000||locks!==7)return false
 balls[0].y=720;step()
 if(life!==2||locks!==7)return false
 reset()
 for(let x of [161,185,209]){
  balls=[{x,y:214,vx:0,vy:-500}];step()
 }
 if(drops!==7||ready!==2||score!==8000)return false
 balls=[{x:121,y:223,vx:0,vy:-450}];step()
 if(score!==8600)return false
 balls=[{x:342,y:269,vx:0,vy:-600}]
 for(let i=0;i<210;i++)step()
 return balls[0].x===40&&score===12100&&!locks
 }""")
 assert page.evaluate("""()=>{
 for(let pressed of [false,true]){
 reset();keys.R=pressed
 balls=[{x:155,y:317,vx:0,vy:-600,aimed:true}]
 step();if(balls[0].track!=='mill')return false
 for(let i=0;i<580;i++)step()
 if(balls[0].track||score!==(pressed?10000:3000))return false
 }
 keys.R=false;reset();balls=[{x:62,y:329,vx:0,vy:-170}]
 step();if(balls[0].track!=='falls')return false
 for(let i=0;i<185;i++)step()
 return balls[0].vy>0&&score===2200
 }""")
 # End-to-end scoring using physical entries after injected bumper contacts.
 assert page.evaluate("""()=>{
 reset()
 const b={x:104,y:317,vx:0,vy:-600,aimed:true}
 balls=[b]
 for(let i=0;i<3;i++)hit(b,i)
 for(let i=0;i<255;i++)step()
 if(locks!==1||stage!==1)return false
 Object.assign(b,{x:62,y:329,vy:-400});step()
 if(stage!==2||balls.length!==2)return false
 Object.assign(b,{track:null,x:218,y:317,vy:-650})
 for(let i=0;i<311;i++)step()
 if(stage!==2||rampUntil<=time)return false
 const before=score,prize=pot
 Object.assign(b,{x:266,y:329,vy:-450});step()
 return stage===3&&score-before===prize&&festival>time
 }""")
 for angle_value,level in [('25°','Eco'),('30°','HD'),('35°','Ultra')]:
  page.select_option('#angle',label=angle_value)
  page.select_option('#quality',label=level)
  page.wait_for_function('Math.round(pitch*180/Math.PI)===parseInt(angle.value)')
 for version in ['v4/', '']:
  page.goto(url+version)
  page.wait_for_function('flips[0].line && view.width>400')
  page.keyboard.down('ArrowDown')
  page.wait_for_timeout(500)
  page.keyboard.up('ArrowDown')
  print(page.title(),page.evaluate("""async()=>{
    let start=performance.now(),now=start,gaps=[]
    while(now-start<8000){
      await new Promise(requestAnimationFrame)
      let next=performance.now();gaps.push(next-now);now=next
    }
    return {fps:1000*gaps.length/(now-start),p95:gaps.sort((a,b)=>a-b)[Math.floor(.95*gaps.length)]}
  }"""))
 assert not errors,errors
