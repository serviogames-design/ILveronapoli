(()=>{
  const key='napoli-entrance-v1';
  if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return;
  try{if(sessionStorage.getItem(key))return}catch{}
  const root=document.documentElement;
  const intro=document.createElement('div');
  intro.className='entrance';
  intro.setAttribute('aria-label','Entrada a Il Vero Napoli');
  intro.innerHTML='<div class="entrance-scene" aria-hidden="true"><img class="entrance-wall" src="assets/entrance-background.webp" alt="" fetchpriority="high"><img class="entrance-door" src="assets/entrance-door.webp" alt="" fetchpriority="high"></div><p class="entrance-title" role="status">Cargando tu experiencia…</p><button class="entrance-skip" type="button">Entrar <span aria-hidden="true">↗</span></button>';
  root.classList.add('entrance-active');
  document.body.prepend(intro);
  let finished=false,watchdog,animationTimer;
  const locked=[];
  function finish(){
    if(finished)return;finished=true;
    clearTimeout(watchdog);clearTimeout(animationTimer);
    const refocus=intro.contains(document.activeElement);
    root.classList.remove('entrance-active');
    locked.forEach(el=>el.inert=false);
    intro.remove();
    try{sessionStorage.setItem(key,'1')}catch{}
    if(refocus){const main=document.querySelector('main');if(main){main.tabIndex=-1;main.focus({preventScroll:true})}}
  }
  intro.querySelector('button').addEventListener('click',finish);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')finish()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()});
  window.addEventListener('pageshow',e=>{if(e.persisted)finish()});
  document.addEventListener('DOMContentLoaded',()=>{
    if(finished)return;
    document.querySelectorAll('body > :not(.entrance):not(script)').forEach(el=>{if(!el.inert){el.inert=true;locked.push(el)}});
  },{once:true});
  watchdog=setTimeout(finish,6500);
  Promise.all([...intro.querySelectorAll('img')].map(img=>img.decode())).then(()=>{
    if(finished)return;
    intro.classList.add('is-ready');
    animationTimer=setTimeout(finish,4500);
  }).catch(finish);
})();
