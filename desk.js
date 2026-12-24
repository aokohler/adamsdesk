// Desktop: icons open windows you can drag, stack and close.
{
const desk=document.getElementById('desk');let z=30,count=0,lit=new Set([44,45,64,65,130,131,150,151,212,213]);
const clock=document.querySelector('nav time');if(clock){const t=()=>clock.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});t();setInterval(t,15000)}
const front=w=>w.style.zIndex=Math.min(++z,55);
const pad=w=>{const c=w.querySelector('#pad'),g=c.getContext('2d'),X=20,Y=15;let on=null;
 const draw=()=>{const d=Math.min(devicePixelRatio||1,2),k=c.clientWidth;if(!k)return;c.width=k*d;c.height=k*Y/X*d;const s=c.width/X;for(let i=0;i<X*Y;i++){const l=lit.has(i);g.fillStyle=l?(i%7===3?'#8fb0ff':'#f6f4f0'):'#262522';const a=l?.68:.44;g.fillRect((i%X+.5-a/2)*s,(Math.floor(i/X)+.5-a/2)*s,s*a,s*a)}};
 const put=e=>{const r=c.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*X),y=Math.floor((e.clientY-r.top)/r.height*Y);if(x<0||y<0||x>=X||y>=Y)return;const i=y*X+x;if(on===null)on=!lit.has(i);on?lit.add(i):lit.delete(i);draw()};
 c.onpointerdown=e=>{on=null;c.setPointerCapture(e.pointerId);put(e)};c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))put(e)};
 w.querySelector('.btn').onclick=()=>{lit.clear();draw()};draw()};
const open=(id,from)=>{let w=document.getElementById('win-'+id);if(w){front(w);w.focus();return}
 const t=document.getElementById('t-'+id);w=document.createElement('section');w.className='win';w.id='win-'+id;w.tabIndex=-1;w.setAttribute('role','dialog');w.setAttribute('aria-label',t.dataset.title);
 w.innerHTML=`<div class="tb"><span></span><button class="x" aria-label="Close window">×</button></div>`;w.querySelector('span').textContent=t.dataset.title;w.append(t.content.cloneNode(true));desk.append(w);
 const n=count++%4,W=w.offsetWidth,H=w.offsetHeight;w.style.left=Math.max(14,(innerWidth-W)/2+(innerWidth>760?n*34-50:0))+'px';w.style.top=Math.max(60,Math.min(innerHeight-H-14,90+n*30))+'px';front(w);w.focus({preventScroll:true});
 const shut=()=>{w.remove();from.focus({preventScroll:true})};w.querySelector('.x').onclick=shut;w.onkeydown=e=>{if(e.key==='Escape')shut()};w.addEventListener('pointerdown',()=>front(w));
 const b=w.querySelector('.tb');b.onpointerdown=e=>{if(e.target.closest('.x'))return;const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;b.setPointerCapture(e.pointerId);b.onpointermove=m=>{w.style.left=Math.max(60-W,Math.min(innerWidth-60,m.clientX-x))+'px';w.style.top=Math.max(50,Math.min(innerHeight-50,m.clientY-y))+'px'};b.onpointerup=b.onpointercancel=()=>b.onpointermove=null};
 if(id==='lights')pad(w)};
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>open(b.dataset.open,b));
addEventListener('hashchange',()=>desk.replaceChildren());
const boot=document.getElementById('boot');try{if(sessionStorage.getItem('booted'))boot.remove();sessionStorage.setItem('booted','1')}catch{}
boot.onclick=()=>boot.remove();
}
