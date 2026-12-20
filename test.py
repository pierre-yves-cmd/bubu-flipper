from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=1100,height=820))
 page.on('pageerror',lambda e: print(e))
 page.set_content(Path('index.html').read_text().replace('<script src="vendor/three.min.js"></script>', '<script>'+Path('vendor/three.min.js').read_text()+'</script>').replace('<script src="table.js"></script>', '<script>'+Path('table.js').read_text()+'</script>'))
 page.wait_for_function("view.width>400 && view.style.display!=='none'")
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
 assert page.evaluate("""()=>{reset();balls=[{x:185,y:400,vx:0,vy:0}];qualified=true;for(let i=0;i<5;i++)hit(balls[0],i);if(balls.length!==2||stage!==2)return false;hit(balls[0],5);return stage===3&&score>=25000}""")
 assert page.evaluate("""()=>{reset();balls=[{x:138,y:572,vx:0,vy:100}];input('L',true);input('R',true);for(let i=0;i<14;i++)step();return balls[0].vy<0&&flips.every(f=>f.a<0)}""")
 assert page.evaluate("""()=>{
 reset()
 const ball=(x,y,vy=0)=>({x,y,vx:0,vy})
 balls=[ball(180,390)]
 qualified=true;for(let n=0;n<100;n++)for(let i=0;i<6;i++){
  hit(balls[0],i)
  if(balls.length>2)return false
 }
 if(stage!==3||balls.length!==2)return false
 balls[1].y=720;step()
 if(stage!==0||balls.length!==1||life!==1)return false
 qualified=true;for(let i=0;i<5;i++)hit(balls[0],i)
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
 page.screenshot(path="docs/mobile.png")
 assert page.evaluate("""()=>{
 reset();keys.L=keys.R=false
 balls=[{x:218,y:317,vx:0,vy:-600,aimed:true}]
 for(let i=0;i<5;i++)hit(balls[0],i)
 if(balls.length!==1)return false
 step()
 if(balls[0].track!=='bridge')return false
 for(let i=0;i<310;i++)step()
 if(balls.length!==2||stage!==2)return false
 reset()
 for(let x of [161,185,209]){
  balls=[{x,y:214,vx:0,vy:-500}];step()
 }
 if(drops!==7||score!==8000)return false
 balls=[{x:132,y:223,vx:0,vy:-450}];step()
 if(score!==8600)return false
 balls=[{x:342,y:269,vx:0,vy:-600}]
 for(let i=0;i<210;i++)step()
 return balls[0].x===40&&score===12100&&!qualified
 }""")
 assert page.evaluate("""()=>{
 for(let pressed of [false,true]){
 reset();keys.R=pressed
 balls=[{x:155,y:317,vx:0,vy:-600,aimed:true}]
 step();if(balls[0].track!=='mill')return false
 for(let i=0;i<580;i++)step()
 if(balls[0].track||score!==(pressed?10000:3000))return false
 }
 keys.R=false;reset();balls=[{x:64,y:289,vx:0,vy:-170}]
 step();if(balls[0].track!=='falls')return false
 for(let i=0;i<185;i++)step()
 return balls[0].vy>0&&score===2200
 }""")
 for angle_value,level in [('25°','Eco'),('35°','Ultra')]:
  page.select_option('#angle',label=angle_value)
  page.select_option('#quality',label=level)
  assert page.evaluate("()=>{renderTable();return !view.getContext('webgl2').isContextLost()}")
 page.select_option('#quality',label='Eco')
 print('Eco FPS (software)',page.evaluate("""async()=>{let start=performance.now();for(let i=0;i<20;i++)await new Promise(requestAnimationFrame);return 20000/(performance.now()-start)}"""))
