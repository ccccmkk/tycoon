// 봇이 가장 싼 것부터 사며 지역별 걸리는 시간을 잰다: node tools/sim.js
const fs=require('fs'),vm=require('vm'),J=require('path').join(__dirname,'../js/');
vm.runInThisContext(fs.readFileSync(J+'data.js','utf8')+fs.readFileSync(J+'game.js','utf8')+`
for(const play of [0,1]){ boot({}); let t=0,last=0,log=[]; const dt=.1; while(t<3600*8){ step(dt); t+=dt;
  if(play&&Math.random()<.12){ for(const h of R.chefs) if(h.st==='cook'&&!h.tried&&h.t/h.len>h.zone+.05){ if(Math.random()<.7) tapChef(h); break; } R.tables.forEach(x=>x.st==='dirty'&&!x.cl&&Math.random()<.4&&clean(x)); R.cust.forEach(c=>c.pat<40&&Math.random()<.3&&calm(c)); }
  if(S.pick) choose(pk(S.pick)); if(!t) V.spec=i=>setSpec(i,Math.random()<.5?'mass':'lux');
  if(Math.random()<.05){ const o=[]; for(const k of['menu','chef','serv','table','speed','visit']) if(k==='menu'?S.open<stage().menus.length:S[k]<MAXS[k]) o.push([PRICE[k](S)*(k==='menu'?.3:1),()=>buy(k)]); for(let i=0;i<S.open;i++) if(S.lv[i]<limit()) o.push([PRICE.up(stage().menus[i],S.lv[i]),()=>upMenu(i)]); o.sort((a,b)=>a[0]-b[0]); o[0]&&o[0][1]();
   for(const it of ITEMS) if(it.perm&&S.coins>=itemCost(it)*1.0) useItem(it); }
  if(cleared()){ log.push('지역'+S.stage+' '+((t-last)/60).toFixed(0)+'분'); last=t; if(!nextStage()) break; } }
 console.log(play?'직접 플레이':'방치',log.join(', '),'| 끝',(t/60).toFixed(0)+'분','스테이지',S.stage,'성공',S.streak,'주방',S.chef,S.serv,S.table,'방침',JSON.stringify(S.pol)); }
`);
