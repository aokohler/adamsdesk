// Clock, start-up screen, the button down to the projects, and copying the email address.
{
const clock=document.querySelector('nav time');if(clock){const t=()=>clock.textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});t();setInterval(t,15000)}
document.getElementById('see').onclick=e=>{e.preventDefault();const y=document.getElementById('work').getBoundingClientRect().top+scrollY-70;scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const boot=document.getElementById('boot');try{if(sessionStorage.getItem('booted'))boot.remove();sessionStorage.setItem('booted','1')}catch{}
boot.onclick=()=>boot.remove();
const copy=document.getElementById('copy');copy.onclick=async()=>{const s=copy.querySelector('span');try{await navigator.clipboard.writeText(copy.dataset.text);s.textContent='Copied'}catch{s.textContent='Press and hold the address'}setTimeout(()=>s.textContent='Copy',2200)};
}
