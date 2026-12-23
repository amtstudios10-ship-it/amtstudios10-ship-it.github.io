window.CHNAME={"RailBoss": "Rail Boss", "SkyBound": "SkyBound TV", "CyberCafe": "Retro House", "OceanBoss": "Ocean Boss", "TrailBoss": "Trail Boss"};
(function(){
// 22 Dec (owner): remembered choices stay in this browser only (localStorage; if it is blocked, the defaults are used)
 function mem(k,v){try{if(v===undefined)return localStorage.getItem('an_'+k);localStorage.setItem('an_'+k,v)}catch(e){return null}}
var P=window.PLAYER,yt=document.getElementById('yt');
function put(v,auto){
 yt.src='https://www.youtube-nocookie.com/embed/'+v.id+'?rel=0'+(auto?'&autoplay=1':'');document.getElementById('pt').textContent=v.title;
 document.getElementById('pl').textContent=v.len+(window.CHN[v.ch]?' · '+window.CHN[v.ch]:'');
 var s=document.getElementById('sub');s.href=window.SUBS[v.ch]||'#';s.textContent='Subscribe'+(window.CHN[v.ch]?' to '+window.CHN[v.ch]:'');}
function show(k){var l=P&&P[k];if(!l||!l.length)return;put(l[0]);
 document.getElementById('pn').style.display=k==='weekly'?'block':'none';
 document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t===k)});}
if(P&&yt){document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){mem('channel',b.dataset.t);show(b.dataset.t)}});
 var k0=mem('channel');show(k0&&P[k0]&&P[k0].length?k0:'weekly');}
// 22 Dec: "I'm studying for / going out for" - the click picks a journey of that length and starts it
var H=window.HOWLONG;if(H&&yt){var hb=document.querySelectorAll('[data-h]'),hn=document.getElementById('hlnext'),hl=document.getElementById('hlnote'),cur=0,last='',seen={},pre=hl.textContent;
 function pick(i){var l=H[i],r=l.filter(function(v){return !seen[v.id]});if(!r.length){l.forEach(function(v){delete seen[v.id]});r=l.length>1?l.filter(function(v){return v.id!==last}):l}
  var v=r[Math.floor(Math.random()*r.length)];seen[v.id]=1;last=v.id;cur=i;var box=document.getElementById('hlbox');if(box)box.hidden=false;put(v,true);
  document.querySelectorAll('.tabs button[data-t]').forEach(function(b){b.classList.remove('on')});var pn=document.getElementById('pn');if(pn)pn.style.display='none';
  hb.forEach(function(b){b.classList.toggle('on',+b.dataset.h===i)});hn.hidden=l.length<2;
  hl.textContent='Plays until about '+new Date(Date.now()+v.s*1000).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+'. If it does not start by itself, press play on the video.'+(v.s>25000?' The picture fades to dark after 90 minutes; the piano keeps playing.':'');
  yt.scrollIntoView({block:'center',behavior:'smooth'})}
 hb.forEach(function(b){b.onclick=function(){pick(+b.dataset.h)}});hn.onclick=function(){pick(cur)};
 document.querySelectorAll('.tabs button[data-t]').forEach(function(b){b.addEventListener('click',function(){hb.forEach(function(x){x.classList.remove('on')});hn.hidden=true;hl.textContent=pre})});}
// pomodoro 25/5 with a soft chime
var pc=document.getElementById('pc');if(pc){var pl_=document.getElementById('plen'),mins=mem('length')==='50'?50:25,focus=true,left=mins*60,end=0,run=null,ac=null,go=document.getElementById('pgo');   // 22 Dec: follows the clock (stays right in a background tab)
 function draw(){pc.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');document.getElementById('pm').textContent=focus?'Focus':'Rest';}
 function chime(){try{var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.value=660;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.18,t+0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+2.2);o.connect(g).connect(ac.destination);o.start();o.stop(t+2.3);}catch(e){}}
 function tick(){var now=Date.now(),rang=false;while(now>=end){focus=!focus;end+=(focus?mins:mins/5)*60000;rang=true}left=Math.ceil((end-now)/1000);if(rang)chime();draw()}
 function halt(){clearInterval(run);run=null;go.textContent='Start'}
 go.onclick=function(){if(run){tick();halt();return}try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
  end=Date.now()+left*1000;go.textContent='Pause';run=setInterval(tick,500)};
 function reset(){halt();focus=true;left=mins*60;draw();document.getElementById('pnote').textContent=mins+' minutes of focus, '+mins/5+' minutes of rest, with a soft chime.'}
 document.getElementById('prs').onclick=reset;pl_.value=String(mins);pl_.onchange=function(){mins=+pl_.value;mem('length',mins);reset();pl_.blur()};reset();
 // a mouse click leaves the button, so Space always means the timer; keyboard users keep normal buttons
 pc.closest('.player').addEventListener('click',function(e){if(e.detail&&e.target.closest('button'))e.target.closest('button').blur()});
 document.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,select,button,a,[contenteditable]'))return;
  var r=pc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;    // timer out of view: Space scrolls as usual
  if(e.code==='Space'){e.preventDefault();go.click()}else if(e.key==='r'||e.key==='R')reset()});}
// chapter links on video pages
document.querySelectorAll('[data-seek]').forEach(function(a){a.onclick=function(e){e.preventDefault();var p=a.dataset.seek.split(':').map(Number),s=0;p.forEach(function(x){s=s*60+x});
 var f=document.getElementById('yt');f.src=f.src.split('?')[0]+'?rel=0&autoplay=1&start='+s;window.scrollTo({top:f.getBoundingClientRect().top+scrollY-80,behavior:'smooth'})}});
// destinations: search + channel filter (20 Dec: map removed)
var q=document.getElementById('q'),ch=null;function filt(){var t=(q.value||'').toLowerCase();document.querySelectorAll('#dirs .vc').forEach(function(c){var ok=(!t||c.textContent.toLowerCase().indexOf(t)>=0)&&(!ch||c.querySelector('small').textContent===ch);c.style.display=ok?'':'none'})}
if(q){q.oninput=filt;document.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){var n=window.CHNAME[b.dataset.ch];ch=(ch===n)?null:n;document.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',ch&&window.CHNAME[x.dataset.ch]===ch)});filt()}})}
})();
