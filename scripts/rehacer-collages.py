"""Rehace las fotos de collage (frasco con ingredientes) de Moringa con vitamina C y Cúrcuma Plus.

Uso:
    python3 scripts/rehacer-collages.py

Los collages originales de Mercado Libre (fotos-originales/collages-ml) traen el frasco con un
reflejo gris debajo que queda mal al quitar el fondo blanco. Este script:
  1. Ubica cada frasco en el collage comparándolo con el PNG del frasco ya recortado.
  2. Saca el fondo blanco de los ingredientes (naranja, hojas, cúrcuma, pimienta) y el reflejo gris del piso.
  3. Borra el frasco viejo y pone encima el PNG recortado, en el mismo lugar y tamaño.
Deja el resultado en fotos-originales/productos/*-2.png; después scripts/fotos-producto.py
los lleva al formato del sitio.
Necesita opencv-python-headless.
"""
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageFilter
ML=Path('fotos-originales/collages-ml')
D=Path('fotos-originales/productos')
CAJA_HOJAS=(560,0,900,450)  # dónde está la rama de moringa en los collages de un frasco
ULTIMAS_HOJAS=None

def find(C, P, excl=None):
    best=None
    for h in range(300,820,3):
        w=round(P.width*h/P.height); Q=np.asarray(P.resize((w,h),Image.LANCZOS)).astype(np.float32)
        if h>C.shape[0] or w>C.shape[1]: break
        a=(Q[...,3:]>200).astype(np.float32); r=cv2.matchTemplate(C,Q[...,:3],cv2.TM_SQDIFF,mask=np.repeat(a,3,2))/a.sum()
        if excl is not None:
            x0,y0,w0=excl; r[:, max(0,x0-w//2):x0+w0//2]=1e9
        mn,_,loc,_=cv2.minMaxLoc(r)
        if best is None or mn<best[0]: best=(mn,h,w,loc)
    return best
def build(coll, pote, n, out, mover=None, umbral=0.05, hojas=None):
    src=Image.open(ML/coll).convert('RGB'); C=np.asarray(src).astype(np.float32)
    P=Image.open(D/pote).convert('RGBA'); P=P.crop(P.getbbox())
    places=[]; excl=None
    for _ in range(n):
        mn,h,w,(x,y)=find(C,P,excl); places.append((x,y,w,h)); excl=(x,y,w); print(coll, 'frasco en', x, y)
    rgb=C/255.
    d=(1-rgb).max(2)
    alpha=np.clip((d-umbral)/0.12,0,1)
    floor=max(y+h for x,y,w,h in places)
    sat=rgb.max(2)-rgb.min(2); lum=rgb.mean(2)
    Y=np.arange(C.shape[0])[:,None]
    alpha[(Y>floor-40)&(sat<0.12)&(lum>0.45)]=0
    # borrar frascos viejos
    hole=np.zeros(alpha.shape,np.uint8)
    for x,y,w,h in places:
        m=np.asarray(P.resize((w,h),Image.LANCZOS))[...,3]>20
        hole[y:y+h,x:x+w]|=m.astype(np.uint8)
    hole=cv2.dilate(hole,np.ones((9,9),np.uint8))
    alpha[hole>0]=0
    # quitar el blanco pegado en bordes
    a3=np.maximum(alpha[...,None],1e-3)
    col=np.clip((rgb-(1-a3))/a3,0,1); col[alpha==0]=0
    img=Image.fromarray(np.dstack([col*255,alpha*255]).astype(np.uint8),'RGBA')
    # sacar motas sueltas
    al=(alpha>0.1).astype(np.uint8); k,lab,st,_=cv2.connectedComponentsWithStats(al,8)
    keep=np.isin(lab,[i for i in range(1,k) if st[i,4]>60])
    arr=np.asarray(img).copy(); arr[~keep,3]=0; img=Image.fromarray(arr,'RGBA')
    if mover:
        (bx0,by0,bx1,by1),dx=mover
        arr=np.asarray(img).copy(); parte=arr[by0:by1,bx0:bx1].copy(); arr[by0:by1,bx0:bx1,3]=0
        if dx:
            ys,xs=np.nonzero(parte[...,3]>30); borde=xs.max()
            for yy in range(min(parte.shape[0],340)):
                fila=np.nonzero(parte[yy,:,3]>30)[0]
                if len(fila)==0: continue
                e=fila.max(); r=np.clip((e-np.arange(parte.shape[1]))/32,0,1)
                if e>=borde-6: parte[yy,:,3]=(parte[yy,:,3]*r).astype(np.uint8)
        sub=Image.fromarray(parte,'RGBA'); img=Image.fromarray(arr,'RGBA'); img.alpha_composite(sub,(bx0+dx,by0))
    global ULTIMAS_HOJAS
    ULTIMAS_HOJAS = img.crop(CAJA_HOJAS)
    if hojas is not None:
        # La rama de este collage trae una bruma blanca encima: se usa la misma rama, limpia, de otro collage.
        arr=np.asarray(img).copy(); x0,y0,x1,y1=CAJA_HOJAS; arr[y0:y1,x0:x1,3]=0; img=Image.fromarray(arr,'RGBA')
        img.alpha_composite(hojas,(x0,y0))
    for x,y,w,h in sorted(places, key=lambda p:p[0], reverse=True):
        img.alpha_composite(P.resize((w,h),Image.LANCZOS),(x,y))
    img=img.crop(img.getbbox()); img.save(out); return img

if __name__ == '__main__':
    build('moringa-vitc-capsulas-2.webp','moringa-vitc-capsulas-1.png',1,D/'moringa-vitc-capsulas-2.png')
    build('curcuma-plus-2.webp','curcuma-plus-1.png',1,D/'curcuma-plus-2.png',mover=((0,0,287,500),24),umbral=0.09, hojas=ULTIMAS_HOJAS)
    build('moringa-vitc-comprimidos-2.webp','moringa-vitc-comprimidos-1.png',2,D/'moringa-vitc-comprimidos-2.png')
