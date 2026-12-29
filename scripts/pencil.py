# Makes the pencil version of every painting in the gallery: python3 scripts/pencil.py
# Reads public/art/<name>-s.webp, writes public/art/<name>-p.webp

import glob, numpy as np
from PIL import Image, ImageFilter
for f in sorted(glob.glob('public/art/*-s.webp')):
    im = Image.open(f).convert('L').filter(ImageFilter.GaussianBlur(.8))
    g = np.asarray(im, float)
    blur = np.asarray(Image.fromarray((255 - g).astype('uint8')).filter(ImageFilter.GaussianBlur(7)), float)
    d = np.clip(g * 255 / (256 - blur), 0, 255) / 255
    d = np.clip((d - .55) / .43, 0, 1)[..., None] ** 1.5
    ink, paper = np.array([44, 58, 98.]), np.array([250, 251, 253.])
    Image.fromarray((ink + (paper - ink) * (.12 + .88 * d)).astype('uint8')).save(f.replace('-s.', '-p.'), quality=55, method=6)
