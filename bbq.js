(function(){try{var S=Storage.prototype.setItem;var l=localStorage.getItem('qg-lang')||localStorage.getItem('batbout-lang')||'ar';if(l==='en'||l==='ar')S.call(localStorage,'batbout-lang',l);Storage.prototype.setItem=function(k,v){if(k==='batbout-lang')S.call(this,'qg-lang',v);return S.apply(this,arguments)}}catch(e){}})();
(function(){
  var dpr=Math.min(3,Math.max(2,Math.ceil(window.devicePixelRatio||1)));
  var opts=[['SD',0.5],['HD',2],['HD+',Math.max(3,dpr)]];
  var saved=null;
  try{saved=localStorage.getItem('bb-quality2')}catch(e){}
  var cur=1;opts.forEach(function(o,i){if(o[0]===saved)cur=i});
  window.__bbK=opts[cur][1];
  function sdClass(){document.documentElement.className=document.documentElement.className.replace(/\bbbq-sd\b/g,'').trim()+(cur===0?' bbq-sd':'')}
  function mount(){
    if(document.getElementById('bbq'))return;
    var st=document.createElement('style');st.textContent='.bbq-sd canvas{image-rendering:pixelated!important;image-rendering:crisp-edges!important}.bbq-big canvas.qg-canvas{max-width:100vw!important;display:block;margin:0 auto}';document.head.appendChild(st);
    var box=document.createElement('div');box.id='bbq';box.setAttribute('dir','ltr');
    box.style.cssText='position:absolute;left:50%;top:3px;transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.92);border:2px solid #3b2418;border-radius:999px;padding:3px 6px;font:700 12px system-ui,sans-serif;color:#3b2418;box-shadow:0 2px 6px rgba(0,0,0,.2)';
    var ic=document.createElement('span');ic.textContent='\u{1F5BC}';box.appendChild(ic);
    var btns=[];
    var note=document.createElement('span');note.style.cssText='font-weight:700;font-size:11px;color:#1b7a3a;min-width:0;white-space:nowrap';
    opts.forEach(function(o,i){
      var b=document.createElement('button');b.type='button';b.textContent=o[0];
      b.style.cssText='border:0;border-radius:999px;padding:6px 9px;font:inherit;cursor:pointer;background:transparent;color:inherit;min-height:28px;touch-action:manipulation';
      var go=function(e){e.stopPropagation();e.preventDefault&&e.preventDefault();set(i);b.blur()};
      b.addEventListener('click',go);
      btns.push([b,i]);box.appendChild(b);
    });
    box.appendChild(note);
    function fit(){var cv=document.querySelector('canvas.qg-canvas');if(!cv)return;if(document.documentElement.className.indexOf('bbq-big')<0){cv.style.removeProperty('height');cv.style.removeProperty('width');return}var h=document.fullscreenElement?innerHeight-60:Math.min(screen.availHeight||800,900)-170;cv.style.setProperty('height',Math.max(300,h)+'px','important');cv.style.setProperty('width','auto','important')}
    window.addEventListener('resize',fit);
    var fb=document.createElement('button');fb.type='button';fb.textContent='\u26F6 \u062A\u0643\u0628\u064A\u0631';
    fb.style.cssText='border:0;border-left:2px solid #3b2418;border-radius:0 999px 999px 0;padding:6px 9px;font:inherit;cursor:pointer;background:transparent;color:inherit;min-height:28px;touch-action:manipulation';
    fb.addEventListener('click',function(e){e.stopPropagation();e.preventDefault&&e.preventDefault();var d=document.documentElement,on=d.className.indexOf('bbq-big')<0;
      d.className=d.className.replace(/\bbbq-big\b/g,'').trim()+(on?' bbq-big':'');fb.textContent=on?'\u2715':'\u26F6 \u062A\u0643\u0628\u064A\u0631';
      try{if(on){var p=d.requestFullscreen&&d.requestFullscreen();p&&p.catch&&p.catch(function(){})}else if(document.fullscreenElement){document.exitFullscreen()}}catch(x){}fb.blur();setTimeout(fit,200)});
    document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement){var d=document.documentElement;d.className=d.className.replace(/\bbbq-big\b/g,'').trim();fb.textContent='\u26F6 \u062A\u0643\u0628\u064A\u0631'}setTimeout(fit,200)});
    box.appendChild(fb);
    function set(i){
      cur=i;window.__bbK=opts[i][1];try{localStorage.setItem('bb-quality2',opts[i][0])}catch(e){}
      sdClass();paint();
      setTimeout(function(){var cv=document.querySelector('canvas.qg-canvas')||document.querySelector('canvas');note.textContent='\u2713 '+opts[i][0]+(cv?' '+cv.width+'px':'');},150);
    }
    function paint(){btns.forEach(function(p){var on=p[1]===cur;p[0].style.background=on?'#ffd400':'transparent';p[0].setAttribute('aria-pressed',on?'true':'false')})}
    sdClass();paint();document.body.style.paddingTop='38px';document.body.appendChild(box);
  }
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
