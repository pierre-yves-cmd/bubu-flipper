"""Generate the three static camera layers from the archived Three.js scene."""
from pathlib import Path
from base64 import b64decode
from playwright.sync_api import sync_playwright

html = Path('v4/index.html').read_text().replace('requestAnimationFrame(frame)','')
scene = Path('v4/table.js').read_text().replace('renderer.render(scene,camera)', '''
  for(const item of [...bats,wind,gate,plunger,...marbles.flatMap(m=>[m.ball,m.shadow])])item.visible=false
  renderer.render(scene,camera)
''')
html = html.replace('<script src="../vendor/three.min.js"></script>', '<script>'+Path('vendor/three.min.js').read_text()+'</script>').replace('<script src="table.js"></script>', '<script>'+scene+'</script>')
html = html.replace('if(active)lamp','if(false)lamp')
html = html[:html.index(' for(let i=0;i<3;i++){oval(149')] + html[html.index(' for(let [x,y,X,Y,r,k] of walls)'):]
html = html[:html.rindex(' for(let i=0;i<3;i++){\n  let x=161')] + html[html.index(' oval(64,275'):]
html = html[:html.index(' for(let i=0;i<7;i++)line(376')] + html[html.index(' points.textContent='):]
# Import the current collision centres and ramp curves into the offline renderer.
game=Path('index.html').read_text()
def sync_section(start,end):
    global html
    html=html[:html.index(start)]+game[game.index(start):game.index(end)]+html[html.index(end):]
sync_section('const walls=[]','function rail(')
sync_section('function rampPoint','function mechanism(')
# Keep the approach clear. All target faces are drawn by the game.
html=html[:html.index(' for(let j=0;j<3;j++)oval(185,391')] + html[html.index(' for(let [x,y,X,Y,r,k] of walls)'):]
html=html[:html.index(' oval(64,275')] + html[html.index(' line(385,151'):]
html=html.replace('185+s*45,16,375','185+s*103,13,485').replace('egg(navy,0,19,15','g.scale.setScalar(.58);egg(navy,0,19,15')
html=html.replace('[[64,275],[266,315]]','[[62,315],[266,315]]').replace('x===64?ice','x===62?ice')
html=html.replace('185,45,131','185,21,131').replace('x,52,131','x,28,131').replace('185,49,123','185,25,123').replace('185,50,123','185,26,123')
html=html.replace("return 49*q","return 25*q").replace("return 49*(1-q)","return 25*(1-q)")
html=html.replace("track==='bridge'?64:track==='rail'?39:12","track==='bridge'?41:track==='rail'?32:12")
html=html.replace('wire(pts,2.4,steel)','wire(pts,2.1,steel)')
html=html[:html.index(' function height(track,q)')]+' const height=railHeight\n'+html[html.index(" for(let track of ['rail','bridge'"):]
html=html.replace('let q=j/32,[x,y]',"let q=j/32*(track==='exit'?.4:1),[x,y]")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.on('pageerror',lambda e: print(e))
    page.set_content(html)
    for i,angle in enumerate([25,30,35]):
        data=page.evaluate("""i=>{
          quality.selectedIndex=2; quality.onchange();angle.selectedIndex=i
          step();draw();renderTable()
          return view.toDataURL('image/webp',.96).split(',')[1]
        }""",i)
        Path(f'assets/v6-{angle}.webp').write_bytes(b64decode(data))
