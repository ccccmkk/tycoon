# 보스, 타일, 소품. 색은 모두 팩 팔레트
from PIL import Image,ImageDraw
from actors import art,rgb,flip,P,ACT,SHOP,sheet
def outline(i,c='#'):
    w,h=i.size; o=i.copy(); s=i.load(); d=o.load()
    for y in range(h):
        for x in range(w):
            if not s[x,y][3] and any(0<=x+a<w and 0<=y+b<h and s[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))): d[x,y]=rgb(c)
    return o
class Half: # 왼쪽 절반만 그리고 뒤집어 붙인다
    def __init__(s,w,h): s.w,s.h=w,h; s.L=[]; s.new()
    def new(s): s.i=Image.new('RGBA',(s.w,s.h)); s.d=ImageDraw.Draw(s.i); return s
    def p(s,c,*q): s.d.polygon(q,fill=rgb(c)); return s
    def l(s,c,*q): s.d.line(q,fill=rgb(c)); return s
    def r(s,c,x,y,w,h): s.d.rectangle((x,y,x+w-1,y+h-1),fill=rgb(c)); return s
    def cut(s): s.L.append(s.i); return s.new() # 겹치는 덩어리마다 외곽선을 따로 준다
    def done(s):
        s.L.append(s.i); o=Image.new('RGBA',(s.w*2,s.h))
        for l in s.L:
            f=Image.new('RGBA',(s.w*2,s.h)); f.paste(l,(0,0)); f.alpha_composite(flip(l),(s.w,0)); o.alpha_composite(outline(f))
        return o
N=64
def fit(i,n=N):
    o=Image.new('RGBA',(n,n)); o.alpha_composite(i,((n-i.width)//2,n-i.height)); return o
def ignis(up=0):
    k=Half(32,60); u=up*3
    # 날개: 뼈대와 막
    k.p('R',(27,26),(17,10-u),(3,6-u),(1,22-u),(5,30-u//2),(7,27),(11,35),(14,31),(19,39),(26,38)).p('r',(26,27),(17,13-u),(6,10-u),(4,20-u),(8,25),(12,31),(15,27),(19,34),(25,35)).l('R',(17,12-u),(8,24)).l('R',(18,13-u),(14,30)).l('o',(27,25),(17,9-u),(3,5-u)).l('o',(26,25),(16,9-u)).r('Y',1,4-u,2,2).cut()
    # 꼬리와 다리
    k.p('r',(20,44),(15,50),(15,57),(24,57),(26,46)).p('R',(16,54),(24,54),(24,57),(15,57)).r('Y',14,57,3,2).r('Y',18,57,3,2).r('Y',22,57,3,2).cut()
    # 몸통
    k.p('r',(32,24),(24,27),(19,36),(20,47),(25,53),(32,54)).p('R',(20,40),(20,47),(25,53),(32,54),(32,52),(26,50),(22,45)).p('y',(32,30),(28,31),(25,37),(25,45),(28,50),(32,51)).p('o',(26,44),(28,50),(32,51),(32,49),(29,47))
    for y in(34,38,42,46): k.l('n',(26,y),(32,y))
    k.cut()
    k.p('r',(20,33),(14,38),(12,44),(16,46),(21,41),(23,36)).p('R',(13,42),(12,44),(16,46),(20,42)).r('Y',10,44,2,3).r('Y',13,46,2,3).r('Y',16,46,2,3).cut()
    # 머리
    k.p('Y',(25,9),(21,5),(20,0),(23,1),(28,7)).l('n',(20,1),(24,7)).cut()
    k.p('r',(32,5),(25,7),(21,13),(21,18),(24,22),(26,28),(32,29)).p('R',(21,16),(24,22),(26,28),(32,29),(32,27),(28,26),(26,21)).p('o',(32,5),(30,5),(31,14),(32,14)).p('o',(24,9),(28,7),(26,11)).r('#',23,14,5,3).r('y',24,14,3,2).r('#',26,14,1,2).r('#',29,20,1,2)
    k.p('Y',(25,23),(27,23),(26,27)).r('w',29,24,2,2).l('#',(26,23),(32,23)).cut()
    return k.done()
def aeon(up=0):
    k=Half(32,62); u=up*2
    # 뒤광배
    k.d.ellipse((14,2,50,38),fill=rgb('o')); k.d.ellipse((17,5,47,35),fill=rgb('y')); k.d.ellipse((20,8,44,32),fill=(0,0,0,0))
    for a,b in((13,13),(15,5),(22,0),(12,24)): k.r('Y',a,b,3,3)
    k.cut()
    # 날개 세 겹
    for i,(c,e) in enumerate((('e','B'),('W','e'),('w','S'))):
        y=8+i*9-u*(2-i); k.p(c,(27,27),(14-i,y+4),(3+i*2,y-3),(1+i*2,y+4),(6+i,y+11),(12,y+17),(26,37)).l(e,(4+i*2,y+3),(14,y+13)).l(e,(8+i*2,y+1),(20,y+14)).l(e,(7+i,y+11),(12,y+17)).cut()
    # 옷자락
    k.p('w',(32,38),(24,38),(20,52),(17,60),(32,60)).p('S',(21,50),(17,60),(23,60),(25,44)).p('b',(32,40),(29,40),(27,60),(32,60)).p('t',(28,52),(27,60),(32,60),(32,56)).r('y',18,58,14,2).cut()
    # 갑옷
    k.p('W',(32,25),(25,26),(22,32),(24,40),(32,42)).p('e',(22,33),(24,40),(32,42),(32,39),(26,37)).r('y',28,29,4,2).p('r',(32,31),(29,33),(32,36)).l('y',(25,39),(32,41)).cut()
    k.p('W',(26,24),(19,24),(16,29),(18,33),(25,32)).p('e',(16,30),(18,33),(25,32),(24,30)).l('y',(19,25),(25,25)).cut()
    k.p('W',(19,33),(16,38),(18,43),(22,42),(23,35)).p('P',(17,42),(19,46),(22,45),(22,42)).cut()
    # 가면
    k.p('w',(32,8),(26,10),(24,16),(25,22),(29,26),(32,27)).p('S',(24,17),(25,22),(29,26),(32,27),(32,25),(28,22),(26,17)).p('#',(25,16),(30,18),(30,19),(26,18)).r('c',27,17,2,1).r('y',31,8,1,8).r('#',31,23,1,1).cut()
    k.p('y',(32,6),(25,8),(22,2),(27,5),(29,0),(32,3)).p('o',(26,8),(32,6),(32,9),(25,10)).r('r',31,5,1,2).cut()
    return k.done()
V=Image.open('content__map__tileset_village_abandoned.png').convert('RGBA')
def grog(sq=0): # 폐허의 개구리 석상에 눈과 왕관을 준 왕두꺼비
    f=V.crop((144,86,176,112)); M={'d2b37d':'L','eecf9b':'Y','cec66a':'L','adbc3a':'G','a8a129':'g','7a7a3e':'T','bd7959':'g','965340':'T'}; d=f.load()
    for y in range(f.height):
        for x in range(f.width):
            if d[x,y][3]: d[x,y]=rgb(M.get('%02x%02x%02x'%d[x,y][:3],'#'))
    for y,x0,x1 in((12,12,22),(13,10,24),(14,11,22)): # 벌어진 입
        for x in range(x0,x1): d[x,y]=rgb('R' if y==13 else '#')
    for ex in(9,18):
        for y,l in enumerate(('.####.','#yyyy#','#y##y#','#yyyy#','.####.')):
            for x,c in enumerate(l):
                if c!='.': d[ex+x,4+y]=rgb(c)
    o=Image.new('RGBA',(40,40)); o.alpha_composite(f,(4,13)); o=outline(o); o.alpha_composite(art("""
.#...##...#.
#y#.#yy#.#y#
#yy#yyyy#yy#
#yyyyrryyyy#
#oooooooooo#
.##########."""),(14,8)); return o
IN=Image.open('content__map__tileset_interior_floor.png').convert('RGBA'); FL=Image.open('content__map__tileset_floor.png').convert('RGBA'); WS=Image.open('content__map__tileset_wall_simple.png').convert('RGBA')
Q={'c':[(4,0),(7,0),(4,3),(7,3)],'h':[(1,0),(1,0),(1,2),(1,2)],'v':[(0,1),(2,1),(0,1),(2,1)],'i':[(6,2),(5,2),(6,1),(5,1)],'o':[(1,1)]*4}
def remap(i,m):
    i=i.copy(); d=i.load()
    for y in range(i.height):
        for x in range(i.width):
            if d[x,y][3]:
                k='%02x%02x%02x'%d[x,y][:3]
                if k in m: d[x,y]=tuple(int(m[k][j:j+2],16) for j in(0,2,4))+(255,)
    return i
def quads(S,ox,oy): # 모서리, 가로변, 세로변, 안쪽 모서리, 가운데 순으로 16칸짜리 다섯
    o=Image.new('RGBA',(80,16))
    for n,k in enumerate('chvio'):
        for q,(tx,ty) in enumerate(Q[k]):
            a,b=q%2*8,q//2*8; o.paste(S.crop((ox+tx*16+a,oy+ty*16+b,ox+tx*16+a+8,oy+ty*16+b+8)),(n*16+a,b))
    return o
def cols(i): return __import__('collections').Counter('%02x%02x%02x'%p[:3] for p in i.getdata() if p[3]).most_common()
def zoom(i,k,p): i.resize((i.width*k,i.height*k),0).save('/tmp/v/'+p)
if __name__=='__main__':
    B=Image.new('RGBA',(N*5,N),(74,66,92,255)); 
    for i,q in enumerate((grog(),ignis(),ignis(1),aeon(),aeon(1))): B.alpha_composite(fit(q),(i*N,0))
    zoom(B,4,'boss.png')
    g=grog(); from collections import Counter; print(g.size,Counter('%02x%02x%02x'%p[:3] for p in g.getdata() if p[3]).most_common())
