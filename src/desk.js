// The link down the page, and copying the email address.
{
// The button: a slow glide down while the lit windows scatter and settle into the next picture. Any scroll, tap or key hands control back.
document.getElementById('see').onclick=e=>{e.preventDefault();const from=scrollY,to=document.getElementById('consulting').querySelector('h2').getBoundingClientRect().top+from-115;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return scrollTo({top:to,behavior:'instant'});
 const T=1200,t0=performance.now(),stops=['wheel','touchstart','keydown'];let off=0;const stop=()=>off=off||performance.now();stops.forEach(s=>addEventListener(s,stop,{passive:true}));
 const run=now=>{const p=Math.max(0,Math.min(1,(now-t0)/T));if(!off){self.scatter=1;const u=2*p-1;scrollTo({top:from+(to-from)*(.5+.5*(.62*u+.38*u*u*u)),behavior:'instant'})}else self.scatter=Math.max(0,1-(now-off)/400);
  if(off?self.scatter>0:p<1)requestAnimationFrame(run);else setTimeout(()=>self.scatter=0,500),stops.forEach(s=>removeEventListener(s,stop))};requestAnimationFrame(run)};
const copy=document.getElementById('copy');copy.onclick=async()=>{const s=copy.querySelector('span');try{await navigator.clipboard.writeText(copy.dataset.text);s.textContent='Copied'}catch{s.textContent='Press and hold the address'}setTimeout(()=>s.textContent='Copy',2200)};
}
