"""Trace the supplied single-colour logo into transparent SVG contours (requires Pillow)."""
from pathlib import Path
from PIL import Image
from collections import defaultdict
import math
root = Path(__file__).resolve().parents[1]
im = Image.open(root / 'src/assets/images/olseda-logo.webp').convert('RGB')
w, h = im.size
mask = {(x,y) for y in range(h) for x in range(w) if (lambda c:c[0]-c[2]>28 and c[1]-c[2]>15 and c[2]<220)(im.getpixel((x,y)))}
edges = defaultdict(list)
for x,y in mask:
    if (x,y-1) not in mask: edges[(x,y)].append((x+1,y))
    if (x+1,y) not in mask: edges[(x+1,y)].append((x+1,y+1))
    if (x,y+1) not in mask: edges[(x+1,y+1)].append((x,y+1))
    if (x-1,y) not in mask: edges[(x,y+1)].append((x,y))
def simplify(points, epsilon=.45):
    if len(points)<3:return points
    a,b=points[0],points[-1];dx,dy=b[0]-a[0],b[1]-a[1];length=math.hypot(dx,dy)
    distances=[abs(dy*(p[0]-a[0])-dx*(p[1]-a[1]))/length if length else math.dist(a,p) for p in points]
    index=max(range(len(points)),key=distances.__getitem__)
    if distances[index]<=epsilon:return [a,b]
    return simplify(points[:index+1],epsilon)[:-1]+simplify(points[index:],epsilon)
paths=[]
while edges:
    start=next(iter(edges));p=start;contour=[p]
    while True:
        q=edges[p].pop()
        if not edges[p]:del edges[p]
        contour.append(q);p=q
        if p==start:break
    area=abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(contour,contour[1:])))/2
    if area<2:continue
    middle=len(contour)//2
    pts=simplify(contour[:middle+1])[:-1]+simplify(contour[middle:])[:-1]
    paths.append('M'+'L'.join(f'{x} {y}' for x,y in pts)+'Z')
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="title"><title id="title">EventsbyOlseda</title><path fill="#D2B162" fill-rule="evenodd" d="{''.join(paths)}"/></svg>\n'''
(root/'src/assets/images/olseda-logo.svg').write_text(svg)
print(f'Traced {len(paths)} contours into a transparent {len(svg):,}-byte SVG; no embedded bitmap.')
