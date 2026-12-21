"""Render original chapter lettering masters, engraved leather and paper grain."""
from PIL import Image,ImageFont,ImageDraw,ImageFilter,ImageChops
from pathlib import Path
import random
random.seed(4)
root=Path('public/assets')
font=ImageFont.truetype('originals/cormorant.ttf',204)
font.set_variation_by_axes([460])
titles={'hall':('THE STORY OF','THE GREAT HALL'),'tracks':('THE SIX MAGICAL','DISCIPLINES'),'timeline':('THE ENCHANTED','TIMELINE'),'rewards':('THE CHAMBER','OF REWARDS'),'map':('THE ENCHANTED','GROUNDS OF UEM'),'faq':('THE SCROLLS OF','KNOWLEDGE'),'archives':('THE GREAT HALL ARCHIVES',)}
for name,lines in titles.items():
    width=int(max(font.getlength(t) for t in lines))+50
    out=Image.new('RGBA',(width,224*len(lines)))
    for i,t in enumerate(lines):
        mask=Image.new('L',(width,224))
        d=ImageDraw.Draw(mask)
        x=22 if name=='hall' else (width-font.getlength(t))/2
        d.text((x,188),t,255,font=font,anchor='ls')
        gold=i==len(lines)-1
        colors=[(154,97,36),(255,231,163),(210,162,89),(255,220,151),(173,114,53)] if gold else [(190,178,202),(255,252,246),(224,218,235),(242,234,253),(186,176,200)]
        metal=Image.new('RGB',(1,5));metal.putdata(colors)
        metal=metal.resize(mask.size)
        edge=ImageChops.subtract(mask,ImageChops.offset(mask,1,3))
        metal.paste((255,248,210),mask=edge)
        metal.putalpha(mask);out.alpha_composite(metal,(0,i*224))
    out.save('originals/'+name+'-master.png')
    out.thumbnail((1560,700),Image.Resampling.LANCZOS)
    out.save(root/'typography'/(name+'.webp'),quality=95)
for name,color in [('leather',(61,32,34)),('paper',(228,201,156))]:
    a=Image.new('RGB',(700,960),color)
    for size,strength in [(25,7),(230,4),(960,5)]:
        tex=Image.new('L',(size,size))
        tex.putdata([round(random.gauss(128,strength)) for _ in range(size**2)])
        a=ImageChops.add(a,tex.resize(a.size).convert('RGB'),offset=-128)
    d=ImageDraw.Draw(a)
    ink=(204,155,86) if name=='leather' else (142,101,58)
    for pad in (27,36,48):
        d.rectangle((pad,pad,700-pad,960-pad),outline=ink,width=3 if pad==36 else 1)
    for x in (60,640):
        for y in (60,900):
            for r in (10,17,26):d.ellipse((x-r,y-r,x+r,y+r),outline=ink,width=2)
    if name=='leather':
        import math
        for r in (105,156,164,189):
            d.ellipse((350-r,480-r,350+r,480+r),outline=ink,width=3)
        for k in range(16):
            pts=[(350+math.sin((k+j/2)*math.pi/8)*r,480+math.cos((k+j/2)*math.pi/8)*r) for j,r in enumerate([180,58,135,58,180])]
            d.line(pts,fill=ink,width=2)
    a.save(root/'art'/(name+'.webp'),quality=78)

