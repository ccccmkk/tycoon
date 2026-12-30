import re,hashlib,os,sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),"..")); s=open('index.html',encoding='utf8').read()
s=re.sub(r'(?<=")((?:css|js)/[\w.-]+\.(?:css|js))(?:\?v=\w+)?',lambda m:f"{m[1]}?v={hashlib.md5(open(m[1],'rb').read()).hexdigest()[:8]}",s); open('index.html','w',encoding='utf8').write(s)
