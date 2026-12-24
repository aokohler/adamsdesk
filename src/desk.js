// The desk: one window that lists the projects, opens each one and can be dragged. The lights follow along.
{
const desk=document.getElementById('desk'),see=document.getElementById('see'),order=[...document.querySelectorAll('template[data-shape]')].map(t=>t.id.slice(2)).filter(i=>i!=='desk');
const clock=document.querySelector('nav time');if(clock){const t=()=>clock.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});t();setInterval(t,15000)}
let w=null,y0=0;
const shut=focus=>{if(!w)return;w.remove();w=null;self.lightShape?.(null);if(focus)setTimeout(()=>see.focus({preventScroll:true}),950)};
const show=id=>{const t=document.getElementById('t-'+id),pane=w.querySelector('.pane'),fresh=document.createElement('div');fresh.className='pane';fresh.append(t.content.cloneNode(true));
 w.setAttribute('aria-label',t.dataset.title);w.querySelector('.tb span').textContent=id==='desk'?t.dataset.title:'';w.querySelector('.bk').hidden=id==='desk';
 if(id!=='desk'){const n=order[(order.indexOf(id)+1)%order.length],b=document.createElement('button');b.className='nx';b.innerHTML='<span>Next</span><b></b>';b.lastChild.textContent=document.getElementById('t-'+n).dataset.title+' →';b.onclick=()=>show(n);fresh.append(b)}
 fresh.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));pane.replaceWith(fresh);w.scrollTop=0;w.focus({preventScroll:true});self.lightShape?.(+t.dataset.shape)};
const open=()=>{if(w)return;y0=scrollY;w=document.createElement('section');w.className='win';w.tabIndex=-1;w.setAttribute('role','dialog');
 w.innerHTML='<div class="tb"><button class="bk">← Desk</button><span></span><button class="x" aria-label="Close">×</button></div><div class="pane"></div>';desk.append(w);
 const W=w.offsetWidth;w.style.left=(innerWidth>760?Math.max(20,(innerWidth-1160)/2+20):(innerWidth-W)/2)+'px';w.style.top=(innerWidth>760?Math.max(64,innerHeight/2-210):60)+'px';
 w.querySelector('.x').onclick=()=>shut(true);w.querySelector('.bk').onclick=()=>show('desk');w.onkeydown=e=>{if(e.key==='Escape')shut(true)};
 const b=w.querySelector('.tb');b.onpointerdown=e=>{if(e.target.closest('button'))return;const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;b.setPointerCapture(e.pointerId);b.onpointermove=m=>{w.style.left=Math.max(60-W,Math.min(innerWidth-60,m.clientX-x))+'px';w.style.top=Math.max(50,Math.min(innerHeight-50,m.clientY-y))+'px'};b.onpointerup=b.onpointercancel=()=>b.onpointermove=null};
 show('desk')};
see.onclick=open;
addEventListener('scroll',()=>{if(w&&Math.abs(scrollY-y0)>140)shut()},{passive:true});
addEventListener('hashchange',()=>shut());
const boot=document.getElementById('boot');try{if(sessionStorage.getItem('booted'))boot.remove();sessionStorage.setItem('booted','1')}catch{}
boot.onclick=()=>boot.remove();
// About and Stack close too; their menu links bring them back.
document.querySelectorAll('.stackw .win').forEach(w=>{const link=document.querySelector(`nav a[href$="#${w.id}"]`),d=document.documentElement;
 link.addEventListener('click',e=>{w.hidden=false;if(location.hash==='#'+w.id){e.preventDefault();dispatchEvent(new Event('hashchange'))}});
 w.querySelector('.x').onclick=()=>{const y=scrollY,h=d.scrollHeight,top=w.parentElement.getBoundingClientRect().top+y-30;w.hidden=true;scrollTo(0,Math.min(y,Math.max(top,y-(h-d.scrollHeight))));link.focus({preventScroll:true})}});
// About folds up to its title bar as Stack rises towards it. The height it loses goes into the gap, so the page never jumps.
{const a=document.getElementById('about'),s=document.getElementById('stack'),box=a.parentElement,foot=document.getElementById('contact'),body=a.querySelector('.in'),still=matchMedia('(prefers-reduced-motion:reduce)');
 const fold=()=>{if(!box.clientWidth)return;
  const full=body.offsetHeight+52,last=s.hidden?a.hidden?0:70+full:(a.hidden?70:123)+s.offsetHeight;
  box.style.setProperty('--end',Math.max(24,innerHeight-foot.offsetHeight-last)+'px');
  if(still.matches||a.hidden||s.hidden){a.style.height=a.style.top='';box.style.setProperty('--fold','0px');return}
  const y=s.getBoundingClientRect().top;a.style.top=Math.min(70,y-53)+'px';
  const h=Math.max(45,Math.min(full,y-8-a.getBoundingClientRect().top));a.style.height=h+'px';box.style.setProperty('--fold',full-h+'px')};
 addEventListener('scroll',fold,{passive:true});addEventListener('resize',fold);still.addEventListener?.('change',fold);
 const ro=new ResizeObserver(fold);[body,s,foot].forEach(e=>ro.observe(e));fold()}
// Land on a stacked window where it really sits, not where it is stuck.
const land=()=>{const t=document.getElementById(location.hash.slice(1));if(!t?.matches('.stackw .win'))return;t.hidden=false;t.style.position='static';t.scrollIntoView();t.style.position=''};
addEventListener('hashchange',land);land();
}
