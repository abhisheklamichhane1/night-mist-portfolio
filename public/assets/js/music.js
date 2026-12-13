
(() => {
  const art=document.getElementById('music-art'), visualBtn=document.getElementById('visual-mode');
  const videoBtn=document.getElementById('video-mode'), form=document.getElementById('video-form');
  const urlInput=document.getElementById('video-url'), frame=document.getElementById('video-frame');
  const player=document.getElementById('video-player-wrap'), status=document.getElementById('music-status');
  const title=document.getElementById('music-mode-title'), description=document.getElementById('music-mode-description');
  const images=[
    './assets/images/hero3.jpeg',
    './assets/images/hero1.png',
    './assets/images/hero.png',
    './assets/images/hero4.PNG',
    './assets/images/lapy.jpg',
    './assets/images/contact1.png'
  ];
  let imageIndex=0, visualTimer=null;
  function setScene(index){
    imageIndex=(index+images.length)%images.length;
    art.style.backgroundImage=`url("${images[imageIndex]}")`;
    status.textContent=`AMBIENT SCENE ${String(imageIndex+1).padStart(2,'0')} / ${images.length} · VISUAL MODE`;
  }
  function startVisuals(){
    player.hidden=true;frame.innerHTML='';form.hidden=true;
    title.textContent='Let the visuals flow.';
    description.textContent='A rotating collection of images from the portfolio creates a calm visual backdrop while you explore.';
    setScene(imageIndex);
    clearInterval(visualTimer);visualTimer=setInterval(()=>setScene(imageIndex+1),6500);
    visualBtn.textContent='Visual mode active ✓';
    status.textContent='VISUAL MODE ACTIVE · SOUND OFF';
  }
  document.getElementById('visual-next')?.addEventListener('click',()=>{clearInterval(visualTimer);setScene(imageIndex+1);});
  visualBtn?.addEventListener('click',startVisuals);
  videoBtn?.addEventListener('click',()=>{
    clearInterval(visualTimer);form.hidden=false;player.hidden=true;frame.innerHTML='';
    title.textContent='Your video, your soundtrack.';
    description.textContent='Paste a YouTube link below to watch it here. Nothing starts until you load a video.';
    status.textContent='WAITING FOR A YOUTUBE LINK · NO AUTOPLAY';
    urlInput?.focus();
  });
  function getVideoId(value){
    try{
      const u=new URL(value);
      if(!['youtube.com','www.youtube.com','m.youtube.com','youtu.be','www.youtu.be','youtube-nocookie.com','www.youtube-nocookie.com'].includes(u.hostname))return null;
      if(u.hostname.includes('youtu.be'))return u.pathname.split('/').filter(Boolean)[0]||null;
      if(u.pathname==='/watch')return u.searchParams.get('v');
      const parts=u.pathname.split('/').filter(Boolean);
      if(['embed','shorts','live'].includes(parts[0]))return parts[1]||null;
      return null;
    }catch{return null;}
  }
  form?.addEventListener('submit',e=>{
    e.preventDefault();const id=getVideoId(urlInput.value.trim());
    if(!id||! /^[A-Za-z0-9_-]{6,20}$/.test(id)){status.textContent='PLEASE ENTER A VALID YOUTUBE VIDEO LINK.';return;}
    clearInterval(visualTimer);art.style.backgroundImage='none';player.hidden=false;form.hidden=true;
    frame.innerHTML='';
    const iframe=document.createElement('iframe');
    iframe.src=`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=0`;
    iframe.title='YouTube video player';iframe.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allowFullscreen=true;
    frame.appendChild(iframe);
    title.textContent='Video loaded.';
    description.textContent='Enjoy the video. Close it any time to return to ambient visuals.';
    status.textContent='VIDEO READY · PLAYBACK CONTROLLED BY YOU';
  });
  document.getElementById('close-video')?.addEventListener('click',()=>{player.hidden=true;frame.innerHTML='';startVisuals();});
  setScene(0);
})();
