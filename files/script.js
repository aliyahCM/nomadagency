const cur=document.getElementById('cur'),ring=document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
function s(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
function toggleMenu(){document.getElementById('mob').classList.toggle('open');}
function closeMenu(){document.getElementById('mob').classList.remove('open');}
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); obs.unobserve(e.target); } });
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));