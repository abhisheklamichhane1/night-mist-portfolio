import React,{useCallback,useEffect,useRef,useState} from 'react';

const chapters=[
{name:'Fishtail School',place:'FISHTAIL SCHOOL · NEPAL',tag:'LEVEL 01 · THE SCHOOL YEARS',story:'The first level begins with a school bag, a bell and a thousand little possibilities. At Fishtail School, lessons, friendships and the familiar journey home helped shape the earliest version of the dream.',goal:'Collect the school-day stars and reach the school gate.',sky:['#f6bd78','#d77c70'],accent:'#ffe6a0',scene:'school',items:['School bag','Friendship star','Paper plane']},
{name:'The Way Home',place:'CHILDHOOD · FAMILY & HOME',tag:'LEVEL 02 · THE JOURNEY HOME',story:'The walk home was its own adventure: familiar roads, family voices, a doorway that meant you had arrived. Home is not just a place on a map; it is a feeling that travels with you.',goal:'Gather the family keepsakes and find the front door.',sky:['#647a9b','#263b61'],accent:'#ffe0a1',scene:'village',items:['Lunch tin','Warm lantern','Family photo']},
{name:'SOS Pokhara',place:'+2 · GRADES 11 & 12 · POKHARA',tag:'LEVEL 03 · A BIGGER HORIZON',story:'At SOS in Pokhara, classes 11 and 12 opened a wider horizon. New subjects, classmates, exams and choices made the future feel closer — and full of possibility.',goal:'Collect your learning tokens and reach the library.',sky:['#4c879c','#293e68'],accent:'#d7f0ff',scene:'pokhara',items:['Notebook','Exam star','Friendship badge']},
{name:'Informatics College',place:'BACHELOR OF IT · POKHARA',tag:'LEVEL 04 · THE FIRST LINE OF CODE',story:'At Informatics College, curiosity found a new language: Information Technology. Projects, assignments, debugging and those satisfying moments when the code finally worked turned learning into a craft.',goal:'Find the developer tools and activate the project portal.',sky:['#282a55','#554b86'],accent:'#cbbaff',scene:'digital',items:['Keyboard key','Code crystal','Debug lens']},
{name:'The Nepal IT Quest',place:'IT COMPANIES · NEPAL',tag:'LEVEL 05 · TEAMWORK & EXPERIENCE',story:'Different IT companies in Nepal brought new teams, practical challenges and professional lessons. Every project added experience: listening, communicating, testing, solving problems and learning from others.',goal:'Meet your teammates, collect experience badges and ship the build.',sky:['#284657','#23344c'],accent:'#a9f0d1',scene:'office',items:['Teamwork badge','Testing badge','Builder badge']},
{name:'Australia',place:'MASTER OF INFORMATION TECHNOLOGY · AUSTRALIA',tag:'LEVEL 06 · A LEAP ACROSS THE OCEAN',story:'A new country meant new routines and a fresh start. Completing a Master of Information Technology in Australia brought deeper learning, demanding projects and the courage to build a future far from familiar streets.',goal:'Cross the ocean platforms and collect your milestones.',sky:['#397a94','#183c62'],accent:'#c2efff',scene:'ocean',items:['Plane ticket','Master scroll','Project spark']},
{name:'The Builder’s Next Level',place:'TASMANIA · PORTFOLIO · THE OPEN DOOR',tag:'LEVEL 07 · THE STORY CONTINUES',story:'The story is still being written. While looking for the right software-development opportunity, Abhishek is building applications for himself, sharpening his skills and showing what he can make. The job search is not the ending — it is one more level. The next chapter is open.',goal:'Collect the final builder sparks and open the opportunity gate.',sky:['#376457','#172e3c'],accent:'#e3f5b6',scene:'tasmania',items:['Portfolio crystal','App blueprint','Opportunity key']}
];
const W=960,H=480,GROUND=425,WORLD=2200;
const npcLines={TARA:'Tara — your school friend: “Race you to the school gate! The best memories are made together.”',NIMA:'Nima — a family mentor: “Go explore the world. Carry kindness with you, wherever you go.”','MR. KIRAN':'Mr. Kiran — your teacher: “Stay curious. A good question can change your direction.”',PIXEL:'Pixel — your friendly robot: “Beep! Debugging is just detective work with snacks.”',ARIN:'Arin — your project partner: “Great teams make room for every voice. Let’s build something useful.”',ORION:'Orion — a guide from your future: “You made it this far. Imagine what you can build next.”'};
const cast=[
 {id:'hero',name:'ABHISHEK',role:'PLAYER',color:'#fff',x:70,y:350,speed:3.7,range:[20,2150],dir:1},
 {id:'tara',name:'TARA',role:'SCHOOL FRIEND',color:'#ffd2a4',x:290,y:390,speed:1.05,range:[230,540],dir:1},
 {id:'nima',name:'NIMA',role:'FAMILY MENTOR',color:'#ffbd91',x:600,y:390,speed:.55,range:[540,780],dir:-1},
 {id:'kiran',name:'MR. KIRAN',role:'TEACHER',color:'#a9dfff',x:890,y:390,speed:.72,range:[820,1080],dir:1},
 {id:'pixel',name:'PIXEL',role:'ROBOT COMPANION',color:'#c8b4ff',x:1190,y:390,speed:1.25,range:[1110,1390],dir:-1},
 {id:'arin',name:'ARIN',role:'PROJECT PARTNER',color:'#a9f0d1',x:1490,y:390,speed:.95,range:[1420,1700],dir:1},
 {id:'orion',name:'ORION',role:'FUTURE GUIDE',color:'#b9eaff',x:1810,y:390,speed:1.1,range:[1730,2020],dir:-1}
];
const platforms=[[0,425,480,55],[520,425,300,55],[870,425,330,55],[1250,425,320,55],[1620,425,580,55],[190,345,115,15],[385,290,115,15],[660,345,115,15],[950,300,130,15],[1160,350,120,15],[1390,290,120,15],[1580,340,125,15],[1810,285,130,15],[2030,340,110,15]];
function person(ctx,x,y,color,dir=1,frame=0,scale=1,label=''){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=4.5;ctx.lineCap='round';ctx.shadowColor=color;ctx.shadowBlur=9;
 const step=Math.sin(frame*.17)*5;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(0,-24,9,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(8,16,30,.72)';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,-24,9,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=color;ctx.lineWidth=4.5;ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(0,9);ctx.moveTo(0,-7);ctx.lineTo(-12,2+step*.2);ctx.moveTo(0,-7);ctx.lineTo(12,2-step*.2);ctx.moveTo(0,9);ctx.lineTo(-8+step,25);ctx.moveTo(0,9);ctx.lineTo(8-step,25);ctx.stroke();
 ctx.restore();if(label){ctx.save();ctx.font='bold 10px monospace';ctx.textAlign='center';ctx.fillStyle='rgba(7,14,28,.8)';ctx.fillRect(x-40,y-66,80,17);ctx.fillStyle=color;ctx.fillText(label,x,y-54);ctx.restore();}
}
function drawScene(ctx,ch,cam,frame){
 const grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,ch.sky[0]);grad.addColorStop(1,ch.sky[1]);ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
 for(let i=0;i<80;i++){const x=((i*173-cam*.18)%W+W)%W;ctx.globalAlpha=.2+(i%3)*.1;ctx.fillStyle='#fff';ctx.fillRect(x,(i*83)%260,2,2);}ctx.globalAlpha=1;
 if(['school','village','pokhara','tasmania'].includes(ch.scene)){
  for(let i=0;i<9;i++){let x=i*310-cam*.3;ctx.fillStyle=['#314c62','#3d6170','#54727b'][i%3];ctx.beginPath();ctx.moveTo(x-80,425);ctx.lineTo(x+90,125+(i%2)*40);ctx.lineTo(x+270,425);ctx.fill();}
  if(ch.scene==='school'||ch.scene==='village'||ch.scene==='pokhara'){for(let i=0;i<9;i++){let x=i*280-cam*.55+60;ctx.fillStyle=i%2?'#e6a77a':'#cf8d76';ctx.fillRect(x,320,92,105);ctx.fillStyle='#5b465b';ctx.beginPath();ctx.moveTo(x-12,323);ctx.lineTo(x+46,274);ctx.lineTo(x+104,323);ctx.fill();ctx.fillStyle='#ffe0a1';ctx.fillRect(x+38,365,20,60);}}
  if(ch.scene==='tasmania'){ctx.fillStyle='#1c4b4b';ctx.fillRect(0,390,W,90);for(let i=0;i<6;i++){ctx.fillStyle='#264e49';ctx.beginPath();ctx.moveTo(i*190,390);ctx.lineTo(i*190+45,260+(i%3)*30);ctx.lineTo(i*190+90,390);ctx.fill();}}
 } else if(ch.scene==='digital'||ch.scene==='office'){
  for(let i=0;i<15;i++){let x=i*100-cam*.45,h=130+(i*47)%170;ctx.fillStyle=i%2?'#292d59':'#353c70';ctx.fillRect(x,425-h,78,h);ctx.fillStyle=ch.accent;for(let j=0;j<3;j++)for(let k=0;k<4;k++){ctx.globalAlpha=.18+.18*Math.sin(frame*.025+i+j+k);ctx.fillRect(x+12+j*19,425-h+22+k*29,6,9);}}ctx.globalAlpha=1;
 }else if(ch.scene==='ocean'){ctx.fillStyle='rgba(215,245,255,.75)';ctx.beginPath();ctx.arc(780,115,48,0,Math.PI*2);ctx.fill();for(let i=0;i<7;i++){ctx.strokeStyle='rgba(180,235,255,.22)';ctx.beginPath();ctx.moveTo(0,260+i*28+Math.sin(frame*.025+i)*6);ctx.bezierCurveTo(250,220+i*28,620,300+i*28,960,245+i*28);ctx.stroke();}}
 // foreground layers
 ctx.fillStyle='rgba(7,17,29,.28)';ctx.fillRect(0,425,W,55);
 // Atmospheric cloud bands and soft horizon light.
 for(let i=0;i<6;i++){const x=((i*230-cam*.12)%1180+1180)%1180-100;ctx.globalAlpha=.09;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x,80+(i%3)*43,70,13,0,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
}
function freshGame(chapter){
 return {x:65,y:370,vx:0,vy:0,ground:false,face:1,frame:0,camera:0,score:0,lives:3,got:[],particles:[],coins:[],characters:cast.slice(1).map(c=>({...c,y:390,frame:Math.random()*10})),bugs:[{x:470,y:399,dir:1,alive:true},{x:1080,y:399,dir:-1,alive:true},{x:1740,y:399,dir:1,alive:true}],moving:{x:760,y:245,dir:1},checkpoint:65,chapter};
}
export default function StickmanStory(){
 const canvas=useRef(null),g=useRef(freshGame(0)),keys=useRef({}),raf=useRef(0),last=useRef(0),jumpLatch=useRef(false);
 const [chapter,setChapter]=useState(0),[started,setStarted]=useState(false),[done,setDone]=useState(false),[unlocked,setUnlocked]=useState([0]),[hud,setHud]=useState({score:0,lives:3,got:0}),[message,setMessage]=useState('Choose a level and start your adventure.'),[activeChar,setActiveChar]=useState('ABHISHEK'),[dialogue,setDialogue]=useState(''),[sound,setSound]=useState(false);
 const ch=chapters[chapter];
 const start=()=>{g.current=freshGame(chapter);setHud({score:0,lives:3,got:0});setStarted(true);setDone(false);setDialogue('');setMessage(ch.goal);};
 const selectLevel=i=>{if(!unlocked.includes(i))return;setChapter(i);g.current=freshGame(i);setStarted(false);setDone(false);setDialogue('');setMessage(chapters[i].goal);};
 const move=(key,on)=>{keys.current[key]=on;};
 useEffect(()=>{const down=e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup',' ','a','d','w','e'].includes(k)){e.preventDefault();keys.current[k===' '?'jump':k]=true;}};const up=e=>{const k=e.key.toLowerCase();keys.current[k===' '?'jump':k]=false;};window.addEventListener('keydown',down);window.addEventListener('keyup',up);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);};},[]);
 useEffect(()=>{const el=canvas.current;if(!el)return;const ctx=el.getContext('2d',{alpha:false});let alive=true;
 const loop=t=>{if(!alive)return;const dt=Math.min((t-(last.current||t))/16.67,1.8);last.current=t;const game=g.current,chapterData=chapters[game.chapter];game.frame+=dt;const cam=game.camera;
 drawScene(ctx,chapterData,cam,game.frame);
 // Soft atmospheric lighting and distant parallax glows.
 const glow=ctx.createRadialGradient(760-cam*.08,105,8,760-cam*.08,105,310);glow.addColorStop(0,'rgba(255,255,255,.19)');glow.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
 // platforms + moving platform
 ctx.save();platforms.forEach(([x,y,w,h],i)=>{let sx=x-cam;if(sx+w<0||sx>W)return;ctx.fillStyle=i===0||i===4?'#25364a':'#26314c';ctx.fillRect(sx,y,w,h);ctx.fillStyle=chapterData.accent;ctx.globalAlpha=.8;ctx.fillRect(sx,y,w,4);ctx.globalAlpha=1;});game.moving.x+=game.moving.dir*.8*dt;if(game.moving.x>1000||game.moving.x<730)game.moving.dir*=-1;ctx.fillStyle='#8be2d0';ctx.shadowColor='#8be2d0';ctx.shadowBlur=14;ctx.fillRect(game.moving.x-cam,game.moving.y,110,13);ctx.restore();
 // world decorations and gate
 const gateX=2125-cam;ctx.save();ctx.strokeStyle=chapterData.accent;ctx.lineWidth=7;ctx.shadowColor=chapterData.accent;ctx.shadowBlur=18;ctx.beginPath();ctx.ellipse(gateX,385,26,48,0,0,Math.PI*2);ctx.stroke();ctx.restore();ctx.fillStyle='#fff';ctx.font='bold 10px monospace';ctx.fillText('NEXT LEVEL',gateX-34,325);
 if(started&&!done){
  const left=keys.current.a||keys.current.arrowleft,right=keys.current.d||keys.current.arrowright,jump=keys.current.jump||keys.current.w||keys.current.arrowup;
  game.vx=(right?4.1:0)-(left?4.1:0);if(game.vx)game.face=Math.sign(game.vx);game.x=Math.max(10,Math.min(WORLD-25,game.x+game.vx*dt));
  if(jump&&!jumpLatch.current&&game.ground){game.vy=-12.2;game.ground=false;}jumpLatch.current=jump;
  const oldY=game.y;game.vy=Math.min(14,game.vy+.55*dt);game.y+=game.vy*dt;game.ground=false;
  const solids=platforms.concat([[game.moving.x,game.moving.y,110,13]]);
  solids.forEach(([x,y,w,h])=>{if(game.x+13>x&&game.x-13<x+w&&oldY+26<=y&&game.y+26>=y&&game.vy>=0){game.y=y-26;game.vy=0;game.ground=true;}});
  if(game.y>H+80){game.lives--;game.x=game.checkpoint;game.y=350;game.vy=0;if(game.lives<=0){game.lives=3;game.x=65;game.score=Math.max(0,game.score-30);}setHud(v=>({...v,lives:game.lives}));}
  game.camera=Math.max(0,Math.min(WORLD-W,game.x-300));
  // Each story character patrols until their one-time conversation is complete.
  game.characters.forEach(n=>{if(n.talked)return;n.frame+=dt*n.speed*2;const near=Math.abs(game.x-n.x)<115;if(near){n.x+=Math.sign(game.x-n.x)*.55*dt;n.dir=Math.sign(game.x-n.x)||n.dir;}else{n.x+=n.dir*n.speed*dt;if(n.x<n.range[0]||n.x>n.range[1])n.dir*=-1;}});
  game.bugs.forEach(b=>{if(!b.alive)return;b.x+=b.dir*1.25*dt;if(b.x<330||b.x>2000)b.dir*=-1;if(Math.abs(game.x-b.x)<27&&Math.abs(game.y-b.y)<36){if(game.vy>1&&game.y<b.y){b.alive=false;game.vy=-7;game.score+=50;setMessage('NICE STOMP! GLITCH BUG DEFEATED · +50');}else{game.lives--;game.x=Math.max(game.checkpoint,game.x-100);game.vy=-5;setHud(v=>({...v,lives:game.lives}));setMessage('OOPS! WATCH OUT FOR THE GLITCH BUGS.');}}});
  // collectible memory stars
  const positions=[230,430,690,990,1190,1430,1640,1850,2040];positions.forEach((x,i)=>{const y=[315,255,315,265,315,255,305,250,305][i];if(game.got.includes(i))return;const sx=x-game.camera;ctx.save();ctx.translate(sx,y+Math.sin(game.frame*.08+i)*5);ctx.rotate(game.frame*.025);ctx.fillStyle=chapterData.accent;ctx.shadowColor=chapterData.accent;ctx.shadowBlur=18;ctx.beginPath();for(let p=0;p<10;p++){const r=p%2?6:14,a=-Math.PI/2+p*Math.PI/5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.restore();if(Math.hypot(game.x-x,game.y-8-y)<32){game.got.push(i);game.score+=100;for(let q=0;q<18;q++){const a=Math.random()*Math.PI*2,v=1+Math.random()*3;game.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:28,color:chapterData.accent});}setHud(v=>({...v,score:game.score,got:game.got.length}));setMessage('MEMORY STAR COLLECTED · +100');}});
  // Animated sparkle particles reward each collectible and interaction.
  game.particles=game.particles.filter(p=>p.life>0);game.particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.035*dt;p.life-=dt;ctx.globalAlpha=Math.max(0,p.life/28);ctx.fillStyle=p.color;ctx.shadowColor=p.color;ctx.shadowBlur=12;ctx.beginPath();ctx.arc(p.x-game.camera,p.y,2.5,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;ctx.shadowBlur=0;
  // Talk to each NPC once. Their introduction explains their role, then they leave the level.
  game.characters.forEach(n=>{if(n.talked)return;const sx=n.x-game.camera;if(sx<-50||sx>W+50)return;person(ctx,sx,n.y,n.color,n.dir,n.frame,.95,n.name);if(Math.abs(game.x-n.x)<52&&Math.abs(game.y-n.y)<65){ctx.fillStyle='#fff';ctx.font='10px monospace';ctx.fillText('PRESS E TO TALK',sx-48,n.y-82);if(keys.current.e){keys.current.e=false;const lines={TARA:'Tara — your school friend: “Race you to the school gate! The best memories are made together.”',NIMA:'Nima — a family mentor: “Go explore the world. Carry kindness with you, wherever you go.”','MR. KIRAN':'Mr. Kiran — your teacher: “Stay curious. A good question can change your direction.”',PIXEL:'Pixel — your friendly robot: “Beep! Debugging is just detective work with snacks.”',ARIN:'Arin — your project partner: “Great teams make room for every voice. Let’s build something useful.”',ORION:'Orion — a guide from your future: “You made it this far. Imagine what you can build next.”'};n.talked=true;setDialogue(lines[n.name]||'Keep moving — your next adventure is ahead.');}}});
  // playful roaming glitch bots
  game.bugs.forEach(b=>{if(!b.alive)return;const sx=b.x-game.camera;if(sx<-40||sx>W+40)return;ctx.fillStyle='#ff8e9b';ctx.shadowColor='#ff607e';ctx.shadowBlur=10;ctx.beginPath();ctx.roundRect(sx-13,GROUND-27,26,22,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#17233a';ctx.fillRect(sx-7,GROUND-21,4,4);ctx.fillRect(sx+4,GROUND-21,4,4);ctx.strokeStyle='#ffb5bf';ctx.beginPath();ctx.moveTo(sx-7,GROUND-5);ctx.lineTo(sx-12,GROUND+1);ctx.moveTo(sx+7,GROUND-5);ctx.lineTo(sx+12,GROUND+1);ctx.stroke();});
  // Main character
  person(ctx,game.x-game.camera,game.y,'#ffffff',game.face,game.frame,1.12,'ABHISHEK');
  if(game.got.length>=3&&game.x>2080){setStarted(false);setDone(true);setUnlocked(prev=>prev.includes(Math.min(chapter+1,chapters.length-1))?prev:[...prev,chapter+1]);setMessage('LEVEL COMPLETE! YOU UNLOCKED THE NEXT PART OF YOUR STORY.');}
 }
 // HUD canvas overlay
 ctx.fillStyle='rgba(7,13,28,.55)';ctx.fillRect(14,12,250,42);ctx.fillStyle='#fff';ctx.font='bold 12px monospace';ctx.fillText('★ '+(game.score||0)+'     ♥ '+(game.lives||3)+'     ✦ '+(game.got?.length||0)+'/3',26,38);
 ctx.fillStyle='rgba(255,255,255,.75)';ctx.font='10px monospace';ctx.fillText(chapterData.place, W-330,30);
 if(started&&!done&&!document.hidden)raf.current=requestAnimationFrame(loop);
 };const schedule=()=>{if(alive&&started&&!done&&!document.hidden)raf.current=requestAnimationFrame(loop);};const onVisibility=()=>{if(!document.hidden&&started&&!done){last.current=0;schedule();}};document.addEventListener('visibilitychange',onVisibility);raf.current=requestAnimationFrame(loop);return()=>{alive=false;document.removeEventListener('visibilitychange',onVisibility);cancelAnimationFrame(raf.current);};},[chapter,started,done]);
 const switchCharacter=name=>{setActiveChar(name);setMessage(name==='ABHISHEK'?'You are controlling Abhishek.':'Meet '+name+' in the world and press E to hear their story.');};
 return <section className="stick-story stick-mario">
  <header className="mario-header"><div><span className="mario-eyebrow">AN ORIGINAL PLATFORM ADVENTURE · YOUR STORY, PLAYABLE</span><h3>THE LONG WAY <em>FORWARD</em></h3><p>Run, double-step across platforms, dodge glitch bots, collect memory stars and meet your adventure crew.</p></div><div className="mario-stats"><b>LEVEL {String(chapter+1).padStart(2,'0')} / 07</b><span>★ {hud.score} points</span><span>♥ {hud.lives} lives</span><span>✦ {hud.got} memories</span></div></header>
  <nav className="mario-levels" aria-label="Story levels">{chapters.map((item,i)=><button key={item.name} disabled={!unlocked.includes(i)} className={chapter===i?'current':unlocked.includes(i)?'open':'locked'} onClick={()=>selectLevel(i)}><b>0{i+1}</b><span>{item.name}</span>{!unlocked.includes(i)&&<small>LOCKED</small>}</button>)}</nav>
  <div className="mario-story-card"><small>{ch.tag} · {ch.place}</small><h4>{ch.name}</h4><p>{ch.story}</p><b>MISSION: {ch.goal}</b></div>
  <div className="mario-cast"><span className="cast-title">YOUR ADVENTURE CREW</span>{[{name:'ABHISHEK',color:'#fff'},...cast.slice(1).map(x=>({name:x.name,color:x.color}))].map(x=><button key={x.name} className={activeChar===x.name?'selected':''} onClick={()=>switchCharacter(x.name)}><i style={{background:x.color}}/>{x.name}</button>)}</div>
  <div className="mario-stage"><canvas ref={canvas} width={W} height={H} aria-label="Mario-style side-scrolling platform game with moving characters and collectible memories"/>{(!started||done)&&<div className="mario-start-screen"><span>{done?'LEVEL CLEAR · STORY PROGRESS SAVED':ch.tag}</span><h4>{done?'YOU DID IT!':ch.name}</h4><p>{done?'The next chapter is waiting. Keep going — this story is still being written.':ch.story}</p><button onClick={start}>{done?'PLAY NEXT LEVEL →':'START ADVENTURE ▶'}</button></div>}</div>
  <div className="mario-dialogue" aria-live="polite"><span>✦ STORY MOMENT</span><p>{dialogue||message}</p><small>Every character has a one-time conversation and then disappears from the world.</small></div>
  <div className="mario-controls"><div><b>KEYBOARD CONTROLS</b><span>← → or A / D · RUN</span><span>SPACE / W / ↑ · JUMP</span><span>E · TALK TO CHARACTERS</span></div><div className="mario-touch"><button onPointerDown={()=>move('a',true)} onPointerUp={()=>move('a',false)} onPointerLeave={()=>move('a',false)}>◀</button><button onPointerDown={()=>move('d',true)} onPointerUp={()=>move('d',false)} onPointerLeave={()=>move('d',false)}>▶</button><button className="jump" onPointerDown={()=>move('jump',true)} onPointerUp={()=>move('jump',false)} onPointerLeave={()=>move('jump',false)}>JUMP ⤴</button><button onClick={()=>{keys.current.e=true}}>TALK</button></div></div>
  <footer className="mario-footer"><span>FISHTAIL → HOME → SOS POKHARA → INFORMATICS → NEPAL IT → AUSTRALIA → TASMANIA</span><b>THE NEXT CHAPTER IS YOURS.</b></footer>
 </section>;
}
