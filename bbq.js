(function(){try{var S=Storage.prototype.setItem;var l=localStorage.getItem('qg-lang')||localStorage.getItem('batbout-lang')||'ar';if(l==='en'||l==='ar')S.call(localStorage,'batbout-lang',l);Storage.prototype.setItem=function(k,v){if(k==='batbout-lang')S.call(this,'qg-lang',v);return S.apply(this,arguments)}}catch(e){}})();
(function(){
  var dpr=Math.min(3,Math.max(2,Math.ceil(window.devicePixelRatio||1)));
  var opts=[['SD',1],['HD',2],['HD+',Math.max(3,dpr)]];
  var saved=null;
  try{saved=parseInt(localStorage.getItem('bb-quality'),10)}catch(e){}
  window.__bbK=(saved===1||saved===2||saved===3)?saved:2;
  function mount(){
    if(document.getElementById('bbq'))return;
    var box=document.createElement('div');box.id='bbq';box.setAttribute('dir','ltr');
    box.style.cssText='position:absolute;left:50%;top:3px;transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.92);border:2px solid #3b2418;border-radius:999px;padding:3px 6px;font:700 12px system-ui,sans-serif;color:#3b2418;box-shadow:0 2px 6px rgba(0,0,0,.2)';
    var ic=document.createElement('span');ic.textContent='\u{1F5BC}';box.appendChild(ic);
    var btns=[];
    opts.forEach(function(o){
      var b=document.createElement('button');b.type='button';b.textContent=o[0];
      b.style.cssText='border:0;border-radius:999px;padding:4px 8px;font:inherit;cursor:pointer;background:transparent;color:inherit';
      b.addEventListener('click',function(e){e.stopPropagation();set(o[1]);b.blur()});
      btns.push([b,o[1]]);box.appendChild(b);
    });
    function set(k){
      window.__bbK=k;try{localStorage.setItem('bb-quality',String(k))}catch(e){}
      paint();
    }
    function paint(){btns.forEach(function(p){var on=p[1]===window.__bbK;p[0].style.background=on?'#ffd400':'transparent'})}
    paint();document.body.style.paddingTop='38px';document.body.appendChild(box);
  }
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
