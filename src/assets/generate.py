from pathlib import Path
import random
p=Path(__file__).parent
W,H=1440,900
# Original vector concept illustrations; not photographs. One architectural vocabulary across scenes.
def render(name,kind,evening=False,garden=False):
 r=random.Random(45)
 sky='#e0c3a2' if evening else '#c5d7d4'; water='#5d797a' if evening else '#628e90'; far='#829895' if not evening else '#817e79'
 s=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{sky}"/><stop offset="1" stop-color="#eee3cd"/></linearGradient><linearGradient id="sea" x2="0" y2="1"><stop stop-color="{water}"/><stop offset="1" stop-color="#315c63"/></linearGradient><linearGradient id="floor" x2="0" y2="1"><stop stop-color="#b89b7e"/><stop offset="1" stop-color="#e0c5a3"/></linearGradient><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="3" stitchTiles="stitch"/></filter></defs>']
 def rect(x,y,w,h,c,extra=''):s.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}" {extra}/>')
 def poly(points,c):s.append(f'<polygon points="{points}" fill="{c}"/>')
 def line(x,y,x2,y2,c,w=2,op=1):s.append(f'<path d="M{x} {y}L{x2} {y2}" stroke="{c}" stroke-width="{w}" opacity="{op}"/>')
 def ellipse(x,y,rx,ry,c,op=1):s.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" opacity="{op}"/>')
 rect(0,0,W,490,'url(#sky)'); ellipse(1110,170,68,68,'#f7e4be',.85) if evening else None
 poly('0,370 80,337 180,352 300,295 410,340 540,354 650,314 760,357 900,331 1050,379 1200,329 1440,365 1440,470 0,470',far)
 poly('0,404 160,382 270,402 400,370 570,413 760,402 930,374 1120,421 1440,391 1440,490 0,490','#647f7e')
 rect(0,438,W,462,'url(#sea)')
 for i in range(270):
  y=r.randint(444,895); x=r.randint(0,W); l=r.randint(5,95)*((y-400)/500+.2); line(x,y,min(W,x+l),y,'#e9e2cc',r.choice([1,1,2]),r.uniform(.1,.45))
 if kind=='exterior':
  poly('0,710 200,627 600,684 960,602 1440,655 1440,900 0,900','#7f8870')
  poly('135,700 135,435 750,340 1110,470 1110,717','#eee3d0'); poly('135,435 750,340 1110,470 1080,485 750,377 125,468','#544f45'); poly('750,377 1110,485 1110,717 750,731','#c9b397')
  for x in [190,372,554]:rect(x,478-(x-190)*.08,145,186,'#354f52');rect(x+7,486-(x-190)*.08,131,170,'#859e99');line(x+73,480-(x-190)*.08,x+73,660-(x-190)*.08,'#5b5145',5)
  for x in [785,935]:rect(x,500,112,164,'#3f5756');rect(x+6,507,100,151,'#9caea2')
  poly('103,711 750,731 1160,705 1370,802 280,844','#c8ad89')
  for i in range(15):line(135+i*35,717+i*6,250+i*71,842,'#987a60',1,.6)
  for x,y in [(60,710),(1210,695),(1340,720),(100,830),(1390,860)]:
   for i in range(50):ellipse(x+r.randint(-55,55),y+r.randint(-38,38),r.randint(5,17),r.randint(4,12),r.choice(['#53654c','#6f805c','#a3a17c','#405846']),.9)
 elif kind=='terrace':
  poly('0,670 1440,670 1440,900 0,900','url(#floor)')
  for i in range(18):line(i*83,900,720+(i-9)*49,670,'#8a705b',2,.7)
  for x in [0,260,540,820,1100,1430]:rect(x,510,12,200,'#5d5144')
  rect(0,510,1440,12,'#6e6250');rect(0,650,1440,7,'#6e6250')
  for x in [330,890]:poly(f'{x},705 {x+165},692 {x+200},780 {x+12},800','#ab947b');poly(f'{x+12},650 {x+140},645 {x+165},692 {x},705','#ded6c4');line(x+15,792,x,875,'#604d3c',9);line(x+175,785,x+195,850,'#604d3c',9)
  ellipse(730,775,103,34,'#8f6e50');rect(720,775,15,83,'#634c38')
 else:
  # Indoor, continuous view through wide oak framed glazing.
  poly('0,0 1440,0 1440,160 1115,220 325,220 0,135','#e9dfcc');poly('0,135 325,220 325,670 0,900','#e6d5bc');poly('1440,160 1115,220 1115,670 1440,900','#d4c0a5')
  poly('0,900 325,670 1115,670 1440,900','url(#floor)')
  for i in range(16):line(i*100,900,325+i*53,670,'#97795f',2,.5)
  rect(310,210,820,17,'#816a53');rect(310,215,17,475,'#816a53');rect(1114,215,17,475,'#816a53');rect(310,670,820,18,'#816a53')
  for x in [580,850]:rect(x,223,9,447,'#665749')
  if garden:
   for i in range(105):ellipse(r.randint(335,1110),r.randint(520,665),r.randint(10,38),r.randint(7,23),r.choice(['#536b4c','#81916a','#a8aa84','#496349']),.9)
  if kind=='bed':
   poly('120,620 580,600 810,760 210,790','#92775d');poly('130,580 570,560 790,720 200,750','#eee8da');poly('200,750 790,720 790,784 200,815','#d0c2ad');poly('140,585 275,575 360,626 205,642','#faf5e8');poly('285,577 435,568 527,620 370,629','#f7f0e4');poly('268,660 678,634 790,720 200,750','#d8c7ac');rect(80,627,65,75,'#a38261')
  else:
   poly('80,655 430,610 650,700 255,765','#dfd6c5');poly('80,585 420,551 430,610 80,655','#f3ebdc');poly('80,655 255,765 255,815 80,702','#b4a38e');poly('255,765 650,700 650,748 255,815','#c3b39b');ellipse(805,785,167,55,'#9d7b59');rect(793,780,17,95,'#765b43');ellipse(798,760,23,10,'#eee5d7')
  rect(1180,590,42,155,'#96775a');
  for i in range(22):ellipse(1200+r.randint(-70,70),570+r.randint(-85,30),r.randint(10,29),r.randint(5,13),'#65795d',.8)
 rect(0,0,W,H,'#ffffff','filter="url(#grain)" opacity=".035" style="mix-blend-mode:multiply"');s.append('</svg>');(p/f'{name}.svg').write_text(''.join(s))
render('exterior','exterior');render('sea-living','living');render('sea-bed','bed');render('sea-terrace','terrace');render('sunset-living','living',True);render('sunset-bed','bed',True);render('sunset-terrace','terrace',True);render('garden-living','living',False,True);render('garden-bed','bed',False,True)
