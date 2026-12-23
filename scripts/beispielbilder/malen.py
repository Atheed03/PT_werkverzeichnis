# Paints the four abstract example pictures in src/lib/server/beispielbilder/ (no third-party images).
# Run: python3 scripts/beispielbilder/malen.py  (writes to ./bilder/, then copy the JPEGs)
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng = np.random.default_rng(7)
W = 720

def leinwand(h, w):
    # canvas weave texture
    y, x = np.mgrid[0:h, 0:w]
    t = (np.sin(x * 1.9) * np.sin(y * 1.9)) * 2
    return t[..., None]

def pinsel(h, w, staerke=18, laenge=25, winkel=0):
    n = rng.normal(0, 1, (h, w)).astype(np.float32)
    img = Image.fromarray(((n - n.min()) / (n.max() - n.min()) * 255).astype(np.uint8))
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    # directional smear = brush strokes
    k = Image.new('L', (laenge, laenge), 0)
    d = ImageDraw.Draw(k)
    d.line([(0, laenge // 2), (laenge, laenge // 2)], fill=255, width=1)
    k = k.rotate(winkel)
    kern = np.asarray(k, np.float32); kern /= kern.sum()
    from numpy.fft import fft2, ifft2
    a = np.asarray(img, np.float32)
    pad = np.zeros_like(a); kh, kw = kern.shape; pad[:kh, :kw] = kern
    out = np.real(ifft2(fft2(a) * fft2(pad)))
    out = (out - out.mean()) / (out.std() + 1e-6)
    return (out * staerke)[..., None]

def speichern(arr, name):
    arr = np.clip(arr, 0, 255).astype(np.uint8)
    im = Image.fromarray(arr)
    im = im.resize((600, round(im.height * 600 / im.width)), Image.LANCZOS)
    im.save(f'bilder/{name}.jpg', quality=72, optimize=True, progressive=True)

def verlauf(h, w, farben, stops):
    y = np.linspace(0, 1, h)[:, None]
    out = np.zeros((h, w, 3), np.float32)
    for c in range(3):
        out[..., c] = np.interp(y, stops, [f[c] for f in farben]) * np.ones((1, w))
    return out

# 1 Morgenlicht: sunrise over hills (acrylic), 3:4
h = 960
a = verlauf(h, W, [(250,214,165),(244,162,97),(231,111,81),(120,90,120),(60,60,90)], [0,0.35,0.55,0.75,1])
yy, xx = np.mgrid[0:h, 0:W]
sonne = np.exp(-(((xx-470)/95)**2 + ((yy-470)/95)**2))
a += sonne[...,None] * np.array([40,60,50])
halo = np.exp(-(((xx-470)/260)**2 + ((yy-470)/200)**2))
a += halo[...,None] * np.array([25,30,10])
img = Image.fromarray(np.clip(a,0,255).astype(np.uint8)); d = ImageDraw.Draw(img)
for i,(col, base, amp, f) in enumerate([((126,79,96),600,40,0.012),((88,62,86),680,55,0.008),((52,45,68),780,35,0.015)]):
    pts=[(x, base + amp*np.sin(x*f + i*1.7) + 20*np.sin(x*0.03+i)) for x in range(0,W+10,10)]
    d.polygon(pts+[(W,h),(0,h)], fill=col)
a = np.asarray(img, np.float32) + pinsel(h, W, 8, 31, 0) + leinwand(h, W)
speichern(a, 'morgenlicht')

# 2 Rheinufer: river landscape (oil), 5:7
h = 1008
a = verlauf(h, W, [(196,214,222),(160,190,205),(94,130,120),(64,104,128),(42,80,104),(70,96,72)], [0,0.3,0.42,0.6,0.85,1])
img = Image.fromarray(np.clip(a,0,255).astype(np.uint8)); d = ImageDraw.Draw(img)
# far bank with trees
for x in range(0, W, 14):
    th = 30 + 25*rng.random()
    d.ellipse([x-12, 400-th, x+18, 430], fill=(58+int(20*rng.random()), 92+int(20*rng.random()), 70))
d.rectangle([0, 420, W, 440], fill=(70, 96, 80))
# river reflections
for i in range(60):
    y = 460 + rng.random()*380; x = rng.random()*W; l = 40 + rng.random()*140
    c = int(180 + rng.random()*50)
    d.line([(x, y), (x+l, y)], fill=(c, c+10, c+15), width=2)
# near bank
pts=[(x, 860 + 30*np.sin(x*0.01)) for x in range(0,W+10,10)]
d.polygon(pts+[(W,h),(0,h)], fill=(92,110,66))
a = np.asarray(img, np.float32) + pinsel(h, W, 10, 21, 0) + pinsel(h, W, 4, 15, 90) + leinwand(h, W)
speichern(a, 'rheinufer')

# 3 Stille Stunde: color fields (acrylic), 4:5
h = 900
a = np.ones((h, W, 3), np.float32) * np.array([48, 62, 92])
img = Image.fromarray(a.astype(np.uint8))
lagen = []
for (box, col) in [((60, 60, W-60, 430), (78, 104, 142)), ((60, 470, W-60, 620), (150, 158, 170)), ((60, 660, W-60, h-60), (34, 44, 70))]:
    m = Image.new('L', (W, h), 0); ImageDraw.Draw(m).rectangle(box, fill=255)
    m = m.filter(ImageFilter.GaussianBlur(14))
    img = Image.composite(Image.new('RGB', (W, h), col), img, m)
a = np.asarray(img, np.float32) + pinsel(h, W, 6, 41, 0) + pinsel(h, W, 3, 41, 90) + leinwand(h, W)
speichern(a, 'stille-stunde')

# 4 Fragment III: geometric collage (mixed media), 3:4
h = 960
a = np.ones((h, W, 3), np.float32) * np.array([232, 224, 208])
img = Image.fromarray(a.astype(np.uint8)); d = ImageDraw.Draw(img, 'RGBA')
d.rectangle([90, 120, 470, 560], fill=(196, 92, 62, 235))
d.rectangle([300, 380, 640, 820], fill=(46, 72, 98, 220))
d.ellipse([140, 520, 420, 800], fill=(214, 168, 72, 210))
d.polygon([(480, 90), (660, 300), (420, 330)], fill=(30, 30, 30, 230))
for i in range(9):
    y = 150 + i*80
    d.line([(60, y), (W-60, y + 30)], fill=(40, 40, 40, 70), width=2)
d.rectangle([520, 620, 600, 900], fill=(160, 60, 50, 200))
a = np.asarray(img, np.float32) + pinsel(h, W, 6, 11, 45) + rng.normal(0, 3, (h, W, 1)) + leinwand(h, W)
speichern(a, 'fragment-iii')
