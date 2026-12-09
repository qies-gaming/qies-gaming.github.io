(function(){
  // language: English by default, Arabic when the browser/SDK says so or the player chose it
  var lang='en';
  try{var s=localStorage.getItem('batbout-lang');if(s==='ar'||s==='en')lang=s;else if(/^ar/i.test(navigator.language||''))lang='ar';localStorage.setItem('batbout-lang',lang)}catch(e){}
  // quality: fixed, crisp on any screen (no extra menu)
  window.__bbK=Math.min(2,Math.max(1.5,window.devicePixelRatio||1));
  var sdk=null,playing=false;
  function sdkCall(n){try{sdk&&sdk.game&&sdk.game[n]&&sdk.game[n]()}catch(e){}}
  function initSdk(){
  try{
    if(window.CrazyGames&&CrazyGames.SDK){
      CrazyGames.SDK.init().then(function(){
        sdk=CrazyGames.SDK;
        try{var l=(sdk.user&&sdk.user.systemInfo&&sdk.user.systemInfo.locale)||'';
          if(/^ar/i.test(l)&&!localStorage.getItem('qg-lang-user')){}}catch(e){}
        if(playing)sdkCall('gameplayStart');
      }).catch(function(){});
    }
  }catch(e){}
  }
  function dom(){
    var over=document.querySelector('.qg-over');
    var idle=!!over;
    document.body.classList.toggle('cg-idle',idle);
    if(!idle&&!playing){playing=true;sdkCall('gameplayStart')}
    if(idle&&playing){playing=false;sdkCall('gameplayStop')}
  }
  var tries=0,started=false;
  function boot(){
    var over=document.querySelector('.qg-over'),btn=document.querySelector('.qg-over ~ .qg-btn, .qg-over .qg-btn');
    // land in a run immediately: press the start button once the saved data is ready
    if(!started&&over){var b=document.querySelector('.qg-stage .qg-btn')||document.querySelector('.qg-btn');if(b){b.click();tries++}}
    else if(!over){started=true}
    if(started||tries>40)return;setTimeout(boot,150);
  }
  function hint(){
    var h=document.createElement('div');h.id='cg-hint';
    var touch='ontouchstart' in window||navigator.maxTouchPoints>0;
    var ar=lang==='ar';
    h.innerHTML=touch?(ar?'👆 المس الشاشة للقفز':'👆 Tap the screen to jump'):(ar?'<kbd>SPACE</kbd> <kbd>↑</kbd> أو اضغط للقفز':'<kbd>SPACE</kbd> <kbd>↑</kbd> or click to jump');
    h.setAttribute('dir',ar?'rtl':'ltr');
    document.body.appendChild(h);
    function gone(){h.classList.add('gone');setTimeout(function(){h.remove()},600);['keydown','pointerdown'].forEach(function(t){window.removeEventListener(t,gone,true)})}
    ['keydown','pointerdown'].forEach(function(t){window.addEventListener(t,function(e){if(e.type==='keydown'&&!(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'))return;setTimeout(gone,50)},true)});
    setTimeout(gone,12000);
  }
  window.addEventListener('DOMContentLoaded',function(){
    var sb=document.createElement('button');sb.id='cg-shopbtn';sb.type='button';sb.textContent=lang==='ar'?'🛍 الأشكال':'🛍 Skins & shop';
    sb.onclick=function(){document.body.classList.add('cg-shop')};
    var bk=document.createElement('button');bk.id='cg-back';bk.type='button';bk.textContent=lang==='ar'?'رجوع للعبة':'Back to game';
    bk.onclick=function(){document.body.classList.remove('cg-shop');var q=document.querySelector('.qg');if(q)q.scrollTop=0};
    document.body.appendChild(sb);document.body.appendChild(bk);
    setInterval(dom,200);boot();hint();initSdk();
  });
  // keep the page from scrolling/zooming while playing
  window.addEventListener('keydown',function(e){if(e.code==='Space'||e.code==='ArrowUp'||e.code==='ArrowDown')if(!document.body.classList.contains('cg-shop'))e.preventDefault()},{passive:false});
})();
