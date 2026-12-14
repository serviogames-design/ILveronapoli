(()=>{
  function showEntrance(){
    if(document.querySelector('.entrance'))return;
    const root=document.documentElement;
    if(!location.hash)window.scrollTo(0,0);
    const intro=document.createElement('div');
    intro.className='entrance';
    intro.setAttribute('aria-label','Entrada a Il Vero Napoli');
    intro.innerHTML='<div class="entrance-scene" aria-hidden="true"><div class="entrance-portal"><div class="entrance-page" inert></div></div><img class="entrance-wall" src="assets/entrance-background.webp" alt="" fetchpriority="high"><img class="entrance-door" src="assets/entrance-door.webp" alt="" fetchpriority="high"></div><p class="entrance-title" role="status">Cargando tu experiencia…</p><button class="entrance-skip" type="button">Entrar <span aria-hidden="true">↗</span></button>';
    root.classList.add('entrance-active');
    document.body.prepend(intro);
    let finished=false,watchdog,animationTimer;
    const locked=[];
    const onKey=e=>{if(e.key==='Escape')finish()};
    function finish(){
      if(finished)return;finished=true;
      clearTimeout(watchdog);clearTimeout(animationTimer);
      document.removeEventListener('keydown',onKey);
      window.removeEventListener('pagehide',finish);
      const refocus=intro.contains(document.activeElement);
      root.classList.remove('entrance-active');
      locked.forEach(el=>el.inert=false);
      intro.remove();
      if(refocus){const main=document.querySelector('main');if(main){main.tabIndex=-1;main.focus({preventScroll:true})}}
    }
    intro.querySelector('button').addEventListener('click',finish);
    document.addEventListener('keydown',onKey);
    window.addEventListener('pagehide',finish,{once:true});
    watchdog=setTimeout(finish,9000);
    const ready=new Promise(resolve=>{
      if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',resolve,{once:true});else resolve();
    });
    ready.then(async()=>{
      if(finished)return;
      const page=intro.querySelector('.entrance-page');
      const viewportWidth=innerWidth,viewportHeight=innerHeight;
      page.style.width=viewportWidth+'px';
      page.style.height=viewportHeight+'px';
      // Render the actual responsive hero behind the door, scaled with the scene.
      for(const selector of ['body > .header','main > .hero','body > .floating-wa']){
        const source=document.querySelector(selector);
        if(!source)continue;
        const copy=source.cloneNode(true);
        for(const el of [copy,...copy.querySelectorAll('[id]')])el.removeAttribute('id');
        page.append(copy);
      }
      document.querySelectorAll('body > :not(.entrance):not(script)').forEach(el=>{
        if(!el.inert){el.inert=true;locked.push(el)}
      });
      const scene=intro.querySelector('.entrance-scene');
      const doorWidth=scene.getBoundingClientRect().width*.14294;
      scene.style.setProperty('--page-scale',String(doorWidth/viewportWidth));
      scene.style.setProperty('--camera-zoom',String(viewportWidth/doorWidth));
      try{
        await Promise.all([...intro.querySelectorAll('img')].map(img=>img.decode()));
        if(finished)return;
        intro.classList.add('is-ready');
        animationTimer=setTimeout(finish,5050);
      }catch{finish()}
    });
  }
  showEntrance();
  window.addEventListener('pageshow',e=>{if(e.persisted)showEntrance()});
})();

