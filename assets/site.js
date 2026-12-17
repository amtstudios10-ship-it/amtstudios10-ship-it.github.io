window.CHNAME={"RailBoss": "Rail Boss", "SkyBound": "SkyBound", "CyberCafe": "Retro House", "OceanBoss": "Ocean Boss", "TrailBoss": "Trail Boss"};
(function(){
var P=window.PLAYER,yt=document.getElementById('yt');
function show(k){var l=P&&P[k];if(!l||!l.length)return;var v=l[0];
 yt.src='https://www.youtube-nocookie.com/embed/'+v.id+'?rel=0';document.getElementById('pt').textContent=v.title;
 document.getElementById('pl').textContent=v.len+(window.CHN[v.ch]?' · '+window.CHN[v.ch]:'');
 var s=document.getElementById('sub');s.href=window.SUBS[v.ch]||'#';s.textContent='Subscribe'+(window.CHN[v.ch]?' to '+window.CHN[v.ch]:'');
 document.getElementById('pn').style.display=k==='weekly'?'block':'none';
 document.querySelectorAll('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.t===k)});}
if(P&&yt){document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){show(b.dataset.t)}});show('weekly');}
// pomodoro 25/5 with a soft chime
var pc=document.getElementById('pc');if(pc){var focus=true,left=1500,run=null;
 function draw(){pc.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');document.getElementById('pm').textContent=focus?'Focus':'Rest';}
 function chime(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=660;g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(0.18,a.currentTime+0.05);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+2.2);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+2.3);}catch(e){}}
 document.getElementById('pgo').onclick=function(){if(run){clearInterval(run);run=null;this.textContent='Start';return}this.textContent='Pause';
  run=setInterval(function(){left--;if(left<=0){chime();focus=!focus;left=focus?1500:300;}draw()},1000)};
 document.getElementById('prs').onclick=function(){clearInterval(run);run=null;focus=true;left=1500;document.getElementById('pgo').textContent='Start';draw()};draw();}
// chapter links on video pages
document.querySelectorAll('[data-seek]').forEach(function(a){a.onclick=function(e){e.preventDefault();var p=a.dataset.seek.split(':').map(Number),s=0;p.forEach(function(x){s=s*60+x});
 var f=document.getElementById('yt');f.src=f.src.split('?')[0]+'?rel=0&autoplay=1&start='+s;window.scrollTo({top:f.getBoundingClientRect().top+scrollY-80,behavior:'smooth'})}});
// destinations: map + search + channel filter
if(window.PINS&&window.L){var m=L.map('map',{minZoom:2,maxBounds:[[-85,-180],[85,180]],maxBoundsViscosity:1}).setView([25,10],2);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:8,noWrap:true,bounds:[[-85,-180],[85,180]]}).addTo(m);
 window.PINS.forEach(function(p){var pop='<a href="'+p.u+'">'+p.t.replace(/</g,'&lt;')+'</a>';
  if(p.pts.length>1)L.polyline(p.pts,{color:'#e3a857',weight:1.5,opacity:.7,dashArray:'4 6'}).addTo(m).bindPopup(pop);
  p.pts.forEach(function(q){L.circleMarker(q,{radius:p.s?4:6,color:p.s?'#8fb8d8':'#e3a857',fillColor:p.s?'#b9d6ea':'#f0c27f',fillOpacity:.85,weight:1}).addTo(m).bindPopup(p.s?pop.replace('<a ','<a target="_blank" rel="noopener" ')+' (Short)':pop)})});}
var q=document.getElementById('q'),ch=null;function filt(){var t=(q.value||'').toLowerCase();document.querySelectorAll('#dirs .vc').forEach(function(c){var ok=(!t||c.textContent.toLowerCase().indexOf(t)>=0)&&(!ch||c.querySelector('small').textContent===ch);c.style.display=ok?'':'none'})}
if(q){q.oninput=filt;document.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){var n=window.CHNAME[b.dataset.ch];ch=(ch===n)?null:n;document.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',ch&&window.CHNAME[x.dataset.ch]===ch)});filt()}})}
})();
