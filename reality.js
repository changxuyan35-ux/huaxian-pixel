// Architectural study based on dated public accounts, not a surveyed digital twin.
'use strict';
const townHouse=house;
house=function(b){const {x,y,w,h}=b;
 R(x+5,y+9,w+5,h+4,'#263a3838');R(x,y+22,w,h-22,'#8a8d83');
 for(let yy=y+25;yy<y+h;yy+=5){for(let xx=x;xx<x+w;xx+=14){R(xx+(yy%10?5:0),yy,12,4,rand(xx,yy)>.45?'#93978b':'#7b817a')}}
 R(x-5,y+16,w+10,9,'#454f4d');
 for(let row=0;row<5;row++){let yy=y-12+row*7,xx=x+8-row*4,ww=w-16+row*8;R(xx,yy,ww,7,row%2?'#59615c':'#656e66');for(let k=0;k<ww;k+=7){R(xx+k,yy,1,6,'#8d9488');R(xx+k+1,yy+6,6,1,'#3f4945')}}
 R(x-11,y+18,14,4,'#3c4743');R(x+w-3,y+18,14,4,'#3c4743');R(x-12,y+15,4,5,'#59615c');R(x+w+8,y+15,4,5,'#59615c');
 for(const xx of[x+10,x+w-37]){R(xx,y+43,27,29,'#4e493c');R(xx+2,y+45,23,25,'#879385');for(let k=0;k<4;k++)R(xx+4+k*6,y+45,1,25,'#4a493c');for(let k=0;k<3;k++)R(xx+2,y+50+k*7,23,1,'#4a493c')}
 let door=x+w/2;R(door-17,y+h-39,34,39,'#604339');R(door-14,y+h-36,28,36,'#3c3c33');R(door-14,y+h-36,9,36,'#74483a');R(door+6,y+h-36,8,36,'#74483a');for(let k=0;k<3;k++){R(door-12+k*3,y+h-34,1,33,'#985846');R(door+7+k*3,y+h-34,1,33,'#985846')}R(door-20,y+h,40,4,'#b0b2a0');R(door-23,y+h+4,46,3,'#7e867c');
 R(door-32,y+28,64,13,'#493f34');R(door-30,y+29,60,1,'#b7a16e');txt(b.name,door,y+38,'#e5d29d',9);
 for(const xx of[x+1,x+w-9]){R(xx+4,y+25,1,9,'#514b3c');R(xx,y+33,10,13,'#a34b3b');R(xx+1,y+35,8,8,'#cb6a43');R(xx+4,y+34,2,11,'#e2a060');R(xx+4,y+46,2,5,'#b98750')}
 if(b.id==='chicken'){R(x+6,y+h-5,30,10,'#68523d');R(x+7,y+h-7,28,3,'#b2a17c');for(let k=0;k<3;k++)R(x+10+k*8,y+h-11,6,5,'#b37d42');for(let k=0;k<3;k++)R(x+18+Math.sin(t+k)*2,y-22-k*7,5+k,3,'#e0e2cb60')}
 if(b.id==='print'){R(x+w-26,y+h-24,17,23,'#d8c69b');R(x+w-24,y+h-22,13,18,'#a5543c');txt('福',x+w-17,y+h-8,'#f5d797',12)}
 if(b.id==='stage'){R(x+36,y+44,w-72,46,'#4b4237');R(x+36,y+44,13,46,'#9b5340');R(x+w-49,y+44,13,46,'#9b5340');R(x+35,y+85,w-70,5,'#b39463')}
};
// Keep the playable routes stable while correcting the paving material.
for(let y=0;y<H;y+=8)for(let x=0;x<W;x+=16){let onStreet=(x>=80&&x<1200&&y>=565&&y<690)||(x>=550&&x<670&&y>=290&&y<890)||(x>=90&&x<1190&&y>=282&&y<347);if(onStreet){tg.fillStyle=rand(x,y)>.5?'#a3a89a':'#989e93';tg.fillRect(x,y,16,8);tg.fillStyle='#7d887d';tg.fillRect(x,y,15,1);tg.fillRect(x+(y%16?8:0),y,1,8);tg.fillStyle='#b9bcab';tg.fillRect(x+1,y+1,13,1)}}
const sceneryWorld=worldDraw;
worldDraw=function(){sceneryWorld();
 // A stepped landing and wooden viewing platform, as described in the sources.
 R(680,252,94,31,'#78887c');for(let row=0;row<6;row++){R(686,250-row*4,80,3,row%2?'#a6ac9c':'#8d9b8f');R(686,251-row*4,80,1,'#d0cdb6')}
 R(676,218,106,16,'#826c4b');for(let x=678;x<782;x+=8)R(x,219,6,13,'#b59d70');for(let x of[677,780]){R(x,210,2,23,'#6d6048');R(x-1,208,4,3,'#bba77c')}
 txt('古码头 · 石阶与木平台',731,298,'#e8dab3',8);
 // Entrance style study; its position in this playable map is approximate.
 const ax=553,ay=858;for(let xx of[ax,ax+112]){R(xx,ay-54,8,55,'#8e968b');R(xx-2,ay-5,12,7,'#b6b8a6');R(xx+2,ay-51,3,43,'#c0c0ab')}R(ax-5,ay-57,130,9,'#949d8e');R(ax-8,ay-61,136,5,'#707f73');R(ax+35,ay-56,50,12,'#b2b49e');txt('中州名镇',ax+60,ay-47,'#505e51',8);
};
function sourcePanel(){panel('实景研究 · 首段街区','顺河南街与运河码头','本版已依据公开资料调整青砖灰瓦、朱漆木门、红灯笼、灰石铺路，以及码头石阶和木质平台。\n\n资料：滑县政府《道口古镇：古街巷里的新气象》（2020），人民日报海外版《运河依旧 古镇新生》（2021）。\n\n顺河南街南接古城墙、北抵大王庙是文献确认的方向关系。当前地图仍保留游戏布局，店铺位置、街宽、门面尺寸和码头数量未经测绘，不属于一比一地理复刻。\n\n当前目标：先做实景风貌参考，再在取得可用的地图坐标与街景测量资料后逐段校准。')}
const referenceMap=map;map=function(){referenceMap();if($('#panel').open){let b=document.createElement('button');b.textContent='查看实景依据';b.onclick=sourcePanel;$('#choices').append(b)}};$('#map').onclick=map;
document.querySelector('footer').firstChild.textContent='道口实景风貌参考 · 游戏布局';
const oldHud=hud;hud=function(){oldHud();if(!room&&p.y>=380)$('#location').textContent='道口 · 顺河南街'};hud();
