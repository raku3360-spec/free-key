# pip install pillow  →  python make_icons.py
from PIL import Image, ImageDraw
def icon(size, name):
    s=size*4; im=Image.new("RGB",(s,s),"black"); d=ImageDraw.Draw(im); c=s/2
    r=s*120/512; d.ellipse([c-r,c-r,c+r,c+r],outline="white",width=int(s*22/512))
    r=s*46/512; d.ellipse([c-r,c-r,c+r,c+r],fill="white")
    im.resize((size,size),Image.LANCZOS).save(name)
icon(192,"icon-192.png"); icon(512,"icon-512.png"); icon(180,"apple-touch-icon.png")
