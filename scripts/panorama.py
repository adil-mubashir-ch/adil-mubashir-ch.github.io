# Rebuilds public/walk from the original paintings: python3 scripts/panorama.py <folder of originals> <output folder>

import sys, numpy as np
from PIL import Image, ImageFilter
A, out = sys.argv[1], sys.argv[2]
W, H, STEP = 1600, 1000, 1250
# file, crop box (x0,y0,x1,y1) in a 1440-wide original
SC = [('DWmNzASDdu4',(0,60,1440,960)), ('DZc1pD9DTyx',(312,300,1168,835)), ('DZiXFhBjXCi',(272,560,1168,1120)),
      ('DWkDcfWDYsx',(0,20,1439,919)), ('C2cVt1Btmsk',(0,150,1440,1050)), ('DZn3xFst8Vr',(258,480,1182,1058))]
N = len(SC); T = STEP*(N-1)+W
acc = np.zeros((H,T,3)); wt = np.zeros((H,T,1))
rng = np.random.default_rng(3)
for i,(f,b) in enumerate(SC):
    im = Image.open(f'{A}/{f}.jpg').convert('RGB').crop(b).resize((W,H), Image.LANCZOS)
    a = np.asarray(im, float)
    ov = W-STEP
    # wavy, brushy seam instead of a straight fade
    n = Image.fromarray((rng.random((14,3))*255).astype('uint8')).resize((ov,H), Image.BICUBIC)
    n = (np.asarray(n,float)/255-.5)*.9
    t = np.clip(((np.linspace(0,1,ov)[None,:]+n*.6)-.5)*1.9+.5,0,1); t = t*t*(3-2*t)
    w = np.ones((H,W))
    if i: w[:,:ov] = t
    if i < N-1:
        pass
    x = i*STEP; w = w[...,None]
    acc[:,x:x+W] = acc[:,x:x+W]*(1-w)+a*w
img = Image.fromarray(acc.clip(0,255).astype('uint8'))
img.save(f'{out}/p.png')
# pencil: colour-dodge of the grey image with its blurred negative, on white paper
g = np.asarray(img.convert('L').filter(ImageFilter.GaussianBlur(1.6)), float)
bl = np.asarray(Image.fromarray((255-g).astype('uint8')).filter(ImageFilter.GaussianBlur(13)), float)
d = np.clip(g*255/(256-bl),0,255)/255
d = np.clip((d-.55)/.43,0,1)**1.5
hatch = 1-.05*(1-g[...,]/255)*((np.add.outer(np.arange(H),np.arange(T))%9)<2)
d = (d*hatch)[...,None]
ink = np.array([44,58,98.]); paper = np.array([250,251,253.])
sk = ink+(paper-ink)*(.12+.88*d)
Image.fromarray(sk.clip(0,255).astype('uint8')).save(f'{out}/s.png')
Image.fromarray(np.vstack([acc,sk]).clip(0,255).astype('uint8')).resize((1960,500)).save(f'{out}/prev.png')
print(T,H)
