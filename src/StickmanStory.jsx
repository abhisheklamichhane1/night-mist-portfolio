import React,{useEffect,useRef,useState} from 'react';

const chapters=[
 {name:'THE FIRST HORIZON',place:'POKHARA · NEPAL',line:'Every big journey begins somewhere small. Follow the first dream beyond the mountains.',goal:'Reach the glowing gateway and collect the memories along the way.',sky:['#142b45','#5d7890'],accent:'#f5cf83',platforms:[[0,365,900,55],[170,300,125,15],[365,245,120,15],[565,300,135,15]],stars:[[220,260],[410,205],[625,260]],land:'mountains'},
 {name:'BUILDING THE DREAM',place:'THE LONG ROAD · STUDY & CODE',line:'New country, new skills, late nights and lines of code. One small step becomes a new possibility.',goal:'Cross the city rooftops. Keep moving, keep learning.',sky:['#171b3d','#544b79'],accent:'#b6a8ff',platforms:[[0,365,900,55],[130,305,120,15],[315,250,130,15],[515,295,125,15],[700,230,110,15]],stars:[[175,265],[365,210],[565,255],[745,190]],land:'city'},
 {name:'A NEW CHAPTER',place:'TASMANIA · AUSTRALIA',line:'A different horizon, meaningful work and a future still being written. The journey is the achievement.',goal:'Reach the summit. Your next chapter is yours to write.',sky:['#102c32','#527c78'],accent:'#d8e7b4',platforms:[[0,365,900,55],[145,305,125,15],[350,255,120,15],[555,295,120,15],[735,230,110,15]],stars:[[190,265],[395,215],[600,255],[775,190]],land:'mountains'}
];
export default function StickmanStory(){
 const canvas=useRef(null),game=useRef(null),keys=useRef({}),raf=useRef(0),last=useRef(0);
 const [chapter,setChapter]=useState(0),[score,setScore]=useState(0),[started,setStarted]=useState(false),[complete,setComplete]=useState(false),[hint,setHint]=useState('READY WHEN YOU ARE');
 const [mobile,setMobile]=useState(false);
 const reset=()=>{game.current={x:55,y:315,vx:0,vy:0,onGround:false,stars:chapters[chapter].stars.map(([x,y])=>({x,y,got:false})),frame:0,dead:false};setStarted(true);setComplete(false);setHint(chapters[chapter].goal);};
 useEffect(()=>{const down=e=>{if(['ArrowLeft','ArrowRight','ArrowUp',' ','a','d','w','A','D','W'].includes(e.key)){e.preventDefault();keys.current[e.key.toLowerCase()===' '||e.key==='ArrowUp'?'jump':e.key.toLowerCase()]=true;}};const up=e=>{keys.current[e.key.toLowerCase()===' '||e.key==='ArrowUp'?'jump':e.key.toLowerCase()]=false;};window.addEventListener('keydown',down);window.addEventListener('keyup',up);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);};},[]);
 useEffect(()=>{const el=canvas.current;if(!el)return;const ctx=el.getContext('2d');let alive=true;
 const draw=(t)=>{if(!alive)return;const dt=Math.min((t-last.current||16)/16.67,2);last.current=t;const c=chapters[chapter];ctx.clearRect(0,0,900,420);const bg=ctx.createLinearGradient(0,0,0,420);bg.addColorStop(0,c.sky[0]);bg.addColorStop(1,c.sky[1]);ctx.fillStyle=bg;ctx.fillRect(0,0,900,420);
 for(let i=0;i<65;i++){const x=(i*137+40)%900,y=(i*71+25)%245;ctx.globalAlpha=.25+((i%4)*.12);ctx.fillStyle='#fff';ctx.fillRect(x,y,2,2);}ctx.globalAlpha=1;
 if(c.land==='mountains'){for(let i=0;i<5;i++){ctx.fillStyle=i%2?'#29485c':'#203e50';ctx.beginPath();ctx.moveTo(i*230-80,365);ctx.lineTo(i*230+65,110+(i%2)*45);ctx.lineTo(i*230+210,365);ctx.fill();ctx.fillStyle='#e5e8e0';ctx.beginPath();ctx.moveTo(i*230+30,170+(i%2)*45);ctx.lineTo(i*230+65,110+(i%2)*45);ctx.lineTo(i*230+100,170+(i%2)*45);ctx.fill();}}else{for(let i=0;i<12;i++){const x=i*82;const h=100+(i*47)%130;ctx.fillStyle='#252b50';ctx.fillRect(x,365-h,55,h);ctx.fillStyle='#a9a1d0';for(let w=0;w<3;w++)for(let q=0;q<4;q++)ctx.fillRect(x+10+w*13,380-h+q*22,4,6);}}
 c.platforms.forEach(([x,y,w,h],i)=>{ctx.fillStyle=i?'#536d79':'#263f4b';ctx.fillRect(x,y,w,h);ctx.fillStyle=c.accent;ctx.fillRect(x,y,w,3);});
 c.stars.forEach(([x,y])=>{ctx.fillStyle=c.accent;ctx.shadowBlur=16;ctx.shadowColor=c.accent;ctx.beginPath();ctx.arc(x,y+Math.sin(t*.003+x)*5,7,0,Math.PI*2);ctx.fill();});ctx.shadowBlur=0;
 // exit portal
 ctx.strokeStyle=c.accent;ctx.lineWidth=5;ctx.shadowBlur=22;ctx.shadowColor=c.accent;ctx.beginPath();ctx.ellipse(850,315,22,48,0,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;
 const g=game.current;if(g&&started&&!complete){g.frame+=dt;const k=keys.current;const left=k.a||k.arrowleft,right=k.d||k.arrowright,jump=k.jump||k.w;
 g.vx=(right?3.8:0)-(left?3.8:0);g.x=Math.max(10,Math.min(870,g.x+g.vx*dt));if(jump&&g.onGround){g.vy=-10.8;g.onGround=false;}g.vy=Math.min(12,g.vy+.48*dt);const oldY=g.y;g.y+=g.vy*dt;g.onGround=false;
 c.platforms.forEach(([x,y,w,h])=>{if(g.x+12>x&&g.x-12<x+w&&oldY+23<=y&&g.y+23>=y&&g.vy>=0){g.y=y-23;g.vy=0;g.onGround=true;}});
 if(g.y>440){g.x=55;g.y=315;g.vy=0;setHint('A setback is only a pause. Try that jump again.');}
 g.stars.forEach(s=>{if(!s.got&&Math.hypot(g.x-s.x,g.y-s.y)<26){s.got=true;setScore(v=>v+1);}});
 if(g.x>825&&g.y>245){if(chapter<2){setStarted(false);setChapter(v=>v+1);setHint('CHAPTER COMPLETE · KEEP GOING');}else{setComplete(true);setStarted(false);setHint('YOU MADE IT. THE STORY CONTINUES.');}}
 // stick figure
 ctx.save();ctx.translate(g.x,g.y+Math.sin(g.frame*.35)*1.2);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.lineCap='round';ctx.shadowBlur=10;ctx.shadowColor='#fff';ctx.beginPath();ctx.arc(0,-16,8,0,Math.PI*2);ctx.moveTo(0,-8);ctx.lineTo(0,10);ctx.moveTo(0,-2);ctx.lineTo(-12,5+Math.sin(g.frame*.3)*4);ctx.moveTo(0,-2);ctx.lineTo(12,5-Math.sin(g.frame*.3)*4);ctx.moveTo(0,10);ctx.lineTo(-9,22);ctx.moveTo(0,10);ctx.lineTo(9,22);ctx.stroke();ctx.restore();
 g.stars.forEach(s=>{if(!s.got){ctx.fillStyle=c.accent;ctx.font='22px sans-serif';ctx.fillText('✦',s.x-9,s.y+7);}});
 }
 ctx.fillStyle='#fff';ctx.font='11px monospace';ctx.fillText('MOVE  A / D OR ← / →     JUMP  SPACE / W / ↑',22,28);
 raf.current=requestAnimationFrame(draw);};raf.current=requestAnimationFrame(draw);return()=>{alive=false;cancelAnimationFrame(raf.current);};},[chapter,started,complete]);
 const hold=(key,on)=>{keys.current[key]=on;};
 return <div className="stick-story">
 <div className="stick-story-top"><div><span className="stick-kicker">AN ABBS ORIGINAL · A LIFE IN LITTLE LEVELS</span><h3>THE LONG WAY <em>FORWARD</em></h3><p>A stickman story inspired by the road from Pokhara to Tasmania.</p></div><div className="stick-progress"><b>CHAPTER {chapter+1} / 3</b><span>{score} / 11 memories</span></div></div>
 <div className="stick-chapter"><span>{chapters[chapter].place}</span><b>{chapters[chapter].name}</b><p>{chapters[chapter].line}</p></div>
 <div className="stick-canvas-wrap"><canvas ref={canvas} width="900" height="420" aria-label="Stickman platform game. Move left and right and jump across platforms."/>{(!started||complete)&&<div className="stick-overlay"><span>{complete?'THE NEXT CHAPTER IS YOURS':'A STORY OF COURAGE, CURIOSITY & KEEPING GOING'}</span><h4>{complete?'YOU MADE IT THIS FAR. KEEP WRITING.':chapters[chapter].name}</h4><p>{complete?'From the mountains of Pokhara to a new horizon in Tasmania — every step mattered.':chapters[chapter].line}</p><button className="game-action" onClick={()=>{if(complete){setChapter(0);setScore(0);}reset();}}>{complete?'Play the journey again ↻':'Start this chapter ↗'}</button></div>}</div>
 <div className="stick-controls"><div className="stick-key-guide"><b>KEYBOARD</b><span>← → / A D · MOVE</span><span>SPACE / W / ↑ · JUMP</span></div><div className="stick-mobile-pad"><button onPointerDown={()=>hold('a',true)} onPointerUp={()=>hold('a',false)} onPointerLeave={()=>hold('a',false)} aria-label="Move left">←</button><button onPointerDown={()=>hold('d',true)} onPointerUp={()=>hold('d',false)} onPointerLeave={()=>hold('d',false)} aria-label="Move right">→</button><button className="stick-jump" onPointerDown={()=>hold('jump',true)} onPointerUp={()=>hold('jump',false)} onPointerLeave={()=>hold('jump',false)} aria-label="Jump">JUMP ↑</button></div></div>
 <p className="stick-status" aria-live="polite">{hint}</p><div className="stick-story-footer"><span>POKHARA → THE LONG ROAD → TASMANIA</span><span>NO DOWNLOAD · PLAY IN YOUR BROWSER</span></div>
 </div>;
}
