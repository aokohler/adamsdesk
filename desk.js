// Copying the email address.
{
const copy=document.getElementById('copy');copy.onclick=async()=>{const s=copy.querySelector('span');try{await navigator.clipboard.writeText(copy.dataset.text);s.textContent='Copied'}catch{s.textContent='Press and hold the address'}setTimeout(()=>s.textContent='Copy',2200)};
}
