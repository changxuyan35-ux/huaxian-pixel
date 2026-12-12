'use strict';
// Residents are local NPCs; this is not a multiplayer presence system.
const residentsByPlace={},residentColors=['#8999b2','#c39762','#b47870','#7d9c75','#a78baf','#7c9b9a','#aa8e6b'];
const residentRoles={town:['买菜的大娘','送货的小哥','赶集的街坊','散步的老人','逛古镇的游客','提篮的阿姨','放学的学生','卖菜的邻居'],tower:['遛弯的大爷','看塔的游客','带娃的家长','拍照的青年','附近的街坊'],station:['拉箱子的旅客','接站的家人','返乡的青年','背包的乘客','候车的街坊','出差的旅客'],farm:['下地的邻居','浇水的农友','背篓的大叔','买种子的街坊','收菜的阿姨']};
function residentPlace(){return room?'room_'+room:excursion||'town'}
function makeResidents(place){let count=place==='town'?24:place==='station'?14:place==='tower'?10:place==='farm'?6:(place==='room_home'?1:place==='room_tea'?3:2),list=[];
 for(let i=0;i<count;i++){let path,role=residentRoles[place]?.[i%residentRoles[place].length]||['店里的客人','来串门的街坊','歇脚的邻居'][i%3];
 if(place==='town'){if(i<16){let x=230+(i%8)*112,y=594+Math.floor(i/8)*38;path=[{x,y},{x:x+48,y},{x:x+48,y:y+20},{x,y:y+20}]}else if(i<20){let x=585+(i%2)*34,y=400+Math.floor((i-16)/2)*90;path=[{x,y},{x,y:y+48},{x:x+10,y:y+48},{x:x+10,y}]}else{let x=585+(i%2)*34,y=705+Math.floor((i-20)/2)*54;path=[{x,y},{x,y:y+40},{x:x+10,y:y+40},{x:x+10,y}]}}
 else if(place==='tower'){let x=470+(i%5)*64,y=568+Math.floor(i/5)*78;path=[{x,y},{x:x+32,y},{x:x+32,y:y+28},{x,y:y+28}]}
 else if(place==='station'){let x=455+(i%5)*65,y=510+Math.floor(i/5)*68;path=[{x,y},{x:x+36,y},{x:x+36,y:y+26},{x,y:y+26}]}
 else if(place==='farm'){let x=i<3?420:690,y=565+(i%3)*62;path=[{x,y},{x:x+22,y},{x:x+22,y:y+20},{x,y:y+20}]}
 else {let x=130+i*68,y=192+(i%2)*16;path=[{x,y},{x:x+20,y},{x:x+20,y:y+10},{x,y:y+10}]}
 const at=Math.floor(rand(i+place.length,23)*path.length),fraction=.15+rand(i+place.length,41)*.7,start={x:path[at].x+(path[(at+1)%path.length].x-path[at].x)*fraction,y:path[at].y+(path[(at+1)%path.length].y-path[at].y)*fraction};list.push({id:place+'_'+i,place,name:role,path,index:(at+1)%path.length,x:start.x,y:start.y,dir:0,step:0,speed:12+i%5*3,pause:i%4,activity:i%3,color:residentColors[i%residentColors.length]})
 }return list}
function activeResidents(){let key=residentPlace();return residentsByPlace[key]??=makeResidents(key)}
function tickResidents(dt){if(mini)return;for(let n of activeResidents()){if(n.pause>0){n.pause=Math.max(0,n.pause-dt);continue}let goal=n.path[n.index],dx=goal.x-n.x,dy=goal.y-n.y,dist=Math.hypot(dx,dy),step=dt*n.speed;
 if(dist<step+1){n.index=(n.index+1)%n.path.length;n.pause=1+(n.activity+(n.index%2))*1.2;continue}
 let x=n.x+dx/dist*step,y=n.y+dy/dist*step;if(canMove(x,y)){n.x=x;n.y=y;n.step+=dt*9;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0)}else{n.index=(n.index+1)%n.path.length;n.pause=.8}
 }}
function closeResident(){if(mini)return null;let near=null,dist=30;for(const n of activeResidents()){let d=Math.hypot(n.x-p.x,n.y-p.y);if(d<dist){dist=d;near=n}}return near}
function residentTalk(n){let lines={town:['我刚从杂货铺回来，种子柜里四种种子都有。你要下地，先带好种子。','这会儿街上热闹。你摆摊的话，价钱实在、货又齐，街坊才爱来。','一会儿去河边走走。逛完老街，吹吹河风，正好。','今天出来买菜，顺带看看街坊。你也住这附近？'],tower:['我吃过饭就来塔边走走，跟街坊聊几句。','来看这座老塔，站远一点，才能把七层看全。','大人散步，孩子玩耍，这里也有平常人的日子。'],station:['刚下车，家里人已经在广场等着了。','行李带好了，接下来就回家。先在这儿等一下家人。','我在等人。出站的人一拨接一拨，别光顾着看站房。'],farm:['种子带够了吗？播种以前，先把地翻好。','白菜长得快，小麦、玉米、大豆又是不同的收成。','忙累了就去小棚歇会儿，收下来的粮食还能拿去老街摆摊。']};let pool=lines[n.place]||['进来坐会儿，街坊们都在。你慢慢挑，我不着急。','来歇歇脚，顺便跟掌柜说说话。'];let visits=s.flags.residentChats||0;s.flags.residentChats=visits+1;save();panel(n.name,n.pause>0?'歇一会儿，聊两句。':'哎，碰上你啦。',pool[(n.activity+n.index)%pool.length],[['聊完继续逛',()=>{n.pause=2}],['问问附近能做什么',()=>panel(n.name,'逛逛、干活，都有去处。','种子在杂货铺和田边小棚买。下地翻土、播种、浇水；收成可去老街自己的摊位卖。\n\n点“地点”可以去不同街区，点任务纸条“带我过去”可以自动带路。')]])}
function drawResidents(){let list=activeResidents();for(const n of [...list].sort((a,b)=>a.y-b.y)){person(n.x,n.y,n.color,n.pause>0?0:n.step,n.dir);if(n.name.includes('旅客')||n.name.includes('乘客')){R(n.x+7,n.y-5,6,8,'#6a6556');R(n.x+8,n.y-8,1,4,'#625e50')}if(n.name.includes('提篮')||n.name.includes('收菜')||n.name.includes('背篓')){R(n.x+6,n.y-6,8,7,'#b9a46c');R(n.x+7,n.y-8,6,2,'#796e4f')}if(n.pause>0&&Math.hypot(n.x-p.x,n.y-p.y)<105&&Math.floor(t+n.x)%8<3)txt(n.place==='farm'?'忙一会儿':n.activity===0?'歇歇脚':n.activity===1?'慢慢逛':'等个人',n.x,n.y-28,'#f5e8bf',8)}let n=closeResident();if(n){R(n.x-28,n.y+9,56,12,'#294d3edd');txt(n.name,n.x,n.y+18,'#ffe2a3',8)}person(p.x,p.y,'#c47752',p.step,p.dir)}
const populatedWorld=worldDraw,populatedIndoor=indoorDraw,populatedUpdate=update,populatedDetect=detect,populatedInteract=interact,populatedClick=c.onclick;
worldDraw=function(){populatedWorld();if(!mini)drawResidents()};indoorDraw=function(){populatedIndoor();drawResidents()};
update=function(dt){populatedUpdate(dt);tickResidents(dt)};
detect=function(){populatedDetect();let n=closeResident();if(n)$('#interact').textContent='和街坊聊聊 E'};
interact=function(){if(!$('#panel').open){let n=closeResident();if(n){stopWalk();residentTalk(n);return}}populatedInteract()};$('#interact').onclick=interact;
c.onclick=e=>{if(!mini&&!$('#panel').open){let b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*viewW,y=(e.clientY-b.top)/b.height*viewH;if(room){x-=(viewW-480)/2;y-=(viewH-300)/2}else{x+=cam.x;y+=cam.y}let n=activeResidents().find(n=>Math.hypot(n.x-x,n.y-y)<15);if(n){n.pause=8;planWalk(n.x,n.y+18,()=>residentTalk(n));return}}populatedClick(e)};
