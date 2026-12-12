'use strict';
let excursion=null,returnPoint=null;
const mainWorld=worldDraw,mainCollision=canMove,mainDetect=detect,mainInteract=interact,mainHud=hud,mainClick=c.onclick,mainGuide=guideTask;
function visitTower(){if(mini){toast('先结束河岸挑战，再出发吧');return}if(room)leave();stopWalk();returnPoint={p:{...p},cam:{...cam}};excursion='tower';p={x:610,y:590,dir:3,step:0};cam={x:Math.max(0,610-viewW/2),y:Math.max(0,570-viewH*.52)};document.querySelector('main').classList.add('landmark');$('#returnTown').hidden=false;hud();toast('来到明福寺塔前 · 点击地面行走，E 阅读介绍')}
function returnTown(){if(!excursion)return;stopWalk();excursion=null;p=returnPoint.p;cam=returnPoint.cam;document.querySelector('main').classList.remove('landmark');$('#returnTown').hidden=true;hud()}
function towerInfo(){panel('滑县地标 · 明福寺塔','七级八角，留住老城记忆。','官方资料记载：明福寺塔位于滑县九街村，为七级楼阁式砖塔，平面呈八角形，塔体逐层内收，通高 38.5 米，底面直径 11 米。\n\n本场景按七层、八角与灰砖外观绘制了塔体，保留约 3.5:1 的高宽关系。塔前广场、树木与行走范围为游戏设计；不表示实测尺寸，也不提供塔内攀登。\n\n资料来源：滑县旅游发展中心《明福寺塔》。',[['记下这座塔',()=>{if(!s.flags.towerVisited){s.flags.towerVisited=true;save();toast('已记录到访：明福寺塔')}else toast('再看一眼老城的大塔。')}],['回道口古镇',returnTown]])}
canMove=function(x,y){if(!excursion)return mainCollision(x,y);return x>350&&x<880&&y>300&&y<770&&!(x>570&&x<650&&y>360&&y<535)};
detect=function(){if(!excursion){mainDetect();return}near=null;$('#interact').textContent='认识明福寺塔 E'};
interact=function(){if(!excursion){mainInteract();return}if(!$('#panel').open)towerInfo()};$('#interact').onclick=interact;
hud=function(){mainHud();if(excursion){$('#location').textContent='滑县 · 明福寺塔';$('#taskTitle').textContent='老城的大塔';$('#task').textContent='七级八角砖塔。走近看一看，按 E 阅读它的介绍。'}};
worldDraw=function(){if(!excursion){mainWorld();return}
 R(0,0,W,H,'#899c70');R(350,300,530,470,'#abb1a0');for(let y=300;y<770;y+=12)for(let x=350;x<880;x+=24){R(x,y,22,1,'#8d9b8c');R(x+(y%24?10:0),y,1,11,'#959f90')}
 for(let [x,y]of[[380,350],[850,360],[380,520],[850,530],[390,740],[840,740]])tree(x,y);
 // Facets give the octagonal shaft a visible central face and two shaded sides.
 const base=530,cx=610;R(cx-49,base,98,8,'#6e7a6c');R(cx-44,base-6,88,6,'#b1b4a0');
 for(let i=0;i<7;i++){let w=60-i*6,yy=base-6-i*28,hh=26,left=cx-w/2;R(left,yy-hh,w,hh,'#929b86');R(left,yy-hh,w*.2,hh,'#727e71');R(left+w*.8,yy-hh,w*.2,hh,'#7c8977');R(left+w*.2,yy-hh,w*.6,hh,'#a2aa91');for(let y=yy-hh+3;y<yy;y+=4){R(left+2,y,w-4,1,'#7d8977');for(let x=left+3;x<left+w-2;x+=7)R(x+(y%8?2:0),y-3,1,3,'#899580')}R(left-4,yy-hh-3,w+8,3,'#657666');R(left-3,yy-hh-5,w+6,2,'#bac0a4');R(cx-3,yy-19,6,11,'#515d50');R(cx-2,yy-21,4,3,'#515d50');for(let xx of[left+4,left+w-7]){R(xx,yy-16,3,6,'#667562');R(xx+1,yy-19,1,3,'#667562')}}
 let top=base-6-7*28;R(cx-8,top-3,16,6,'#8a987d');R(cx-5,top-8,10,6,'#9eaa8b');R(cx-3,top-13,6,6,'#aeb599');R(cx-1,top-17,2,5,'#7b8b73');
 R(cx-5,base-26,10,20,'#444e42');R(cx-3,base-29,6,4,'#444e42');R(670,575,58,23,'#667a63');R(673,578,52,17,'#dacba6');txt('明福寺塔',699,590,'#53634b',9);txt('E 阅读介绍',699,611,'#53634b',8);
 person(p.x,p.y,'#c47752',p.step,p.dir);for(let q of route)R(q.x,q.y,2,2,'#f8dda1');txt('塔前场景 · 周边布局为游戏设计',610,736,'#52694e',9);
};
c.onclick=e=>{if(!excursion){mainClick(e);return}if($('#panel').open)return;let b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*viewW+cam.x,y=(e.clientY-b.top)/b.height*viewH+cam.y;if(x>565&&x<655&&y>310&&y<540){planWalk(610,565,towerInfo)}else planWalk(x,y)};
guideTask=function(){if(excursion)returnTown();mainGuide()};$('#navigate').onclick=guideTask;
const regions=document.createElement('button');regions.id='regions';regions.textContent='地点';regions.onclick=()=>panel('滑县区域切换','下一站，去哪里？','各地标独立成景，切换不代表真实交通路线或旅行距离。',[['道口古镇',returnTown],['明福寺塔',()=>{if(excursion)returnTown();visitTower()}]]);document.querySelector('nav').prepend(regions);
const returnButton=document.createElement('button');returnButton.id='returnTown';returnButton.hidden=true;returnButton.textContent='回道口古镇';returnButton.onclick=returnTown;document.querySelector('nav').append(returnButton);
const mapWithTower=map;map=function(){mapWithTower();if($('#panel').open){let b=document.createElement('button');b.textContent='前往明福寺塔';b.onclick=()=>{$('#panel').close();if(excursion)returnTown();visitTower()};$('#choices').append(b)}};$('#map').onclick=map;

const regionUpdate=update;update=function(dt){regionUpdate(dt);if(excursion){cam.x=Math.max(0,Math.min(W-viewW,p.x-viewW/2));cam.y=Math.max(0,Math.min(H-viewH,p.y-viewH*.7))}};
