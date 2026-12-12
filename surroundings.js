'use strict';
const landmarkWorld=worldDraw,landmarkCollision=canMove,landmarkHud=hud,landmarkInfo=towerInfo;
function courtyard(x,y,w,h,name){R(x+3,y+3,w,h,'#66766b');R(x,y,w,h,'#c1b99b');R(x+4,y+4,w-8,h-8,'#a6ab92');for(let xx=x+10;xx<x+w-9;xx+=22){R(xx,y+14,14,5,'#879b74');R(xx+4,y+7,6,8,'#80916c')}R(x,y,w,6,'#8c9488');R(x,y,6,h,'#8c9488');R(x+w-6,y,6,h,'#8c9488');R(x,y+h-6,w,6,'#7e887d');R(x+w/2-10,y+h-6,20,6,'#bcbca5');R(x-3,y-5,w+6,7,'#4c5e53');for(let xx=x;xx<x+w;xx+=7)R(xx,y-5,1,6,'#84907e');if(name)txt(name,x+w/2,y+26,'#485d4a',8)}
function templeHall(x,y,w,h){R(x,y,w,h,'#9c8d73');R(x+5,y+12,w-10,h-12,'#b7a083');R(x-10,y-4,w+20,7,'#56655a');for(let i=0;i<4;i++){R(x+6-i*4,y-25+i*6,w-12+i*8,6,i%2?'#6e7c68':'#5c6d5d');for(let xx=x+6-i*4;xx<x+w-6+i*4;xx+=8)R(xx,y-25+i*6,1,5,'#98a084')}for(let xx=x+12;xx<x+w-10;xx+=22){R(xx,y+9,13,h-9,'#744e3a');R(xx+3,y+10,7,h-12,'#4f5040')}R(x+w/2-30,y+2,60,12,'#5b4935');txt('大云寺',x+w/2,y+11,'#ead5a0',9)}
function visitStation(){if(mini){toast('先完成河岸挑战');return}if(excursion)returnTown();if(room)leave();stopWalk();returnPoint={p:{...p},cam:{...cam}};excursion='station';p={x:610,y:630,dir:3,step:0};cam={x:Math.max(0,p.x-viewW/2),y:Math.max(0,p.y-viewH*.85)};document.querySelector('main').classList.add('landmark');$('#returnTown').hidden=false;hud();toast('滑浚站 · 南站房风貌参考场景')}
function stationInfo(){panel('滑县地标 · 滑浚站','从高铁站，回到家乡。','你选择的是滑浚站（高铁站），本场景以滑县一侧的南站房为参考，使用青灰色石材、木色构件、深远的坡屋顶和宽阔入口表现其特点。\n\n滑浚站设南北两座站房。滑县公开资料还确认了综合客运枢纽，包括汽车客运站与公交首末站。\n\n站前广场、附属楼、绿化和道路的尺寸及位置尚未测绘。画面为风貌参考，不是实时交通地图；不显示真实车次，不提供购票。',[['记录到访',()=>{s.flags.stationVisited=true;save();toast('已记录到访：滑浚站')}],['去明福寺塔',()=>{returnTown();visitTower()}],['回道口古镇',returnTown]])}
towerInfo=function(){if(excursion==='station')stationInfo();else landmarkInfo()};
canMove=function(x,y){if(excursion==='station')return x>295&&x<935&&y>480&&y<835&&!(x>300&&x<425&&y>550&&y<650)&&!(x>820&&x<925&&y>550&&y<650);if(excursion==='tower'&&((x>370&&x<520&&y>360&&y<510)||(x>710&&x<860&&y>360&&y<510)||(x>430&&x<790&&y>230&&y<311)))return false;return landmarkCollision(x,y)};
function stationDraw(){R(0,0,W,H,'#8da17b');R(295,300,640,550,'#b8bca8');for(let y=480;y<850;y+=16)for(let x=295;x<935;x+=32){R(x,y,30,1,'#9aa694');R(x+(y%32?15:0),y,1,15,'#a4ad9c')}
 R(400,338,420,123,'#9ea999');R(408,350,404,100,'#bec3af');for(let x=415;x<810;x+=24){R(x,366,18,77,'#638a84');R(x+2,367,5,75,'#90aaa0');R(x,395,18,3,'#c5ccba');R(x+8,366,2,77,'#bdc6b3')}
 for(let i=0;i<6;i++){let x=418+i*72;R(x,346,19,110,'#858f80');R(x+3,346,12,106,'#c8ccb5');R(x-5,343,29,7,'#8d7658');R(x-9,338,37,6,'#aa8f65');R(x-3,450,25,7,'#a2ad98')}
 for(let r=0;r<6;r++){let x=390+r*7,w=440-r*14,y=334-r*7;R(x,y,w,7,r%2?'#56685e':'#697a69');for(let k=x;k<x+w;k+=10)R(k,y,1,6,'#899986')}R(384,337,452,6,'#7e8b77');R(385,343,450,3,'#4a6055');R(572,307,76,22,'#82927c');txt('滑 浚 站',610,322,'#a94f41',16);R(580,405,60,46,'#557d78');R(608,407,3,42,'#c8ccae');txt('进站口',610,398,'#e3e5c7',8);
 for(let i=0;i<4;i++)R(420-i*4,460+i*4,380+i*8,3,i%2?'#a5b09b':'#cbd0b8');
 courtyard(305,553,113,87,'综合客运枢纽');courtyard(825,553,95,87,'站区附属楼');for(let x of[335,890]){tree(x,715);R(x-17,726,38,8,'#8e9f7b');R(x-22,734,48,3,'#bfbea1')}
 R(455,760,310,55,'#78877b');for(let x=462;x<760;x+=30)R(x,784,18,2,'#e0d9b6');for(let x=550;x<675;x+=12)R(x,760,7,50,'#d9d9bf');R(700,702,70,16,'#5a8b78');R(704,704,59,9,'#aec7b5');R(707,716,7,4,'#4c5c52');R(753,716,7,4,'#4c5c52');txt('公交接驳 · 示意',733,737,'#52694e',8);
 person(p.x,p.y,'#c47752',p.step,p.dir);for(let q of route)R(q.x,q.y,2,2,'#f6dfa7');txt('南站房与站前广场 · 位置和尺寸待校准',610,829,'#52694e',8)}
worldDraw=function(){if(excursion==='station'){stationDraw();return}landmarkWorld();if(excursion!=='tower')return;
 // Temple and courtyard massing: contextual, not measured ground geometry.
 courtyard(437,246,346,65);templeHall(470,245,280,61);courtyard(372,365,145,140);templeHall(385,384,119,45);courtyard(713,365,145,140);templeHall(725,384,120,45);
 for(let x of[367,717]){for(let i=0;i<3;i++){let xx=x+i*46;R(xx,695,43,45,'#a5a58d');R(xx-2,690,47,7,'#5c6b5b');R(xx+15,718,12,22,'#705746');R(xx+3,702,9,10,'#708a76')}txt('生活街巷 · 示意',x+65,756,'#586c51',8)}
 R(480,585,24,10,'#9a7856');R(480,595,3,7,'#695d42');R(501,595,3,7,'#695d42');person(730,616,'#738b98');person(754,634,'#c69b65');txt('寺院院落与门面为风貌示意',610,323,'#53694f',8)};
hud=function(){landmarkHud();if(excursion==='station'){$('#location').textContent='滑县 · 滑浚站';$('#taskTitle').textContent='从车站出发';$('#task').textContent='南站房、站前广场与客运接驳。按 E 认识这座车站。'}};
guideTask=function(){if(excursion){planWalk(610,excursion==='tower'?565:520,towerInfo);return}mainGuide()};$('#navigate').onclick=guideTask;
$('#regions').onclick=()=>panel('滑县区域地图','想去哪里走走？','三个独立场景。切换不代表实际路线、距离或旅行用时。',[['道口古镇',returnTown],['明福寺塔',()=>{if(excursion)returnTown();visitTower()}],['滑浚站 · 南站房',visitStation]]);
const towerClick=c.onclick;c.onclick=e=>{if(excursion!=='station'){towerClick(e);return}if($('#panel').open)return;let b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*viewW+cam.x,y=(e.clientY-b.top)/b.height*viewH+cam.y;if(y<480){planWalk(610,520,stationInfo)}else planWalk(x,y)};
const sceneCamera=update;update=function(dt){sceneCamera(dt);if(excursion)cam.y=Math.max(0,Math.min(H-viewH,p.y-viewH*.88))};

const surroundingDetect=detect;detect=function(){surroundingDetect();if(excursion==='station')$('#interact').textContent='认识滑浚站 E'};
const contextMap=map;map=function(){if(excursion)$('#regions').onclick();else contextMap()};$('#map').onclick=map;
