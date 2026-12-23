# Draws the pencil sketch for the planned example work (no third-party images).
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng = np.random.default_rng(3)
W, H = 960, 720  # 40 x 30 cm, landscape
papier = np.ones((H, W, 3), np.float32) * np.array([246, 242, 232])
papier += rng.normal(0, 3, (H, W, 1))
img = Image.fromarray(np.clip(papier, 0, 255).astype(np.uint8))
d = ImageDraw.Draw(img, 'RGBA')
def strich(pts, alpha=150, w=2):
    for _ in range(2):
        jit = [(x + rng.normal(0, 1.2), y + rng.normal(0, 1.2)) for x, y in pts]
        d.line(jit, fill=(60, 60, 64, alpha), width=w)
# mountains
for basis, amp, f, ph in [(300, 70, 0.012, 0.3), (330, 45, 0.02, 1.4)]:
    strich([(x, basis - amp * abs(np.sin(x * f + ph)) - 15 * np.sin(x * 0.05)) for x in range(0, W, 8)])
# lake shoreline
strich([(x, 420 + 10 * np.sin(x * 0.01)) for x in range(0, W, 8)], 170, 2)
# light watercolour wash on the lake
wash = Image.new('L', (W, H), 0)
ImageDraw.Draw(wash).polygon([(0, 425), (W, 415), (W, 600), (0, 610)], fill=90)
wash = wash.filter(ImageFilter.GaussianBlur(25))
img = Image.composite(Image.new('RGB', (W, H), (150, 185, 205)), img, wash)
d = ImageDraw.Draw(img, 'RGBA')
# water lines
for i in range(26):
    y = 450 + rng.random() * 130; x = rng.random() * W * 0.9; l = 30 + rng.random() * 120
    d.line([(x, y), (x + l, y)], fill=(70, 80, 90, 110), width=1)
# balcony railing in front
strich([(0, 640), (W, 640)], 200, 3)
strich([(0, 655), (W, 655)], 160, 2)
for x in range(30, W, 70):
    strich([(x, 640), (x, H)], 170, 2)
# hatching on mountains
for i in range(140):
    x = rng.random() * W; y = 250 + rng.random() * 60
    d.line([(x, y), (x + 14, y + 10)], fill=(80, 80, 84, 60), width=1)
# framing marks and note
d.rectangle([40, 40, W - 40, H - 40], outline=(90, 90, 95, 90), width=1)
img = img.resize((600, 450), Image.LANCZOS)
img.save('bilder/seeblick.jpg', quality=72, optimize=True, progressive=True)
