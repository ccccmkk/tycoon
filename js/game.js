// 가게가 돌아가는 규칙. 화면은 V.*가 맡는다(tools/sim.js는 화면 없이 돌린다)
let S={},V={}; const RUN={cust:[],chefs:[],servs:[],tables:[],dishes:[],q:[],spawn:1,id:1,combo:0,hist:0};
const R=RUN,rn=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.random()*a.length|0],clampv=(v,a,b)=>Math.max(a,Math.min(b,v));
const fresh=()=>({v:1,nick:'',money:1000,coins:5,stage:1,chef:1,serv:1,table:2,speed:1,visit:1,open:1,lv:[1],streak:0,served:0,earned:0,perf:0,buff:{},perm:{cook:0,rev:0,move:0},pol:{},pn:0,pick:null,off:[],spec:{},sv:0,trend:null,rate:0,at:Date.now()});
const stage=()=>STAGES[S.stage-1],limit=()=>S.stage*10,on=b=>(S.buff[b]||0)>0,fever=()=>on('fever');
const spot=i=>({x:(i%4-1.5)*2.2,z:3.7+(i/4|0)*2.05}),depth=()=>3.7+Math.ceil(S.table/4)*2.05;
const chefAt=i=>({x:-3.9+i*Math.min(1.5,7.8/Math.max(1,S.chef-1)),z:.95}),homeAt=i=>({x:3.9-(i%6)*.62,z:2.5+(i/6|0)*.35}),dishAt=i=>({x:-3.6+(i%9)*.85,z:1.75});
function layout(){ while(R.tables.length<S.table){ const i=R.tables.length; R.tables.push({i,...spot(i),st:'empty'}); } while(R.chefs.length<S.chef){ const i=R.chefs.length; R.chefs.push({role:'chef',name:CHEF_NAMES[i%10],...chefAt(i),st:'idle'}); } while(R.servs.length<S.serv){ const i=R.servs.length,h=homeAt(i); R.servs.push({role:'serv',i,name:SERVER_NAMES[i%10],...h,home:h,way:[],st:'idle'}); } R.chefs.forEach((h,i)=>Object.assign(h,chefAt(i))); V.layout?.(); }
function boot(o){ S={...fresh(),...o,buff:{...(o?.buff||{})},perm:{...fresh().perm,...(o?.perm||{})},pol:{...(o?.pol||{})},off:[...(o?.off||[])],spec:{...(o?.spec||{})}}; if(S.pn===0&&S.served>=25&&!o?.pol) { while(S.served-(S.sv||0)>=25*(S.pn+1)*(S.pn+2)/2) S.pn++; } Object.assign(R,{cust:[],chefs:[],servs:[],tables:[],dishes:[],q:[],spawn:.6,combo:0}); layout(); }
const needPol=()=>25*(S.pn+1)*(S.pn+2)/2; // 다음 방침을 고르는 손님 수: 25, 75, 150, 250...
const pol=k=>S.pol[k]||0,food=i=>stage().menus[i][1],kindOf=i=>TRAIT[food(i)][1];
const board=()=>{ const b=[]; for(let i=0;i<S.open;i++) if(!S.off.includes(i)) b.push(i); return b.length?b:[0]; }; // 지금 파는 메뉴
const cookTime=i=>on('crazy')||fever()?.35:2.6*.88**S.perm.cook*TRAIT[food(i)][0]*(S.spec[i]==='mass'?.6:1)*.8**pol('fast')*1.25**pol('slow')*1.1**pol('buffet'), walk=()=>(2.6+S.speed*.34)*(1+S.perm.move*.15)*(fever()?2.4:1), gap=()=>on('rush')||fever()?.45:Math.max(.55,(5.4-S.visit*.42)*.77**pol('crowd')*1.12**pol('vip')/(1+.08*pol('buffet')*board().length));
const price=(c)=>{ const m=stage().menus[c.menu]; return m[2]*(S.lv[c.menu]||1)*(S.spec[c.menu]==='lux'?1.45:1)*(c.star===3?1:c.star===2?.6:.25)*(c.star===1&&pol('tip')?0:c.star===3?1+.25*pol('tip'):1)*(c.perf?1.5+.5*pol('fire'):1)*(c.liked?1.25+.6*pol('regular'):1-.1*Math.min(4,pol('regular')))*.88**pol('fast')*1.35**pol('slow')*(board().length<=2?1+.5*pol('one'):.9**pol('one'))*(S.trend&&S.trend.k===kindOf(c.menu)?2:1)*(c.vip?4:1)*(c.gold?40:1)*(on('spice')?2:1)*(fever()?4:1)*(1+S.perm.rev*.2)*(1+Math.min(S.streak,3000)*.01); };
function come(){
  if(R.q.length>=9||R.cust.length>40) return; const gold=Math.random()<.012,vip=!gold&&Math.random()<Math.min(.5,.1*2**pol('vip')),z=depth(); const c={id:R.id++,kind:gold?'lucky':vip?'vip':pk(['girl','boy','office','grandpa','cat']),vip,gold,pat:100,st:'queue',x:-5.4,z:z+.9,way:[],dia:pk(DIALECTS),name:''}; const bd=board(),want=S.trend&&Math.random()<.4?S.trend.k:TASTE[c.kind],fit=bd.filter(i=>kindOf(i)===want); c.menu=pk(fit.length?fit:bd); c.liked=kindOf(c.menu)===TASTE[c.kind]; R.cust.push(c); R.q.push(c); line(); V.come?.(c);
}
const line=()=>R.q.forEach((c,i)=>c.way=[[-3.9+i*.62,depth()+.35]]);
function goto_(a,sp,dt){ let left=sp*dt; while(a.way.length&&left>0){ const [x,z]=a.way[0],dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz); if(d<=left){ a.x=x; a.z=z; a.way.shift(); left-=d; } else { a.x+=dx/d*left; a.z+=dz/d*left; if(Math.abs(dx)>Math.abs(dz)){ a.fx=Math.sign(dx); a.fy=0; } else { a.fx=0; a.fy=Math.sign(dz); } left=0; } } a.moving=a.way.length>0; return !a.way.length; }
const say=(a,k,n)=>{ if(Math.random()<.45){ a.say=pk(DIALOGUES[a.dia][k]).replace('[이름]',n||''); a.sayT=2.4; } };
function step(dt){
  for(const k in S.buff) if(S.buff[k]>0&&(S.buff[k]-=dt)<=0){ S.buff[k]=0; V.buffEnd?.(k); }
  // 유행: 한동안 한 갈래 값이 두 배가 된다. 메뉴판을 바꿀지 고민하게 만든다
  if(S.served>=12){ if(!S.trend||(S.trend.t-=dt)<=0){ const ks=[...new Set(stage().menus.slice(0,S.open).map(m=>TRAIT[m[1]][1]))].filter(k=>k!==S.trend?.k); S.trend={k:ks.length?pk(ks):S.trend?.k||kindOf(0),t:80}; V.trend?.(S.trend.k); } }
  if((R.spawn-=dt)<=0){ come(); if(Math.random()<.2||fever()) come(); R.spawn=gap()*rn(.7,1.3); }
  // 빈자리로 안내
  for(const t of R.tables) if(t.st==='empty'&&R.q.length){ const c=R.q.shift(); t.st='busy'; t.c=c; c.table=t; c.st='enter'; c.way=[[t.x-1.05,depth()+.1],[t.x-1.05,t.z-.62],[t.x,t.z-.62]]; line(); }
  for(const c of R.cust){
    if(c.sayT>0&&(c.sayT-=dt)<=0) c.say=''; const there=goto_(c,c.st==='queue'?4:3.4,dt);
    if(c.st==='enter'&&there){ c.st=c.vip?'cook':'order'; V.sit?.(c); }
    else if('order cook cooking ready'.includes(c.st)&&!c.serving) c.pat=Math.max(0,c.pat-dt*(c.vip?1.6:3.3)*1.2**pol('crowd')*.7**pol('calm'));
    else if(c.st==='eat'&&(c.t-=dt)<=0) finish(c); else if(c.st==='leave'&&there) c.gone=true;
  }
  R.cust=R.cust.filter(c=>!c.gone);
  for(const h of R.chefs){
    if(h.st==='idle'){ const c=R.cust.find(c=>c.st==='cook'); if(c){ c.st='cooking'; c.cook=h.name; h.st='cook'; h.c=c; h.t=0; h.len=cookTime(c.menu); h.tried=false; h.wd=Math.max(.09,.2-.04*pol('fire')); h.zone=rn(.5,.72); V.cook?.(h); } }
    else if((h.t+=dt)>=h.len) plate(h);
  }
  for(const s of R.servs){
    const there=goto_(s,walk(),dt); if(!there) continue; if(s.job){ const f=s.job.shift(); if(!s.job.length) s.job=null; f(); continue; }
    const c=R.dishes.length&&R.dishes.shift(); // 음식 나르기 > 주문 > 치우기
    if(c){ c.serving=true; const t=c.table,n=c.slot; s.way=[[dishAt(n).x,2.45]]; s.job=[()=>{ s.carry=c.menu; c.taken=true; V.pick?.(); s.way=[[t.x+1.08,2.5],[t.x+1.08,t.z-.1]]; },()=>{ s.carry=null; c.st='eat'; c.t=fever()?1.2:4.6*.8**pol('fast')*1.25**pol('calm'); c.star=S.served<8||c.vip||c.pat>70?3:c.pat>28?2:1; say(c,'serve',c.cook); V.serve?.(c); back(s,t); }]; continue; }
    const o=R.cust.find(c=>c.st==='order'&&!c.asked); if(o){ o.asked=true; const t=o.table; s.way=[[t.x+1.08,2.5],[t.x+1.08,t.z-.1]]; s.job=[()=>{ o.st='cook'; say(o,'order',s.name); V.order?.(o); back(s,t); }]; continue; }
    const d=R.tables.find(t=>t.st==='dirty'&&!t.cl); if(d){ d.cl=true; s.way=[[d.x+1.08,2.5],[d.x+1.08,d.z-.1]]; s.job=[()=>{ if(d.st==='dirty') clean(d); back(s,d); }]; continue; }
    if(Math.hypot(s.x-s.home.x,s.z-s.home.z)>.05) s.way=[[s.home.x,s.home.z]];
  }
  if(!on('fever')&&S.feverAt!==undefined&&Math.floor(S.streak/30)>S.feverAt) goFever(14); S.feverAt=Math.floor(S.streak/30);
  R.hist+=dt; if(R.hist>10){ S.rate=S.rate*.8+(R.inc||0)/R.hist*.2; R.inc=0; R.hist=0; }
}
const back=(s,t)=>{ s.way=[[t.x+1.08,2.5]]; };
function goFever(t){ S.buff.fever=Math.max(S.buff.fever||0,t); V.fever?.(); }
function plate(h){ const c=h.c; h.st='idle'; h.c=null; c.st='ready'; let n=0; while(R.cust.some(k=>k!==c&&k.st==='ready'&&!k.taken&&k.slot===n)) n++; c.slot=n; R.dishes.push(c); V.plate?.(h,c); }
function clean(t){ t.st='empty'; t.cl=false; t.c=null; V.clean?.(t); }
function finish(c){
  const t=c.table,e=price(c); c.st='leave'; c.way=[[t.x-1.05,t.z-.62],[t.x-1.05,depth()+.6],[-5.8,depth()+1]]; t.st='dirty'; t.cl=false; S.served++; S.streak+=c.star; S.money+=e; S.earned+=e; R.inc=(R.inc||0)+e; if(S.served-(S.sv||0)>=needPol()&&!S.pick&&S.pn<9){ const o=POLICY.filter(p=>pol(p.id)<2).sort(()=>Math.random()-.5).slice(0,3).map(p=>p.id); if(o.length){ S.pick=o; V.policy?.(); } } if(c.star===3){ S.coins+=c.gold?10:1; say(c,'leave',c.cook); } V.pay?.(c,e);
}
// 직접 하는 일
function tapChef(h){ if(h.st!=='cook'||h.tried||h.len<.8) return 0; h.tried=true; const k=h.t/h.len; if(k>=h.zone&&k<=h.zone+h.wd){ h.c.perf=true; R.combo++; S.perf++; const c=h.c; plate(h); V.perfect?.(h,c); return 2; } R.combo=0; V.miss?.(h); return 1; }
function calm(c){ if(c.calmed||c.pat>70||!'order cook cooking ready'.includes(c.st)) return false; c.calmed=true; c.pat=Math.min(100,c.pat+45); V.calm?.(c); return true; }
const cleared=()=>S.open>=stage().menus.length&&stage().menus.every((m,i)=>(S.lv[i]||0)>=limit());
function buy(k){ const p=PRICE[k==='menu'?'menu':k](S); if(S.money<p) return false; if(k==='menu'){ if(S.open>=stage().menus.length) return false; S.open++; S.lv[S.open-1]=1; } else { if(S[k]>=MAXS[k]) return false; S[k]++; } S.money-=p; layout(); return true; }
function upMenu(i){ const l=S.lv[i]||1,p=PRICE.up(stage().menus[i],l); if(l>=limit()||S.money<p) return false; S.money-=p; S.lv[i]=l+1; if(l+1>=5&&!S.spec[i]) V.spec?.(i); return true; }
function setSpec(i,k){ if(S.spec[i]||(S.lv[i]||1)<5) return false; S.spec[i]=k; return true; } // 5단계가 되면 대량 조리와 명품 중 하나로 굳힌다
const itemCost=t=>t.perm?Math.floor(t.c*1.5**S.perm[t.id]):t.c;
function useItem(t){ const c=itemCost(t); if(S.coins<c) return false; S.coins-=c; if(t.perm) S.perm[t.id]++; else S.buff[t.id]=Math.max(S.buff[t.id]||0,0)+t.t; return true; }
function choose(id){ if(!S.pick?.includes(id)) return false; S.pol[id]=(S.pol[id]||0)+1; S.pn++; S.pick=null; return true; }
function toggle(i){ if(S.off.includes(i)){ S.off=S.off.filter(x=>x!==i); return true; } if(board().length<2) return false; S.off.push(i); return true; }
function nextStage(){ if(S.stage>=STAGES.length||!cleared()) return false; Object.assign(S,{stage:S.stage+1,chef:1,serv:1,table:2,speed:1,visit:1,open:1,lv:[1],off:[],spec:{},pol:{},pn:0,pick:null,sv:S.served,trend:null,rate:0,buff:{}}); S.money=[0,0,12000,90000,1200000][S.stage]; boot(S); return true; }
