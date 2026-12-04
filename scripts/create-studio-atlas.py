"""Rebuild the original artwork printed on the five 3D models (Pillow + NumPy)."""
from pathlib import Path
from math import cos, sin, tau
import numpy as np
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
SIZE = 512
atlas = Image.new("RGB", (SIZE * 4, SIZE * 2), "#e4e1d6")


def font(size, mono=False, bold=False):
    names = ("consolab.ttf" if bold else "consola.ttf", "DejaVuSansMono.ttf") if mono else (
        "arialbd.ttf" if bold else "arial.ttf", "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf")
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default(size=size)


def label(draw, xy, value, size, color, mono=False, bold=False):
    draw.text(xy, value, fill=color, font=font(size, mono, bold), anchor="lt")


def knot(image, center, scale, color):
    # A swept tube around a trefoil curve, lit with two broad studio lights.
    def path(t):
        r = 1 + .43 * cos(3*t)
        return np.array([r*cos(2*t), r*sin(2*t), .68*sin(3*t)])
    def tilt(p):
        x,y,z = p
        return np.array([.95*x-.31*y, .27*x+.84*y-.47*z, .15*x+.45*y+.88*z])
    rings = []
    segments, sides = 216, 42
    for i in range(segments+1):
        t = i*tau/segments
        p = path(t)
        tangent = path(t+.001)-p
        tangent /= np.linalg.norm(tangent)
        a = np.cross(tangent,[0,0,1]); a /= np.linalg.norm(a)
        b = np.cross(tangent,a)
        rings.append([(tilt(p+(a*cos(j*tau/sides)+b*sin(j*tau/sides))*.25),
                       tilt(a*cos(j*tau/sides)+b*sin(j*tau/sides))) for j in range(sides)])
    faces = []
    for first, second in zip(rings,rings[1:]):
        for j in range(sides):
            k = (j+1)%sides
            corners = (first[j],second[j],second[k],first[k])
            n = sum(v[1] for v in corners)/4
            light = max(0, np.dot(n,[-.4,.74,.53]))
            glint = max(0, np.dot(n,[-.54,.52,.66]))**10
            rgb = np.clip(np.array(color)*(.34+.71*light)+np.array([55,73,115])*glint,0,255)
            points = [(round(center[0]+p[0]*scale),round(center[1]-p[1]*scale)) for p,_ in corners]
            faces.append((sum(p[2] for p,_ in corners),points,tuple(int(v) for v in rgb)))
    d = ImageDraw.Draw(image)
    for _, points, rgb in sorted(faces,key=lambda f:f[0]):
        d.polygon(points, fill=rgb)


def paste(tile, image):
    atlas.paste(image, ((tile%4)*SIZE, (tile//4)*SIZE))


def studio_screen():
    yy,xx = np.mgrid[:SIZE,:SIZE]
    light = np.exp(-((xx-300)**2+(yy-245)**2)/(270**2))
    rgb = np.stack([9+38*light,23+58*light,70+160*light],axis=2)
    im = Image.fromarray(rgb.astype("uint8"))
    d = ImageDraw.Draw(im)
    for x in range(24,500,20):
        for y in range(74,451,20):
            d.point((x,y), fill="#768beb")
    for y in (60,451):
        d.line((20,y,492,y),fill="#627bd0",width=1)
    label(d,(23,22),"WINFRA  /  OS",21,"#f2f3ff",True,True)
    label(d,(394,26),"STUDIO",17,"#ccdbff",True)
    knot(im,(259,248),121,(224,235,251))
    label(d,(23,470),"INTERFACE",17,"#d0ddff",True)
    for i,h in enumerate((6,12,19,13,24,17,10,8,15)):
        d.rectangle((422+7*i,489-h,424+7*i,489),fill="#dae4ff")
    return im


paste(0,studio_screen())
im=Image.new("RGB",(SIZE,SIZE),"#f3f0e6"); d=ImageDraw.Draw(im)
d.rectangle((0,0,512,47),fill="#202333"); label(d,(18,14),"FORMA",21,"#f6f2e9",bold=True)
label(d,(375,17),"ESTÚDIO",15,"#f6f2e9",True)
label(d,(25,91),"Design",72,"#232638",bold=True); label(d,(25,169),"em forma.",69,"#232638")
d.rounded_rectangle((29,270,164,307),radius=18,fill="#315df4");label(d,(49,281),"Explorar",15,"white",bold=True)
d.rectangle((0,350,512,512),fill="#bfcaff");knot(im,(373,345),76,(112,146,255))
d.line((25,450,480,450),fill="#6c77a4");label(d,(25,467),"ARTE E TECNOLOGIA",15,"#292e48",True);paste(1,im)

im=Image.new("RGB",(SIZE,SIZE),"#eff1f8");d=ImageDraw.Draw(im)
d.rectangle((0,0,512,52),fill="#1a213c");label(d,(21,18),"CONTROLE",18,"#e9efff",True,True)
label(d,(26,78),"Operação",49,"#161c32",bold=True);label(d,(26,145),"Visão geral",21,"#545c71")
for x,w,h in [(27,220,82),(265,220,82)]:
    d.rounded_rectangle((x,194,x+w,194+h),radius=12,fill="white")
label(d,(42,210),"Em andamento",18,"#46516a");label(d,(42,238),"12",26,"#294cd1",bold=True)
label(d,(280,210),"Concluídos",18,"#46516a");label(d,(280,238),"24",26,"#294cd1",bold=True)
d.rounded_rectangle((27,302,485,485),radius=12,fill="#dce4ff")
for i,h in enumerate((59,77,52,89,104,95,117,126,105,144)):
    x=53+i*41; d.rounded_rectangle((x,464-h,x+21,464),radius=4,fill="#315df4" if i>5 else "#879ff1")
paste(2,im)

im=Image.new("RGB",(SIZE,SIZE),"#f4f0e8");d=ImageDraw.Draw(im)
d.rounded_rectangle((148,8,364,26),radius=9,fill="#14182c")
label(d,(32,64),"Agenda",63,"#19203b",bold=True);label(d,(34,146),"Seu dia",31,"#45506d")
d.rounded_rectangle((28,211,484,323),radius=21,fill="#315df4");label(d,(51,236),"09h00",24,"#cfd8ff",True)
label(d,(51,276),"Reunião de projeto",31,"white",bold=True)
for y,t in [(345,"Próximas atividades"),(412,"Revisar protótipo")]:
    d.ellipse((36,y+8,53,y+25),fill="#315df4");label(d,(77,y),t,26,"#27314a");d.line((34,y+44,480,y+44),fill="#c0c4ce")
paste(3,im)

im=Image.new("RGB",(SIZE,SIZE),"#284fe4");d=ImageDraw.Draw(im)
for x in range(21,496,16):
    for y in range(22,496,16):
        d.point((x,y),fill="#809cff")
for i in range(5):
    d.line((34,56+i*18,140-i*15,56+i*18,167-i*15,83+i*18),fill="#83a7ff",width=3)
    d.line((478,435-i*18,382+i*15,435-i*18,352+i*15,405-i*18),fill="#83a7ff",width=3)
label(d,(145,144),"IA",153,"#f0f4ff",bold=True);label(d,(102,345),"AUTOMAÇÃO",51,"#cfdbff",True)
paste(4,im)
im=Image.new("RGB",(SIZE,SIZE),"#e3ddcb");d=ImageDraw.Draw(im)
label(d,(18,98),"WINFRA",103,"#22283b",bold=True);d.line((20,253,490,253),fill="#95958d",width=5)
label(d,(22,318),"ESTAÇÃO  /  01",48,"#343b4d",True);paste(5,im)
im=Image.new("RGB",(SIZE,SIZE),"#17252e");d=ImageDraw.Draw(im)
for i in range(16):
    y=18+i*30;d.line((0,y,85+i*7,y,165+i*9,y+59,470,y+59),width=3,fill="#728e90")
    d.ellipse((462,y+55,474,y+67),fill="#debc7c")
paste(6,im)
im=Image.new("RGB",(SIZE,SIZE),"white");d=ImageDraw.Draw(im)
keys=list("1234567890-=↵")+list("QWERTYUIOP[]↵")+list("ASDFGHJKLÇ;,↵")+["Ctrl","Alt","Fn","","Alt","←","→"]
for i,key in enumerate(keys):
    if key:
        label(d,((i%8)*64+9,(i//8)*64+10),key,20 if len(key)>1 else 29,"#111111",True,True)
paste(7,im)
atlas.save(ROOT/"public/assets/studio-atlas.webp",quality=94,method=6)
