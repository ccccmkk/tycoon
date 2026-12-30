from props import *
K=('ad8d6d','957365','7c575b','452f38')
FL4=[(0,96,{}),(0,192,{}),(176,96,{'8d977f':'b7c3d6','778570':'9fb0ca','5f7160':'7f93b5'}),(176,96,{'8d977f':'6a4a72','778570':'573a62','5f7160':'3e294c'})]
WL4=[('ffe7cf','ef914f','d14b34','8f2f35'),('ad8d6d','957365','7c575b','452f38'),('e3f1f5','79b8ce','548789','345a52'),('f1c471','523761','3b2a4c','261832')]
def main():
    S=Image.new('RGBA',(112,64))
    for z,((x,y,m),w) in enumerate(zip(FL4,WL4)):
        S.paste(remap(quads(IN,x,y),m),(0,z*16)); c=remap(WS.crop((36,99,52,113)),dict(zip(K,w))); f=Image.new('RGBA',(16,16),rgb('#')); f.paste(c.crop((0,0,16,8)),(0,0)); f.paste(c.crop((0,3,16,11)),(0,7)); f.paste(c.crop((0,3,16,5)),(0,14)); S.paste(f,(80,z*16)); S.paste(Image.new('RGBA',(16,16),c.getpixel((1,0))),(96,z*16))
    S.save('/home/claude/tycoon/img/tiles.png'); zoom(S,8,'st.png')
main()
