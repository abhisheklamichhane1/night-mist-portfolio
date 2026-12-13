
(() => {
  const tabs=[...document.querySelectorAll('.game-tab')];
  tabs.forEach(tab=>tab.addEventListener('click',()=>{
    tabs.forEach(t=>{const active=t===tab;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});
    document.querySelectorAll('.game-panel').forEach(panel=>{panel.hidden=panel.id!==`game-${tab.dataset.game}`;});
  }));

  // Reflex Rush
  const arena=document.getElementById('reaction-arena'), start=document.getElementById('reaction-start'), result=document.getElementById('reaction-result');
  let timer=null, started=0, phase='idle', best=Number(localStorage.getItem('reflexBest')||0);
  const showBest=()=>result.textContent=`PERSONAL BEST: ${best?best+' MS':'—'}`;
  showBest();
  start?.addEventListener('click',()=>{
    clearTimeout(timer);phase='waiting';arena.classList.remove('go');arena.classList.add('waiting');
    arena.querySelector('h3').textContent='Wait for the signal…';arena.querySelector('p').textContent='Do not click too early.';
    start.hidden=true;result.textContent='GET READY';
    timer=setTimeout(()=>{phase='go';started=performance.now();arena.classList.remove('waiting');arena.classList.add('go');arena.querySelector('h3').textContent='TAP NOW!';arena.querySelector('p').textContent='Hit anywhere in this arena.';},1200+Math.random()*2600);
  });
  arena?.addEventListener('click',()=>{
    if(phase==='waiting'){clearTimeout(timer);phase='idle';arena.classList.remove('waiting');arena.querySelector('h3').textContent='Too early!';arena.querySelector('p').textContent='Wait until the arena turns lime, then tap.';start.hidden=false;result.textContent='FALSE START — TRY AGAIN';}
    else if(phase==='go'){const ms=Math.round(performance.now()-started);phase='idle';if(!best||ms<best){best=ms;localStorage.setItem('reflexBest',best);}arena.classList.remove('go');arena.querySelector('h3').textContent=`${ms} ms`;arena.querySelector('p').textContent=ms<220?'Lightning fast. You are seriously quick.':'Nice reaction. Can you beat that?';start.hidden=false;start.textContent='Play again ↗';showBest();}
  });

  // Memory Grid
  const grid=document.getElementById('memory-grid'), score=document.getElementById('memory-score'), memoryResult=document.getElementById('memory-result');
  const symbols=['✦','☻','◆','♟'];let deck=[],opened=[],moves=0,locked=false,matched=0;
  function setupMemory(){deck=[...symbols,...symbols].sort(()=>Math.random()-.5);opened=[];moves=0;matched=0;locked=false;score.textContent='MOVES: 0';memoryResult.textContent='MATCH THE PAIRS TO WIN.';grid.innerHTML='';
    deck.forEach((symbol,i)=>{const b=document.createElement('button');b.className='memory-tile';b.type='button';b.textContent='?';b.setAttribute('aria-label',`Hidden tile ${i+1}`);b.addEventListener('click',()=>flip(b,symbol));grid.appendChild(b);});}
  function flip(btn,symbol){if(locked||btn.classList.contains('revealed')||btn.classList.contains('matched'))return;btn.textContent=symbol;btn.classList.add('revealed');opened.push({btn,symbol});if(opened.length===2){moves++;score.textContent=`MOVES: ${moves}`;if(opened[0].symbol===opened[1].symbol){opened.forEach(x=>{x.btn.classList.remove('revealed');x.btn.classList.add('matched');});matched++;opened=[];if(matched===symbols.length)memoryResult.textContent=`YOU DID IT IN ${moves} MOVES. NICE MEMORY!`;}else{locked=true;setTimeout(()=>{opened.forEach(x=>{x.btn.textContent='?';x.btn.classList.remove('revealed');});opened=[];locked=false;},750);}}}
  document.getElementById('memory-reset')?.addEventListener('click',setupMemory);setupMemory();

  // Number Hacker
  const form=document.getElementById('guess-form'), input=document.getElementById('guess-input'), guessResult=document.getElementById('guess-result');
  let secret=1+Math.floor(Math.random()*100),attempts=0,done=false;
  function resetGuess(){secret=1+Math.floor(Math.random()*100);attempts=0;done=false;input.disabled=false;form.querySelector('button').disabled=false;input.value='';guessResult.textContent='10 ATTEMPTS. ONE SECRET NUMBER.';}
  form?.addEventListener('submit',e=>{e.preventDefault();const n=Number(input.value);if(!Number.isInteger(n)||n<1||n>100)return;attempts++;if(n===secret){guessResult.textContent=`ACCESS GRANTED — ${secret} IN ${attempts} ${attempts===1?'GUESS':'GUESSES'}!`;done=true;}else if(attempts>=10){guessResult.textContent=`LOCKED OUT — THE NUMBER WAS ${secret}.`;done=true;}else guessResult.textContent=`${n<secret?'TOO LOW':'TOO HIGH'} — ${10-attempts} ATTEMPTS LEFT.`;if(done){input.disabled=true;form.querySelector('button').disabled=true;}input.value='';});
  document.getElementById('guess-reset')?.addEventListener('click',resetGuess);
})();
