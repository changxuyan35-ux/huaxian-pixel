'use strict';
// Accelerated game rules, not a simulation of real crop growth.
const FARM_GROW_MS=45000,FARM_MAX_ENERGY=24;
if(!s.farm||!Array.isArray(s.farm.plots)||s.farm.plots.length!==6)s.farm={energy:FARM_MAX_ENERGY,plots:Array.from({length:6},()=>({state:'wild',wateredAt:0}))};
s.farm.energy=Number.isFinite(s.farm.energy)?Math.max(0,Math.min(FARM_MAX_ENERGY,s.farm.energy)):FARM_MAX_ENERGY;
s.farm.plots=s.farm.plots.map(v=>v&&['wild','soil','seed','growing'].includes(v.state)&&Number.isFinite(v.wateredAt)?v:{state:'wild',wateredAt:0});
const farmPlots=Array.from({length:6},(_,i)=>({x:490+i%3*64,y:550+Math.floor(i/3)*66}));
const beforeFarmWorld=worldDraw,beforeFarmCollision=canMove,beforeFarmHud=hud,beforeFarmDetect=detect,beforeFarmInteract=interact,beforeFarmClick=c.onclick,beforeFarmKeeper=keeper,beforeFarmBag=bag,beforeFarmGuide=guideTask;
function cropReady(i,now=Date.now()){let v=s.farm.plots[i];return v.state==='growing'&&now-v.wateredAt>=FARM_GROW_MS}
function farmAction(i,action,now=Date.now()){
 let v=s.farm.plots[i];if(!v)return false;
 const valid={till:v.state==='wild',sow:v.state==='soil',water:v.state==='seed',harvest:cropReady(i,now)};
 if(!valid[action]){toast('这块田现在不需要这一步');return false}
 if(s.farm.energy<2){toast('体力不足，去田边小棚或回小院歇一会儿');return false}
 if(action==='sow'&&s.coins<2){toast('播种需要 2 铜钱；也可以先回烧鸡铺帮工');return false}
 s.farm.energy-=2;
 if(action==='till')v.state='soil';
 if(action==='sow'){s.coins-=2;v.state='seed'}
 if(action==='water'){v.state='growing';v.wateredAt=now}
 if(action==='harvest'){v.state='soil';v.wateredAt=0;s.bag.wheat=(s.bag.wheat||0)+2;s.farm.harvests=(s.farm.harvests||0)+1}
 save();beep(750);toast({till:'翻好了土，接下来播种',sow:'麦种播好了，再浇一遍水',water:'浇好水了，45 秒后收获',harvest:'收获小麦 ×2，已经放进背包'}[action]);return true
}
function farmRest(){s.farm.energy=FARM_MAX_ENERGY;save();toast('歇够了，体力恢复至 24')}
function sellWheat(){let n=Math.max(0,Math.floor(s.bag.wheat||0));if(!n){toast('背包还没有小麦，先去田里收获吧');return}s.coins+=n*5;s.bag.wheat=0;save();toast('卖出小麦 ×'+n+'，获得 '+n*5+' 铜钱')}
function plotMenu(i){let v=s.farm.plots[i],ready=cropReady(i),state={wild:'杂草未除',soil:'已经翻土',seed:'已播种，等待浇水',growing:ready?'麦子成熟了':'麦苗正在长大'}[v.state];let choices=[];
 if(v.state==='wild')choices.push(['开垦 · 2 体力',()=>{farmAction(i,'till');plotMenu(i)}]);
 if(v.state==='soil')choices.push(['播麦种 · 2 铜钱 / 2 体力',()=>{farmAction(i,'sow');plotMenu(i)}]);
 if(v.state==='seed')choices.push(['浇水 · 2 体力',()=>{farmAction(i,'water');plotMenu(i)}]);
 if(ready)choices.push(['收获小麦 ×2 · 2 体力',()=>{farmAction(i,'harvest');plotMenu(i)}]);
 if(v.state==='growing'&&!ready)choices.push(['看看长势',()=>plotMenu(i)]);
 choices.push(['继续忙活',()=>{}]);panel('田间劳作 · 第 '+(i+1)+' 块田','一分耕耘，一份收获。',state+'\n\n体力 '+s.farm.energy+' / 24 · 背包小麦 '+(s.bag.wheat||0)+' 份'+(v.state==='growing'&&!ready?'\n约 '+Math.max(0,Math.ceil((FARM_GROW_MS-(Date.now()-v.wateredAt))/1000))+' 秒后成熟':'')+'\n\n游戏内加速生长，离开田地后也会继续计时。',choices)
}
function farmMenu(){panel('田边小棚','歇歇脚，再下地。','开垦 → 播种 → 浇水 → 收获。每步花 2 体力，播种额外花 2 铜钱。浇水后 45 秒成熟，每块田收获 2 份小麦，每份可卖 5 铜钱。\n\n剩余体力 '+s.farm.energy+' / 24\n累计收获 '+(s.farm.harvests||0)+' 次 · 背包小麦 '+(s.bag.wheat||0)+' 份',[['歇一会儿 · 恢复体力',farmRest],['卖出全部小麦',sellWheat],['回道口小院',()=>{returnTown();enter('home')}],['继续下地',()=>{}]])}
function visitFarm(){if(mini){toast('先完成河岸挑战');return}if(excursion)returnTown();if(room)leave();stopWalk();returnPoint={p:{...p},cam:{...cam}};excursion='farm';p={x:610,y:680,dir:3,step:0};cam={x:Math.max(0,p.x-viewW/2),y:Math.max(0,p.y-viewH*.8)};document.querySelector('main').classList.add('landmark');$('#returnTown').hidden=false;hud();toast('来到田间 · 点一块田，开始劳作')}
function nearestPlot(){let best=-1,dist=58;farmPlots.forEach((v,i)=>{let d=Math.hypot(p.x-v.x,p.y-v.y);if(d<dist){dist=d;best=i}});return best}
canMove=function(x,y){if(excursion==='farm')return x>360&&x<880&&y>460&&y<810&&!(x>710&&x<835&&y>470&&y<550);return beforeFarmCollision(x,y)};
detect=function(){if(excursion!=='farm'){beforeFarmDetect();return}near=null;let i=nearestPlot();$('#interact').textContent=i>=0?'照料田地 E':'休息 / 卖粮 E'};
interact=function(){if(excursion!=='farm'){beforeFarmInteract();return}if($('#panel').open)return;let i=nearestPlot();if(i>=0)plotMenu(i);else farmMenu()};$('#interact').onclick=interact;
hud=function(){beforeFarmHud();if(excursion==='farm'){$('#location').textContent='滑县 · 田间劳作';$('#taskTitle').textContent='今日，下地做点事';$('#task').textContent='体力 '+s.farm.energy+'/24 · 小麦 '+(s.bag.wheat||0)+'\n点田地开垦、播种、浇水，成熟后收获卖粮。'}};
worldDraw=function(){if(excursion!=='farm'){beforeFarmWorld();return}R(0,0,W,H,'#8ca875');R(375,465,490,325,'#b9af83');for(let y=465;y<790;y+=16)for(let x=375;x<865;x+=16)if(rand(x,y)>.6)R(x,y,3,1,'#a49f77');
 for(let x=395;x<700;x+=18){R(x,475,3,30,'#7b7250');R(x,481,18,3,'#a28b5e');R(x,494,18,2,'#a28b5e')}
 for(let [x,y]of[[380,520],[850,600],[380,760],[845,780]])tree(x,y);
 courtyard(715,475,115,70,'田边小棚');R(716,460,114,14,'#6c7e60');person(760,577,'#9b8c60');txt('E 休息 / 卖粮',760,600,'#4f6549',8);
 farmPlots.forEach((v,i)=>{let state=s.farm.plots[i],ready=cropReady(i),x=v.x-25,y=v.y-19;R(x-2,y-2,54,42,'#9b8d61');R(x,y,50,38,state.state==='wild'?'#8a9a63':'#846341');for(let yy=y+4;yy<y+36;yy+=7)R(x+2,yy,46,2,state.state==='growing'?'#664f37':'#6d5539');for(let j=0;j<9;j++){let xx=x+7+j%3*16,yy=y+8+Math.floor(j/3)*11;if(state.state==='wild'){R(xx,yy,2,7,'#697c43');R(xx-2,yy+2,6,2,'#a1aa6a')}if(state.state==='seed'){R(xx,yy,2,2,'#d4ad6a')}if(state.state==='growing'){let height=ready?13:7;R(xx,yy-height+4,1,height,ready?'#d7b85d':'#6f9b51');R(xx-3,yy-height+5,7,3,ready?'#edcd78':'#8db866');if(ready)R(xx-2,yy-height+2,5,3,'#f0d68e')}}txt(ready?'可收获':String(i+1),v.x,y+49,ready?'#f7e1a1':'#64714d',8)});
 person(p.x,p.y,'#c47752',p.step,p.dir);for(let q of route)R(q.x,q.y,2,2,'#f8dfa3');txt('农田为游戏场景 · 45 秒加速生长',610,795,'#53674b',8)
};
c.onclick=e=>{if(excursion!=='farm'){beforeFarmClick(e);return}if($('#panel').open)return;let b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*viewW+cam.x,y=(e.clientY-b.top)/b.height*viewH+cam.y;let i=farmPlots.findIndex(v=>Math.abs(x-v.x)<29&&Math.abs(y-v.y)<25);if(i>=0){let v=farmPlots[i];planWalk(v.x,v.y+29,()=>plotMenu(i))}else if(x>705&&y<590)planWalk(760,582,farmMenu);else planWalk(x,y)};
keeper=function(){if(room==='home'){panel('河边小院','忙完了，回来歇歇。','体力 '+s.farm.energy+' / 24\n\n休息恢复体力；也可以带上工具，到田间开垦播种。',[['休息 · 恢复体力',farmRest],['去田间劳作',visitFarm],['整理背包',bag]]);return}beforeFarmKeeper()};
bag=function(){beforeFarmBag();$('#body').textContent+='\n\n农具：锄头、浇水壶（常备）\n小麦：'+(s.bag.wheat||0)+' 份\n体力：'+s.farm.energy+' / 24';if(s.bag.wheat){let b=document.createElement('button');b.textContent='卖出小麦 · 每份 5 铜钱';b.onclick=()=>{$('#panel').close();sellWheat()};$('#choices').append(b)}};$('#bag').onclick=bag;
guideTask=function(){if(excursion==='farm'){let i=s.farm.plots.findIndex((v,i)=>cropReady(i));if(i<0)i=s.farm.plots.findIndex(v=>v.state!=='growing');if(i<0){farmMenu();return}let v=farmPlots[i];planWalk(v.x,v.y+29,()=>plotMenu(i));return}beforeFarmGuide()};$('#navigate').onclick=guideTask;
$('#regions').onclick=()=>panel('滑县区域地图','逛逛，或者下地忙活。','田间劳作是独立的游戏场景，不代表某一处真实农田的位置。',[['道口古镇',returnTown],['明福寺塔',()=>{if(excursion)returnTown();visitTower()}],['滑浚站',visitStation],['田间劳作',visitFarm]]);
save();
