// Original implementation. Interaction references are documented in REFERENCES.md.
'use strict';
const atlas=new Image();atlas.src='assets/tiny-town.png';
const oldTree=tree,oldWorld=worldDraw,oldUpdate=update,oldPanel=panel;
let route=[],arrive=null,marker=null,stick=null;
function tile(sx,sy,sw,sh,x,y,w=sw,h=sh){if(atlas.complete&&atlas.naturalWidth)g.drawImage(atlas,sx,sy,sw,sh,Math.round(x),Math.round(y),w,h)}
tree=function(x,y){if(!atlas.complete||!atlas.naturalWidth){oldTree(x,y);return}R(x-17,y,38,8,'#25493235');tile(64,0,16,32,x-12,y-44,24,48)};
worldDraw=function(){oldWorld();
 // Planters, market canopies and a clothesline bring activity to the street.
 for(const b of buildings){for(let xx of[b.x+8,b.x+b.w-16]){R(xx,b.y+b.h+6,10,6,'#9a674c');R(xx-1,b.y+b.h+2,12,5,'#698f56');for(let k=0;k<3;k++)R(xx+k*4,b.y+b.h,2,3,k%2?'#eed18a':'#dd8c79')}}
 for(let x=205;x<310;x+=15){let yy=568+Math.sin((x-205)/105*Math.PI)*11;R(x,yy,15,1,'#756b4b');if(x%3===1){R(x+4,yy+2,6,10,'#cc7353');R(x+6,yy+4,2,5,'#f3c77e')}}
 for(let x=760;x<840;x+=20){R(x,870,2,26,'#806c49');R(x,870,20,1,'#806c49');R(x+4,872,10,12,x%40?'#e5cc9b':'#8c9f95')}
 for(const [x,y]of[[315,615],[1090,620]]){R(x,y,37,18,'#9b714b');R(x-3,y-15,43,8,'#dba55c');for(let k=0;k<5;k++)R(x-3+k*9,y-15,5,8,'#b75b43');R(x,y-8,2,10,'#766345');R(x+34,y-8,2,10,'#766345');for(let k=0;k<4;k++){R(x+5+k*7,y-2,5,4,'#e7c479');R(x+7+k*7,y-4,2,2,'#679555')}}
 let cx=865+Math.sin(t*.35)*12;R(cx,719,13,6,'#544b3b');R(cx+9,715,7,8,'#544b3b');R(cx+9,713,2,4,'#544b3b');R(cx+14,713,2,4,'#544b3b');R(cx-4,716,5,2,'#544b3b');
 for(let i=0;i<3;i++){let x=820+i*25+Math.sin(t*.2+i)*7,y=205+Math.cos(t*.4+i)*4;R(x-3,y+3,15,1,'#b0c7a15a');R(x,y,8,4,'#f1e0b3');R(x+6,y-3,4,5,'#f1e0b3');R(x+10,y-1,3,2,'#d89e51')}
 if(route.length){for(let i=0;i<route.length;i+=4){R(route[i].x-1,route[i].y-1,3,3,'#f4d88eaa')}}
 if(marker){let yy=marker.y-18+Math.sin(t*5)*2;R(marker.x-5,yy,10,2,'#ffe1a0');R(marker.x-3,yy+2,6,2,'#ffe1a0');R(marker.x-1,yy+4,2,2,'#ffe1a0')}
 for(const n of people){if(Math.hypot(p.x-n.x,p.y-n.y)<100){R(n.x-23,n.y+10,46,12,'#2b4a3dc9');txt(n.name,n.x,n.y+19,'#f4e6bc',8)}}
};
function stopWalk(){route=[];arrive=null;marker=null}
function planWalk(x,y,action=null){
 if(room){if(canMove(x,y)){route=[{x,y}];arrive=action;marker={x,y}}return route.length>0}
 const step=16,cols=Math.ceil(W/step),rows=Math.ceil(H/step),idx=(x,y)=>y*cols+x;
 let gx=Math.round(x/step),gy=Math.round(y/step),sx=Math.round(p.x/step),sy=Math.round(p.y/step);
 const valid=(a,b)=>a>=0&&a<cols&&b>=0&&b<rows&&canMove(a*step,b*step);
 if(!valid(gx,gy)){let found=false;for(let radius=1;radius<=5&&!found;radius++)for(let dy=-radius;dy<=radius&&!found;dy++)for(let dx=-radius;dx<=radius&&!found;dx++)if(valid(gx+dx,gy+dy)){gx+=dx;gy+=dy;found=true}if(!found){toast('这里走不过去，试试门前或街道');return false}}
 let first=idx(sx,sy),target=idx(gx,gy),parents=new Map([[first,-1]]),q=[first];
 for(let head=0;head<q.length&&!parents.has(target);head++){let k=q[head],a=k%cols,b=Math.floor(k/cols);for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){let xx=a+dx,yy=b+dy,n=idx(xx,yy);if(valid(xx,yy)&&!parents.has(n)){parents.set(n,k);q.push(n)}}}
 if(!parents.has(target)){toast('这条路暂时不通，换个落脚点吧');return false}
 let next=[];for(let n=target;n!==first&&n!==-1;n=parents.get(n))next.push({x:(n%cols)*step,y:Math.floor(n/cols)*step});route=next.reverse();arrive=action;marker={x:gx*step,y:gy*step};if(!route.length&&arrive){let fn=arrive;stopWalk();fn()}return true
}
update=function(dt){
 const manual=Object.entries(keys).some(([k,v])=>v&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(k));
 if(manual)stopWalk();
 if(route.length&&!manual){let target=route[0],dx=target.x-p.x,dy=target.y-p.y,dist=Math.hypot(dx,dy),travel=dt*(room?65:100);
 if(dist<=travel+1){p.x=target.x;p.y=target.y;route.shift();if(!route.length){let fn=arrive;stopWalk();if(fn){detect();fn()}}}else{let nx=p.x+dx/dist*travel,ny=p.y+dy/dist*travel;if(canMove(nx,ny)){p.x=nx;p.y=ny;p.step+=dt*13;p.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}else stopWalk()}}
 oldUpdate(dt);
};
panel=function(...args){stopWalk();oldPanel(...args)};
function guideTask(){
 if(mini){toast('先完成河岸挑战，再去找街坊吧');return}
 if(room)leave();let b,n;
 if(!s.flags.paintDone){if(s.bag.paint)n=people[0];else b=buildings.find(b=>b.id==='print')}
 else if(!s.flags.foodDone){if(s.bag.chicken)n=people[1];else b=buildings[0]}
 else if(!s.flags.opera)b=buildings.find(b=>b.id==='stage');else n=people[3];
 if(b){planWalk(b.x+b.w/2,b.y+b.h+18,()=>enter(b.id));toast('带你去'+b.name)}else{planWalk(n.x,n.y+24,()=>npc(n.id));toast('带你去找'+n.name)}
}
const guide=document.createElement('button');guide.textContent='带我过去';guide.id='navigate';guide.onclick=guideTask;document.querySelector('aside').append(guide);
const oldMap=map;map=function(){if(mini){toast('完成挑战后再看地图');return}oldMap();let b=document.createElement('button');b.textContent='带我去当前任务';b.onclick=()=>{$('#panel').close();guideTask()};$('#choices').append(b)};$('#map').onclick=map;
const toggle=document.createElement('button');toggle.id='taskToggle';toggle.textContent='任务';toggle.onclick=()=>document.querySelector('aside').classList.toggle('expanded');document.querySelector('nav').prepend(toggle);
const miniMap=document.createElement('canvas');miniMap.id='minimap';miniMap.width=160;miniMap.height=120;miniMap.setAttribute('aria-label','小镇位置图，点击展开地图');miniMap.onclick=map;document.querySelector('main').append(miniMap);
function drawMini(){let m=miniMap.getContext('2d');m.fillStyle='#66815a';m.fillRect(0,0,160,120);m.fillStyle='#528a85';m.fillRect(0,16,160,18);m.fillStyle='#c9b58a';m.fillRect(10,71,140,15);m.fillRect(69,35,15,76);for(let b of buildings){m.fillStyle='#e2c49a';m.fillRect(b.x/8,b.y/8,b.w/8,b.h/8);m.fillStyle='#526b60';m.fillRect(b.x/8,b.y/8,b.w/8,4)}for(let n of people){m.fillStyle='#f6d797';m.fillRect(n.x/8-1,n.y/8-1,3,3)}if(!room){m.fillStyle='#fff6d6';m.fillRect(p.x/8-2,p.y/8-2,5,5)}m.strokeStyle='#ffdc8a';m.strokeRect(Math.max(0,cam.x/8),Math.max(0,cam.y/8),Math.min(160,viewW/8),Math.min(120,viewH/8));miniMap.style.visibility=room||mini?'hidden':'visible';requestAnimationFrame(drawMini)}requestAnimationFrame(drawMini);
c.onclick=e=>{if($('#panel').open)return;if(mini){jump();return}let r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*viewW,y=(e.clientY-r.top)/r.height*viewH;if(room){x-=(viewW-480)/2;y-=(viewH-300)/2;if(y>240){planWalk(240,252,leave)}else if(y<165){planWalk(240,190,keeper)}else planWalk(x,y);return}x+=cam.x;y+=cam.y;let b=buildings.find(b=>x>=b.x-8&&x<=b.x+b.w+8&&y>=b.y-25&&y<=b.y+b.h+8);if(b){planWalk(b.x+b.w/2,b.y+b.h+18,()=>enter(b.id));return}let n=people.find(n=>Math.hypot(x-n.x,y-n.y)<28);if(n){planWalk(n.x,n.y+24,()=>npc(n.id));return}planWalk(x,y)};
// Keep controls away from the iOS/WeChat safe area, and cancel walking when dialogs open.
document.addEventListener('visibilitychange',stopWalk);window.addEventListener('blur',stopWalk);
