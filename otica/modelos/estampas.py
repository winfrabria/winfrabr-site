"""Ilustrações originais da editora e do guia de trilhas do protótipo."""
from pathlib import Path
from math import sin, cos, exp
import random
from PIL import Image, ImageDraw, ImageChops

destino = Path(__file__).resolve().parents[1] / "midia" / "amostras"
destino.mkdir(parents=True, exist_ok=True)
rng = random.Random(542)

def papel(im, nivel):
    granulado = Image.frombytes("L", im.size, rng.randbytes(im.width * im.height))
    granulado = granulado.point(lambda x: round(128 + (x - 128) * nivel / 65))
    return ImageChops.add(im, granulado.convert("RGB"), offset=-128)

# Gravuras próprias para duas capas de livros fictícios.
w,h=440,600
mar=Image.new("RGB",(w,h),"#eee9d8")
d=ImageDraw.Draw(mar)
for j in range(61):
    linha=[]
    for x in range(-5,w+6,3):
        fase=x/w
        crista=exp(-((fase-.61+.0017*j)/.21)**2)
        y=278+j*5.5+38*sin(fase*6.2+j*.086)-95*crista*(1-j/80)+11*sin(fase*11-j*.04)
        linha.append((x,y))
    d.line(linha, fill="#173eac",width=2 if j%5 else 4)
papel(mar,1.9).resize((352,480),Image.Resampling.LANCZOS).save(destino/"gravura-mare.webp",quality=82)
casa=Image.new("RGB",(w,h),"#dbe1ec");d=ImageDraw.Draw(casa)
for x,y,s in [(-20,338,100),(60,296,140),(175,329,115),(280,277,136),(349,369,86)]:
    d.polygon([(x,y),(x+s*.53,y-s*.48),(x+s,y),(x+s,y+s*1.8),(x,y+s*1.8)],outline="#283f85",width=3)
    for dx in range(4,int(s),7):d.line([(x+dx,y+3),(x+dx,y+s*1.8)],fill="#536897",width=2)
papel(casa,1.8).resize((352,480),Image.Resampling.LANCZOS).save(destino/"gravura-casas.webp",quality=80)

# Curvas de nível interpoladas em uma superfície original, em coordenadas da própria trilha.
W,H=840,530; im=Image.new("RGB",(W,H),"#e8e3d2"); a=ImageDraw.Draw(im)
def relevo(x,y):
    return (52*sin(x/155+y/170)+37*cos(y/92-x/193)+26*sin(x/82-y/136)
        +102*exp(-((x-620)/162)**2-((y-110)/130)**2)-68*exp(-((x-160)/113)**2-((y-170)/170)**2))
passo=7
for y in range(-passo,H+passo,passo):
    for x in range(-passo,W+passo,passo):
        pontos=[(x,y),(x+passo,y),(x+passo,y+passo),(x,y+passo)]
        vals=[relevo(*p) for p in pontos]
        for nivel in range(int(min(vals)//5)*5,int(max(vals)//5)*5+1,5):
            cruz=[]
            for i in range(4):
                j=(i+1)%4
                if (vals[i]<nivel)!=(vals[j]<nivel):
                    t=(nivel-vals[i])/(vals[j]-vals[i])
                    cruz.append(tuple(pontos[i][k]+t*(pontos[j][k]-pontos[i][k]) for k in [0,1]))
            if len(cruz)>=2:a.line(cruz[:2], fill="#a29a81" if nivel%20==0 else "#c2baa2",width=2 if nivel%20==0 else 1)
trilha=[(.13,.71),(.22,.66),(.26,.70),(.31,.61),(.29,.53),(.35,.46),(.43,.48),(.49,.40),(.57,.45),(.66,.345),(.70,.37),(.78,.27),(.87,.29)]
xy=[(round(x*W),round(y*H)) for x,y in trilha]
a.line(xy,fill="#fffcf0",width=13,joint="curve");a.line(xy,fill="#3455c6",width=7,joint="curve")
for ix in [0,7,-1]:
    x,y=xy[ix];a.ellipse((x-10,y-10,x+10,y+10),fill="#2341ab",outline="#fff9e5",width=3)
papel(im,2.1).resize((672,424),Image.Resampling.LANCZOS).save(destino/"trilha.webp",quality=81)





