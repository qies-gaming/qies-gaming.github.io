(function(){
var AR='٠١٢٣٤٥٦٧٨٩',ar=function(n){return String(n).replace(/\d/g,function(d){return AR[+d]})};
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
// theme
var body=document.body,tb=$('#themeBtn');
try{if(localStorage.getItem('qg-hub-theme')==='light'){body.className='light';tb.textContent='🌙'}}catch(e){}
tb.onclick=function(){var l=body.className!=='light';body.className=l?'light':'dark';tb.textContent=l?'🌙':'☀️';try{localStorage.setItem('qg-hub-theme',l?'light':'dark')}catch(e){}};
// filter
var type='الكل';
function filt(){var q=$('#q').value.trim(),n=0;$$('.game').forEach(function(g){var ok=(type==='الكل'||g.dataset.type===type)&&(!q||g.dataset.text.indexOf(q)>-1);g.classList.toggle('hidden',!ok);if(ok)n++});$('#empty').classList.toggle('hidden',n>0)}
$('#q').addEventListener('input',filt);
$$('.chip').forEach(function(c){c.onclick=function(){type=c.dataset.t;$$('.chip').forEach(function(x){x.classList.toggle('on',x===c)});filt()}});
// rating
$$('.rate').forEach(function(r){var st=r.querySelectorAll('.rate-star');st.forEach(function(s){s.onclick=function(){var m=+s.dataset.n;st.forEach(function(x){var on=+x.dataset.n<=m;x.classList.toggle('on',on);x.textContent=on?'★':'☆'});r.querySelector('.rate-thanks').textContent='شكراً! تقييمك '+ar(m)+'/٥ — بتظل بهالزيارة بس'}})});
// skin
var sn=$('#skinName'),ok=$('#skinOk');
function rate(n){var h=0;for(var i=0;i<n.length;i++){h=(h*31+n.codePointAt(i))%997}var s=6+(h%5);return{s:s,c:{6:'اسم كويس 👍',7:'اسم حلو 😎',8:'اسم قوي 💪',9:'اسم نار 🔥',10:'اسم أسطوري 👑'}[s]}}
sn.addEventListener('input',function(){ok.disabled=sn.value.trim().length<2;$('#skinStage').classList.add('hidden')});
ok.onclick=function(){var n=sn.value.trim().slice(0,12);if(n.length<2)return;var r=rate(Array.from(n).join(''));$('#skinTag').textContent=n;var k=Math.round(r.s/2);$('#skinStars').textContent='★'.repeat(k)+'☆'.repeat(5-k);$('#skinScore').textContent='تقييم اسمك: '+ar(r.s)+'/١٠ — '+r.c;$('#skinStage').classList.remove('hidden')};
// prayer times
var LAT=31.81,LNG=35.26,TZ='Asia/Jerusalem',R=Math.PI/180;
var sin=function(d){return Math.sin(d*R)},cos=function(d){return Math.cos(d*R)},tan=function(d){return Math.tan(d*R)};
var asin=function(x){return Math.asin(x)/R},acos=function(x){return Math.acos(x)/R},atan2=function(y,x){return Math.atan2(y,x)/R},acot=function(x){return Math.atan(1/x)/R};
var fix=function(a,b){a=a-b*Math.floor(a/b);return a<0?a+b:a};
function jul(y,m,d){if(m<=2){y-=1;m+=12}var A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sun(jd){var D=jd-2451545.0,g=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sin(g)+0.020*sin(2*g),360),e=23.439-0.00000036*D,RA=fix(atan2(cos(e)*sin(L),cos(L))/15,24),eqt=fix(q/15-RA,24);if(eqt>12)eqt-=24;return{decl:asin(sin(e)*sin(L)),eqt:eqt}}
function times(y,m,d){var jd=jul(y,m,d)-LNG/360;var mid=function(t){return fix(12-sun(jd+t).eqt,24)};
var ang=function(a,t,ccw){var dc=sun(jd+t).decl,c=(-sin(a)-sin(dc)*sin(LAT))/(cos(dc)*cos(LAT)),T=acos(Math.min(1,Math.max(-1,c)))/15;return mid(t)+(ccw?-T:T)};
var asr=function(t){var dc=sun(jd+t).decl;return ang(-acot(1+tan(Math.abs(LAT-dc))),t,false)};
var t={fajr:5/24,sunrise:6/24,dhuhr:.5,asr:13/24,maghrib:.75,isha:.75},o={};
for(var i=0;i<2;i++){o={fajr:ang(18,t.fajr,true),sunrise:ang(.833,t.sunrise,true),dhuhr:mid(t.dhuhr),asr:asr(t.asr),maghrib:ang(.833,t.maghrib,false),isha:ang(17,t.isha,false)};for(var k in o)t[k]=o[k]/24}
var s=Date.UTC(y,m-1,d),r={};for(var k2 in o)r[k2]=new Date(s+(o[k2]-LNG/15)*3600000);return r}
function parts(now){var p=new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now),g=function(t){return Number(p.filter(function(x){return x.type===t})[0].value)};return{y:g('year'),m:g('month'),d:g('day')}}
var N=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
var tf=new Intl.DateTimeFormat('ar',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),df=new Intl.DateTimeFormat('ar',{timeZone:TZ,weekday:'long',day:'numeric',month:'long'});
function pray(){var now=new Date(),p=parts(now),t=times(p.y,p.m,p.d),nk='fajr',nd=null;
for(var i=0;i<N.length;i++){if(t[N[i][0]]>now){nk=N[i][0];nd=t[nk];break}}
if(!nd){var q=parts(new Date(Date.UTC(p.y,p.m-1,p.d+1,12)));nd=times(q.y,q.m,q.d).fajr}
var diff=Math.max(0,Math.floor((nd-now)/60000)),h=Math.floor(diff/60),mi=diff%60,nm=N.filter(function(x){return x[0]===nk})[0][1];
var left=h>0?'باقي '+h+' ساعة و '+mi+' دقيقة':'باقي '+mi+' دقيقة';
$('#pray').innerHTML='<div class="pray-today">'+df.format(now)+'</div><div class="pray-list">'+N.map(function(x){return '<div class="pray-row'+(x[0]===nk?' is-next':'')+'"><span class="pray-name">'+x[1]+'</span><span class="pray-time">'+tf.format(t[x[0]])+'</span></div>'}).join('')+'</div><div class="pray-count">الصلاة الجاية: '+nm+' · '+left+'</div>'}
pray();setInterval(pray,30000);
})();
