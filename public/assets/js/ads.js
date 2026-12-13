
(() => {
  const config=window.PORTFOLIO_ADS;
  const frame=document.querySelector('.ad-frame');
  if(!config?.enabled||!config.client?.startsWith('ca-pub-')||config.client.includes('REPLACE')||!config.slot||config.slot.includes('REPLACE'))return;
  const script=document.createElement('script');
  script.async=true;script.crossOrigin='anonymous';
  script.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.client)}`;
  document.head.appendChild(script);
  frame.innerHTML='<span class="ad-label">ADVERTISEMENT</span><ins class="adsbygoogle" style="display:block;width:100%;min-height:90px" data-ad-client="'+config.client+'" data-ad-slot="'+config.slot+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
  script.addEventListener('load',()=>{try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){console.warn('AdSense could not load:',e);}});
})();
